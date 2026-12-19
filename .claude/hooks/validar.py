#!/usr/bin/env python3
"""Validador usado pelos hooks do projeto e pela skill /verificar.

Modos:
  validar.py --hook-post   lê o JSON do hook PostToolUse no stdin e valida o arquivo editado
  validar.py --hook-stop   lê o JSON do hook Stop e valida todos os arquivos alterados no git
  validar.py ARQ [ARQ...]  valida os arquivos indicados (uso manual)

Saída 0 = tudo certo. Saída 2 = erro; a mensagem vai para stderr, que o Claude Code
entrega ao modelo para ele corrigir.
"""
import json
import os
import re
import subprocess
import sys
from html.parser import HTMLParser

VOID = {"area", "base", "br", "col", "embed", "hr", "img", "input", "link", "meta",
        "param", "source", "track", "wbr"}
# Tags cujo fechamento o HTML permite omitir: não acusamos falta de fechamento delas.
OPTIONAL_CLOSE = {"p", "li", "dt", "dd", "tr", "td", "th", "thead", "tbody", "tfoot",
                  "option", "optgroup", "colgroup", "caption", "rt", "rp", "html", "head", "body"}


class _Html(HTMLParser):
    def __init__(self):
        super().__init__(convert_charrefs=True)
        self.stack, self.errors = [], []

    def handle_starttag(self, tag, attrs):
        if tag not in VOID:
            self.stack.append((tag, self.getpos()[0]))

    def handle_startendtag(self, tag, attrs):
        pass

    def handle_endtag(self, tag):
        if tag in VOID:
            return
        for i in range(len(self.stack) - 1, -1, -1):
            if self.stack[i][0] == tag:
                skipped = [t for t in self.stack[i + 1:] if t[0] not in OPTIONAL_CLOSE]
                for t, ln in skipped:
                    self.errors.append(f"<{t}> aberta na linha {ln} não foi fechada antes de </{tag}>")
                del self.stack[i:]
                return
        self.errors.append(f"</{tag}> na linha {self.getpos()[0]} sem abertura correspondente")


def check_html(path, text):
    errs = []
    p = _Html()
    try:
        p.feed(text)
        p.close()
    except Exception as e:  # noqa: BLE001
        return [f"HTML ilegível: {e}"]
    errs += p.errors
    errs += [f"<{t}> aberta na linha {ln} nunca foi fechada" for t, ln in p.stack if t not in OPTIONAL_CLOSE]
    if not re.match(r"\s*<!doctype html", text, re.I) and "<html" in text.lower():
        errs.append("falta <!DOCTYPE html> no início")
    return errs[:15]


def check_json(path, text):
    try:
        json.loads(text)
        return []
    except json.JSONDecodeError as e:
        return [f"JSON inválido: {e.msg} (linha {e.lineno}, coluna {e.colno})"]


def _frontmatter(text):
    m = re.match(r"---\n(.*?)\n---\n", text, re.S)
    if not m:
        return None
    try:
        import yaml  # type: ignore
        return yaml.safe_load(m.group(1)) or {}
    except ImportError:
        out = {}
        for line in m.group(1).splitlines():
            if ":" in line and not line.startswith(" "):
                k, v = line.split(":", 1)
                out[k.strip()] = v.strip()
        return out
    except Exception as e:  # noqa: BLE001
        raise ValueError(str(e))


def check_skill(path, text):
    errs = []
    try:
        fm = _frontmatter(text)
    except ValueError as e:
        return [f"frontmatter YAML inválido: {e}"]
    if fm is None:
        return ["SKILL.md sem frontmatter (--- name/description ---) no topo"]
    name, desc = fm.get("name"), fm.get("description")
    if not name:
        errs.append("frontmatter sem 'name'")
    elif not re.fullmatch(r"[a-z0-9][a-z0-9-]{0,63}", str(name)):
        errs.append(f"name '{name}' deve ter só minúsculas, números e hífens (até 64)")
    else:
        folder = os.path.basename(os.path.dirname(os.path.abspath(path)))
        if folder != name:
            errs.append(f"name '{name}' difere da pasta '{folder}'")
    if not desc:
        errs.append("frontmatter sem 'description'")
    elif len(str(desc)) > 1024:
        errs.append(f"description com {len(str(desc))} caracteres (limite 1024)")
    # links relativos para arquivos de referência precisam existir
    base = os.path.dirname(os.path.abspath(path))
    for ref in re.findall(r"\]\(((?:references|scripts|assets)/[^)#\s]+)\)", text):
        if not os.path.exists(os.path.join(base, ref)):
            errs.append(f"link para arquivo inexistente: {ref}")
    return errs


def check_md(path, text):
    if text.count("```") % 2:
        return ["bloco de código ``` aberto sem fechamento"]
    return []


def validate(path):
    if not os.path.isfile(path):
        return []
    low = path.lower()
    try:
        text = open(path, encoding="utf-8").read()
    except UnicodeDecodeError:
        return [] if not low.endswith((".html", ".htm", ".json", ".md")) else ["arquivo não está em UTF-8"]
    errs = []
    if low.endswith((".html", ".htm")):
        errs = check_html(path, text)
    elif low.endswith(".json"):
        errs = check_json(path, text)
    elif os.path.basename(path) == "SKILL.md":
        errs = check_skill(path, text) + check_md(path, text)
    elif low.endswith(".md"):
        errs = check_md(path, text)
    elif low.endswith(".py"):
        try:
            compile(text, path, "exec")  # checa sintaxe sem gravar __pycache__
        except SyntaxError as e:
            errs = [f"erro de sintaxe Python na linha {e.lineno}: {e.msg}"]
    return errs


def report(results):
    bad = {p: e for p, e in results.items() if e}
    if not bad:
        return 0
    lines = ["Validação automática encontrou problemas. Corrija antes de seguir:"]
    for p, errs in bad.items():
        lines.append(f"- {p}")
        lines += [f"    • {e}" for e in errs]
    print("\n".join(lines), file=sys.stderr)
    return 2


def changed_files(root):
    out = subprocess.run(["git", "-C", root, "status", "--porcelain", "-uall"],
                         capture_output=True, text=True).stdout
    files = []
    for line in out.splitlines():
        p = line[3:].split(" -> ")[-1].strip('"')
        files.append(os.path.join(root, p))
    # também o que foi commitado neste branch e ainda não está no remoto
    ahead = subprocess.run(["git", "-C", root, "diff", "--name-only", "@{u}..HEAD"],
                           capture_output=True, text=True)
    if ahead.returncode == 0:
        files += [os.path.join(root, p) for p in ahead.stdout.split()]
    return sorted(set(files))


def main():
    args = sys.argv[1:]
    if args[:1] == ["--hook-post"]:
        data = json.load(sys.stdin)
        path = (data.get("tool_input") or {}).get("file_path") or ""
        return report({path: validate(path)}) if path else 0
    if args[:1] == ["--hook-stop"]:
        data = json.load(sys.stdin)
        if data.get("stop_hook_active"):
            return 0  # já bloqueamos uma vez neste ciclo; evita laço infinito
        root = os.environ.get("CLAUDE_PROJECT_DIR") or os.getcwd()
        return report({f: validate(f) for f in changed_files(root)})
    return report({p: validate(p) for p in args})


if __name__ == "__main__":
    sys.exit(main())
