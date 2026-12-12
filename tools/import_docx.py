#!/usr/bin/env python3
"""Jednorázový import podkladů (.docx) do kapitol v content/<predmet>/kapitoly/*.md.

Použití:
  python3 tools/import_docx.py mtsb  podklady/MTSB-otazky.docx
  python3 tools/import_docx.py bc    podklady/bunecny-cyklus.docx

Pozor: přepíše existující kapitoly daného předmětu.
"""
import re, subprocess, sys, shutil, unicodedata
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent

MATH = {
    r"$\rightarrow \ $": "→ ",
    r"$\lambda_{ex} \leq \lambda_{em}$": "λ<sub>ex</sub> < λ<sub>em</sub>",
    r"$\Delta\psi\ $": "Δψ ",
    r"$\Delta\psi$": "Δψ",
    r"$\mu\text{m}\text{ }$": "µm ",
    r"$\mu\text{g}\text{ }$": "µg ",
    r"$E = h \cdot f = \frac{h \cdot c}{\lambda}$": "E = h · f = h · c / λ",
    r"$560_{\text{Ex}}/590_{\text{Em}}\text{~}\text{nm}\text{.}$": "560<sub>Ex</sub>/590<sub>Em</sub> nm.",
    r"$560_{\text{Ex}}/590_{\text{Em}}\text{~}\text{nm}$": "560<sub>Ex</sub>/590<sub>Em</sub> nm",
    r"$380\text{--}400_{\text{Ex}}/505_{\text{Em}}\text{~}\text{nm}$": "380–400<sub>Ex</sub>/505<sub>Em</sub> nm",
}


def slug(s):
    s = unicodedata.normalize("NFKD", s).encode("ascii", "ignore").decode().lower()
    return re.sub(r"[^a-z0-9]+", "-", s).strip("-")[:50]


def clean(md):
    for k, v in MATH.items():
        md = md.replace(k, v)
    md = md.replace("-\\>", "→").replace("\\<-", "←")
    lines = []
    for l in md.split("\n"):
        # pandoc z odsazených odstavců ve Wordu dělá citace -> zrušit
        l = re.sub(r"^(\s*)> ?", r"\1", l)
        # **<u>3. Nadpis</u>** -> ### 3. Nadpis
        m = re.match(r"^\s*\*\*<u>(.+?)</u>\*\*\s*$", l)
        if m:
            l = "### " + m.group(1).strip()
        m = re.match(r"^\*\*(Tipy|Diskuse|Klíčové body|Argumentační)(.*?)\*\*\s*$", l)
        if m:
            l = "### 💬 " + m.group(1) + m.group(2).rstrip(":")
        l = re.sub(r"</?u>", "", l)
        lines.append(l)
    md = "\n".join(lines)
    md = re.sub(r"\n{3,}", "\n\n", md)
    return md.strip() + "\n"


def to_gfm(docx, media_dir):
    out = subprocess.run(["pandoc", str(docx), "-t", "gfm", "--wrap=none",
                          f"--extract-media={media_dir}"], capture_output=True, text=True, check=True).stdout
    return out


def write(subject, chapters, media_tmp):
    base = ROOT / "content" / subject
    kap = base / "kapitoly"
    if kap.exists():
        shutil.rmtree(kap)
    kap.mkdir(parents=True)
    img = base / "img"
    if media_tmp.exists():
        img.mkdir(exist_ok=True)
        for p in media_tmp.rglob("*.*"):
            shutil.copy(p, img / p.name)
    for i, (title, body) in enumerate(chapters, 1):
        body = re.sub(r'<img src="[^"]*/([^"/]+)"[^>]*>', r"![](img/\1)", body)
        name = f"{i:02d}-{slug(title)}.md"
        (kap / name).write_text(f"# {title}\n\n{clean(body)}", encoding="utf-8")
        print(name)


def import_mtsb(docx):
    tmp = ROOT / ".tmp-media"
    md = to_gfm(docx, tmp)
    lines = md.split("\n")
    starts, exp = [], 1
    for i, l in enumerate(lines):
        m = re.match(r"^(\d+)\.\s+\*\*(.+?)\*\*\s*$", l)
        nxt = next((x for x in lines[i + 1:i + 6] if x.strip()), "")
        if m and int(m.group(1)) == exp and not nxt.startswith(" ") and not m.group(2).rstrip().endswith(":"):
            # otázka je následována nadpisem sekce nebo textem, ne dalším bodem 2.
            starts.append((i, m.group(2).strip()))
            exp += 1
    chapters = []
    for k, (i, q) in enumerate(starts):
        end = starts[k + 1][0] if k + 1 < len(starts) else len(lines)
        chapters.append((q.rstrip("."), "\n".join(lines[i + 1:end])))
    write("mtsb", chapters, tmp)
    shutil.rmtree(tmp, ignore_errors=True)


def import_bc(docx):
    tmp = ROOT / ".tmp-media"
    md = to_gfm(docx, tmp)
    parts = re.split(r"^# (.+)$", md, flags=re.M)
    chapters = [(re.sub(r"^\d+\.\s*", "", parts[i].strip()), parts[i + 1]) for i in range(1, len(parts), 2)]
    write("bunecny-cyklus", chapters, tmp)
    shutil.rmtree(tmp, ignore_errors=True)


if __name__ == "__main__":
    {"mtsb": import_mtsb, "bc": import_bc}[sys.argv[1]](sys.argv[2])
