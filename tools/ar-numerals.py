#!/usr/bin/env python3
"""Arabic numeral build gate.

wrap: put every run of Arabic-Indic digits (0x660-0x669, with the Arabic
decimal and thousands marks inside the run) in <span class="nw">, in body
text only, never inside tags, attributes, script or style.

gate: fail the build if any run of Arabic-Indic digits is left outside a .nw
span in the body text.

usage: ar-numerals.py wrap FILE | ar-numerals.py gate FILE | ar-numerals.py build FILE
"""
import re
import sys

AR = "\u0660-\u0669"
RUN = re.compile("[" + AR + "][" + AR + "\u066b\u066c]*")
TAG = re.compile(r"<[^>]*>")
BLOCK = re.compile(r"<(script|style)\b[^>]*>.*?</\1\s*>", re.S | re.I)
NW = re.compile(r'<span class="nw">(.*?)</span>', re.S)


def split_body(src):
    i = src.lower().find("<body")
    if i < 0:
        return "", src
    return src[:i], src[i:]


NWSPAN = re.compile(r'(<span class="nw">.*?</span>)', re.S)


def wrap_text(chunk):
    out, inblock = [], False
    for seg in NWSPAN.split(chunk):
        if NWSPAN.fullmatch(seg):
            out.append(seg)            # already wrapped: leave it alone
            continue
        for piece in re.split(r"(<[^>]*>)", seg):
            if not piece:
                continue
            if piece.startswith("<"):
                low = piece.lower()
                if re.match(r"<(script|style)\b", low):
                    inblock = True
                elif re.match(r"</(script|style)\s*>", low):
                    inblock = False
                out.append(piece)
                continue
            if inblock:
                out.append(piece)
                continue
            out.append(RUN.sub(lambda m: '<span class="nw">' + m.group() + "</span>", piece))
    return "".join(out)


def _old_wrap_text(chunk):
    out, inblock = [], False
    for piece in re.split(r"(<[^>]*>)", chunk):
        if piece.startswith("<"):
            low = piece.lower()
            if re.match(r"<(script|style)\b", low):
                inblock = True
            elif re.match(r"</(script|style)\s*>", low):
                inblock = False
            out.append(piece)
            continue
        if inblock:
            out.append(piece)
            continue
        out.append(RUN.sub(lambda m: '<span class="nw">' + m.group() + "</span>", piece))
    return "".join(out)


def do_wrap(path):
    src = open(path, encoding="utf-8").read()
    head, body = split_body(src)
    new = head + wrap_text(body)
    open(path, "w", encoding="utf-8").write(new)
    print("wrapped", path, "spans:", new.count('<span class="nw">'))


def do_gate(path):
    src = open(path, encoding="utf-8").read()
    _, body = split_body(src)
    body = BLOCK.sub(" ", body)
    body = NW.sub("N", body)          # cut the wrapped runs out of the scan
    text = TAG.sub(" ", body)
    bad = RUN.findall(text)
    if bad:
        print("GATE FAIL", path, "- bare Arabic-Indic run(s):", ", ".join(bad[:10]), file=sys.stderr)
        for m in RUN.finditer(text):
            print("   ...", re.sub(r"\s+", " ", text[max(0, m.start() - 60):m.end() + 60]), file=sys.stderr)
        return 1
    print("gate ok", path, "- no bare runs")
    return 0


def main():
    if len(sys.argv) != 3 or sys.argv[1] not in ("wrap", "gate", "build"):
        print(__doc__)
        return 2
    mode, path = sys.argv[1], sys.argv[2]
    if mode == "wrap":
        do_wrap(path)
        return 0
    if mode == "gate":
        return do_gate(path)
    do_wrap(path)
    return do_gate(path)


if __name__ == "__main__":
    sys.exit(main())
