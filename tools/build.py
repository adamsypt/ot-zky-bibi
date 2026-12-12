#!/usr/bin/env python3
"""Sestaví manifest a kompletní stažitelné verze z kapitol.

Čte content/<subject>/kapitoly/*.md (+ volitelně drill/NN.json) a vytvoří:
  - content/manifest.json           (seznam předmětů a kapitol pro web)
  - content/<subject>/<subject>.md   (kompletní učební text ke stažení)
  - content/<subject>/<subject>.html (čistá stránka k tisku/stažení)

Spuštění:  python3 tools/build.py
"""
import json, re, subprocess, shutil
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
CONTENT = ROOT / "content"

SUBJECTS = {
    "mtsb": "MTSB – otázky na zkoušku",
    "bunecny-cyklus": "Buněčný cyklus",
}


def chapter_title(md_path):
    for line in md_path.read_text(encoding="utf-8").splitlines():
        if line.startswith("# "):
            return line[2:].strip()
    return md_path.stem


def build_subject(sid, label):
    base = CONTENT / sid
    kap = sorted((base / "kapitoly").glob("*.md"))
    drill_dir = base / "drill"
    chapters = []
    combined = [f"# {label}\n"]
    for md in kap:
        num = md.name.split("-")[0]
        title = chapter_title(md)
        drill = drill_dir / f"{num}.json"
        short = title
        if drill.exists():
            try:
                short = json.loads(drill.read_text(encoding="utf-8")).get("short", title)
            except Exception:
                pass
        chapters.append({
            "num": num,
            "title": title,
            "short": short,
            "file": f"content/{sid}/kapitoly/{md.name}",
            "drill": f"content/{sid}/drill/{num}.json" if drill.exists() else None,
        })
        body = md.read_text(encoding="utf-8")
        body = re.sub(r"^# ", "## ", body, count=1, flags=re.M)
        # obrázky relativně k předmětu -> fungují i ve staženém .md vedle složky img
        combined.append(body.strip())
    (base / f"{sid}.md").write_text("\n\n".join(combined) + "\n", encoding="utf-8")
    try_pandoc(base, sid, sid, label)

    # Volitelný ručně psaný tematický souhrn (zkrácená verze)
    summary = None
    souhrn = base / "souhrn.md"
    if souhrn.exists():
        slabel = f"{label} – tematický souhrn"
        try_pandoc(base, "souhrn", f"{sid}-souhrn", slabel)
        summary = {
            "md": f"content/{sid}/souhrn.md",
            "html": f"content/{sid}/{sid}-souhrn.html",
            "docx": f"content/{sid}/{sid}-souhrn.docx" if (base / f"{sid}-souhrn.docx").exists() else None,
        }

    return {"id": sid, "label": label, "chapters": chapters,
            "downloads": {
                "md": f"content/{sid}/{sid}.md",
                "html": f"content/{sid}/{sid}.html",
                "docx": f"content/{sid}/{sid}.docx" if (base / f"{sid}.docx").exists() else None,
            },
            "summary": summary}


def try_pandoc(base, src_stem, out_stem, label):
    md = base / f"{src_stem}.md"
    css = ROOT / "tools" / "print.css"
    try:
        subprocess.run(["pandoc", str(md), "-s", "--toc", "--toc-depth=2",
                        "-M", f"title={label}", "-M", "lang=cs",
                        "-c", "print.css", "-o", str(base / f"{out_stem}.html")],
                       check=True, cwd=base)
        shutil.copy(css, base / "print.css")
    except Exception as e:
        print("html skip", e)
    try:
        subprocess.run(["pandoc", str(md), "-o", str(base / f"{out_stem}.docx")],
                       check=True, cwd=base)
    except Exception as e:
        print("docx skip", e)


def main():
    subjects = [build_subject(sid, label) for sid, label in SUBJECTS.items()]
    manifest = {"title": "Učení", "subjects": subjects}
    (CONTENT / "manifest.json").write_text(
        json.dumps(manifest, ensure_ascii=False, indent=2), encoding="utf-8")
    total = sum(len(s["chapters"]) for s in subjects)
    print(f"OK: {len(subjects)} předměty, {total} kapitol")


if __name__ == "__main__":
    main()
