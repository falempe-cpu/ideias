"""build.py <skilldir> <spec.py>
spec defines: REFS = [(fname, title, intro, [(a,b),...]), ...]  (1-based inclusive lines of ORIGINAL)
              TEMPLATE = '''...{{a-b}}...'''  -> SKILL.md
Original is read from ORIG path (synced). Refuses to overwrite existing refs files that were in the original."""
import sys, os, re, runpy
skdir = sys.argv[1]; spec = runpy.run_path(sys.argv[2])
name = os.path.basename(skdir.rstrip('/'))
B = os.path.expanduser('~/.claude/plugins/synced/a8ff23ec-66db-4373-aa7e-4b7b48fe6b60_5d82b724-79ea-4603-8b1c-dd471a9cb415')
orig_dir = f"{B}/{name}/skills/{name}"
lines = open(f"{orig_dir}/SKILL.md", encoding='utf-8').read().split('\n')
def rng(a, b): return '\n'.join(lines[a-1:b]).strip('\n')
used = set()
os.makedirs(f"{skdir}/references", exist_ok=True)
for fname, title, intro, ranges in spec['REFS']:
    p = f"{skdir}/references/{fname}"
    if os.path.exists(f"{orig_dir}/references/{fname}"):
        sys.exit(f"recusa: {fname} já existe no original")
    body = '\n\n'.join(rng(a, b) for a, b in ranges)
    for a, b in ranges: used.update(range(a, b+1))
    out = f"# {title}\n\n{intro}\n\n{body}\n" if intro else f"# {title}\n\n{body}\n"
    open(p, 'w', encoding='utf-8').write(out)
def sub(m):
    a, b = map(int, m.group(1).split('-')); used.update(range(a, b+1)); return rng(a, b)
skill = re.sub(r'\{\{(\d+-\d+)\}\}', sub, spec['TEMPLATE'])
open(f"{skdir}/SKILL.md", 'w', encoding='utf-8').write(skill.rstrip('\n') + '\n')
miss = [i+1 for i, l in enumerate(lines) if l.strip() and (i+1) not in used]
print("linhas do original nao transpostas literalmente:", miss if len(miss) < 80 else f"{len(miss)} linhas: {miss[:80]}...")
