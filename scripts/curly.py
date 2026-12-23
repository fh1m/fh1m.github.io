"""Turns typewriter quotes in the long versions into proper ones. Leaves code, imports and JSX punctuation alone. Usage: python3 scripts/curly.py src/content/projects/*.mdx"""
import re, sys
for f in sys.argv[1:]:
    out, code = [], False
    for line in open(f, encoding="utf-8").read().split("\n"):
        if line.startswith("```"): code = not code
        if code or line.startswith(("import ", "```")): out.append(line); continue
        parts = re.split(r"(`[^`]*`)", line)
        for i, p in enumerate(parts):
            if p.startswith("`"): continue
            p = re.sub(r"(?<=[A-Za-z0-9.,!?%)])'(?=[A-Za-z])|(?<=[a-z])'(?=[\s.,;:!?)<—-]|$)", "’", p)
            if not re.match(r"\s*(<|\{|\[|\]|\/)", line): p = re.sub(r'(^|[\s(*])"(?=\S)', r"\1“", p); p = re.sub(r'"', "”", p)
            parts[i] = p
        out.append("".join(parts))
    open(f, "w", encoding="utf-8").write("\n".join(out))
