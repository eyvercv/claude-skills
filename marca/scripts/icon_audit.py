#!/usr/bin/env python3
"""Consistency audit of a folder of SVG icons: python icon_audit.py DIR  (--selftest to check the tool)

Fails (exit 1) on what breaks the family: mixed canvas, mixed stroke weight, caps or joins, fixed colours, fixed size.
Warns on names, editor leftovers and weight. Filled variants (-filled) and size cuts (-16) are compared among themselves.
Optical balance and metaphor are not measured: look at the icons together. See references/icons.md.
"""
import re
import sys
import tempfile
import xml.etree.ElementTree as ET
from collections import Counter, defaultdict
from pathlib import Path

INHERIT = {"none", "currentcolor", "inherit", "transparent"}
NAME = re.compile(r"[a-z0-9]+(-[a-z0-9]+)*")
BY_LOOKS = {"gear": "settings", "cog": "settings", "trash": "delete", "trash-can": "delete", "magnifier": "search",
            "magnifying-glass": "search", "pencil": "edit", "floppy": "save", "envelope": "mail"}
STYLE = {"stroke-width": "stroke weight", "stroke-linecap": "stroke caps", "stroke-linejoin": "stroke joins"}
DEFAULT = {"stroke-width": "1", "stroke-linecap": "butt", "stroke-linejoin": "miter"}
SHAPES = {"path", "circle", "ellipse", "rect", "line", "polyline", "polygon"}


def props(el):
    out = {k: v.strip() for k, v in el.attrib.items()}
    for part in el.get("style", "").split(";"):
        k, _, v = part.partition(":")
        if v:
            out[k.strip()] = v.strip()
    return out


def read(path):
    """(facts, fails, warns) of one file; facts hold what must match across the family."""
    text = path.read_text(encoding="utf-8-sig")
    if "<!DOCTYPE" in text or "<!ENTITY" in text:
        return None, ["has a DOCTYPE: export it again without it"], []
    try:
        root = ET.fromstring(text)
    except ET.ParseError as exc:
        return None, [f"not valid XML: {exc}"], []
    fails, warns, facts = [], [], defaultdict(set)
    if root.tag.rpartition("}")[2] != "svg":
        return None, ["the root element is not <svg>"], []
    box = " ".join(root.get("viewBox", "").replace(",", " ").split())
    if box:
        facts["canvas"].add(box)
    else:
        fails.append("no viewBox")
    if root.get("width") or root.get("height"):
        fails.append("fixed width/height on <svg>")
    colours = set()

    def walk(el, inherited):
        tag = el.tag.rpartition("}")[2]
        here = {**inherited, **props(el)}
        colours.update(v for k in ("fill", "stroke", "color", "stop-color")
                       if (v := props(el).get(k)) and v.lower() not in INHERIT and not v.startswith("url("))
        if tag == "style":
            warns.append("<style> block: its rules are not audited")
        if tag in SHAPES:
            if here.get("stroke", "none").lower() not in ("none", "transparent"):
                for key, label in STYLE.items():
                    value = here.get(key, DEFAULT[key])
                    facts[label].add(re.sub(r"px$", "", value))
            elif "fill" not in here:
                fails.append(f"<{tag}> has no fill: it stays black in every theme")
        for child in el:
            walk(child, here)

    walk(root, {})
    if colours:
        fails.append("fixed colour " + ", ".join(sorted(colours)) + ": use currentColor")
    if re.search(r"inkscape|sodipodi|<metadata|<!--", text):
        warns.append("editor metadata or comments: run an SVG optimizer")
    if len(text.encode()) > 1024:
        warns.append(f"{len(text.encode())} bytes: over 1 KB, simplify or optimize")
    stem = path.stem
    if not NAME.fullmatch(stem):
        warns.append("name: use lowercase words joined by hyphens")
    base = re.sub(r"(-filled|-\d+)+$", "", stem)
    if base in BY_LOOKS:
        warns.append(f"named by looks: {base} -> {BY_LOOKS[base]}")
    return facts, sorted(set(fails)), sorted(set(warns))


def audit(folder):
    fails, warns, families = [], [], defaultdict(list)
    files = sorted(Path(folder).glob("*.svg"))
    for path in files:
        facts, bad, odd = read(path)
        fails += [f"{path.name}: {m}" for m in bad]
        warns += [f"{path.name}: {m}" for m in odd]
        if facts is not None:
            size = re.search(r"-(\d+)(?=-filled$|$)", path.stem)
            families["-filled" in path.stem, size and size[1]].append((path.name, facts))
    for members in families.values():
        for label in ("canvas", *STYLE.values()):
            # a file counts once per value, so one busy icon cannot outvote the family
            count = Counter(v for _, f in members for v in f[label])
            if len(count) < 2:
                continue
            usual = count.most_common(1)[0][0]
            for name, f in members:
                if f[label] - {usual}:
                    fails.append(f"{name}: {label} {', '.join(sorted(f[label] - {usual}))} (the family uses {usual})")
    return len(files), fails, warns


def selftest():
    head = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="{}">'
    good = head.format(2) + '<path d="M4 12h16"/></svg>'
    with tempfile.TemporaryDirectory() as tmp:
        d = Path(tmp)
        for n in ("plus", "arrow-left", "search"):
            (d / f"{n}.svg").write_text(good, encoding="utf-8")
        # a filled variant and a 16 px cut follow their own rules
        (d / "plus-filled.svg").write_text('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor"><path d="M0 0h9v9z"/></svg>', encoding="utf-8")
        (d / "plus-16.svg").write_text(good.replace("0 0 24 24", "0 0 16 16").replace('"2"', '"1.5"'), encoding="utf-8")
        assert audit(d) == (5, [], []), audit(d)
        (d / "gear.svg").write_text(head.format(1.5).replace("currentColor", "#123456") + '<path style="stroke-linecap:round" d="M0 0h9"/></svg>', encoding="utf-8")
        (d / "bare.svg").write_text('<svg xmlns="http://www.w3.org/2000/svg" width="20" viewBox="0 0 20 20"><path d="M0 0h9v9z"/></svg>', encoding="utf-8")
        (d / "broken.svg").write_text("<svg>", encoding="utf-8")
        _, fails, warns = audit(d)
        text = "\n".join(fails)
        for expected in ("gear.svg: fixed colour #123456", "gear.svg: stroke weight 1.5 (the family uses 2)", "gear.svg: stroke caps round",
                         "bare.svg: canvas 0 0 20 20", "bare.svg: fixed width", "bare.svg: <path> has no fill", "broken.svg: not valid XML"):
            assert expected in text, (expected, text)
        assert warns == ["gear.svg: named by looks: gear -> settings"], warns
    print("selftest ok")


def main(argv):
    for stream in (sys.stdout, sys.stderr):
        stream.reconfigure(encoding="utf-8", errors="replace")
    if argv == ["--selftest"]:
        return selftest()
    if len(argv) != 1 or not Path(argv[0]).is_dir():
        sys.exit("usage: icon_audit.py DIR")
    total, fails, warns = audit(argv[0])
    if not total:
        sys.exit(f"no .svg files in {argv[0]}")
    for m in fails:
        print("FAIL", m)
    for m in warns:
        print("warn", m)
    print(f"{total} icons · {len(fails)} failures · {len(warns)} warnings · optical balance not measured: look at them")
    return 1 if fails else 0


if __name__ == "__main__":
    sys.exit(main(sys.argv[1:]))
