import sys
d='/home/user/ideias/skills-revisadas/book-to-skill/'
E={'SKILL.md':[("Stop — do NOT generate skill files.","Stop there and do not generate skill files: the user wants to review first."),
               ("Do **not** ask a separate","Do not ask a separate")],
   'references/chapter-template.md':[("**TOKEN BUDGET RULE — CRITICAL (adaptive):**","**Token budget rule (adaptive):**")],
   'references/extraction.md':[("Do NOT hardcode dollar figures","Do not hardcode dollar figures")],
   'references/master-skill-template.md':[("**CRITICAL TOKEN BUDGET: Keep SKILL.md body under 4,000 tokens.**\nCompaction truncates from the END — put the most important content FIRST.","**Token budget: keep the SKILL.md body under 4,000 tokens.**\nCompaction truncates from the end, so put the most important content first.")]}
for f,reps in E.items():
    s=open(d+f).read()
    for a,b in reps:
        assert a in s,(f,a); s=s.replace(a,b)
    open(d+f,'w').write(s)
