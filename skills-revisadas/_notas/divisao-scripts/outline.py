import sys,re
t=open(sys.argv[1],encoding='utf-8').read().split('\n')
heads=[];inc=False
for i,l in enumerate(t):
    if l.startswith('```'): inc=not inc
    if not inc and re.match(r'#{1,4} ',l): heads.append(i)
heads.append(len(t))
for a,b in zip(heads,heads[1:]):
    print(f"{a+1:5d} {len(chr(10).join(t[a:b]).encode()):6d} {t[a][:90]}")
