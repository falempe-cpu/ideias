"""heads.py <skilldir>: confere se cada cabeçalho ##/### do original aparece em algum .md novo"""
import sys, os, re, glob
skdir = sys.argv[1]; name = os.path.basename(skdir.rstrip('/'))
B = os.path.expanduser('~/.claude/plugins/synced/a8ff23ec-66db-4373-aa7e-4b7b48fe6b60_5d82b724-79ea-4603-8b1c-dd471a9cb415')
orig = open(f"{B}/{name}/skills/{name}/SKILL.md", encoding='utf-8').read()
heads = []; inc = False
for l in orig.split('\n'):
    if l.startswith('```'): inc = not inc
    if not inc and re.match(r'#{2,3} ', l): heads.append(l.split(' ', 1)[1].strip())
texts = {p: open(p, encoding='utf-8').read() for p in [f"{skdir}/SKILL.md"] + glob.glob(f"{skdir}/references/*.md")}
norm = lambda s: re.sub(r'[\s*`_]+', ' ', s).strip().lower()
nt = {p: norm(t) for p, t in texts.items()}
falta = [h for h in heads if not any(norm(h) in t for t in nt.values())]
print(f"{name}: {len(heads)} cabeçalhos, {len(heads)-len(falta)} encontrados; faltando: {falta}")
print("SKILL.md bytes:", os.path.getsize(f"{skdir}/SKILL.md"))
