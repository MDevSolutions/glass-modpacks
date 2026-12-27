#!/usr/bin/env python3
"""Packs <pack>/source into a release and adds it to modpacks.json.

    python tools/release.py thermosphere 1.2.0 "What changed in this version."

Only the Python standard library is needed. Commit and push the result; launchers see it within a few minutes.
"""
import datetime
import hashlib
import json
import pathlib
import re
import sys
import zipfile

ROOT = pathlib.Path(__file__).resolve().parent.parent


def main():
    if len(sys.argv) != 4 or not re.fullmatch(r"[0-9A-Za-z][0-9A-Za-z.+_-]*", sys.argv[2]):
        sys.exit(__doc__)
    pack_id, version, changelog = sys.argv[1:]
    index_file = ROOT / "modpacks.json"
    index = json.loads(index_file.read_text("utf-8"))
    pack = next((p for p in index["packs"] if p["id"] == pack_id), None)
    if not pack:
        sys.exit(f'There is no pack "{pack_id}" in modpacks.json.')
    if any(v["version"] == version for v in pack["versions"]):
        sys.exit(f"Version {version} already exists. Released files must not change: choose a new number.")

    source = ROOT / pack_id / "source"
    manifest_file = source / "manifest.json"
    manifest = json.loads(manifest_file.read_text("utf-8"))
    manifest["version"] = version
    manifest_file.write_text(json.dumps(manifest, indent=2, ensure_ascii=False) + "\n", "utf-8", newline="\n")

    out = ROOT / pack_id / "releases" / f"{pack['name'].replace(' ', '-')}-{version}.zip"
    out.parent.mkdir(exist_ok=True)
    with zipfile.ZipFile(out, "w", zipfile.ZIP_DEFLATED, compresslevel=9) as z:
        for f in sorted(p for p in source.rglob("*") if p.is_file()):
            z.write(f, f.relative_to(source).as_posix())
    data = out.read_bytes()

    loader = next((m["id"] for m in manifest["minecraft"].get("modLoaders", [])), "").split("-")[0]
    pack["versions"].insert(0, {
        "version": version,
        "date": datetime.date.today().isoformat(),
        "minecraft": manifest["minecraft"]["version"],
        "loader": loader,
        "file": out.relative_to(ROOT).as_posix(),
        "size": len(data),
        "sha1": hashlib.sha1(data).hexdigest(),
        "changelog": changelog,
    })
    index_file.write_text(json.dumps(index, indent=2, ensure_ascii=False) + "\n", "utf-8", newline="\n")
    print(f"{out.relative_to(ROOT)}  {len(data) / 1e6:.1f} MB")


if __name__ == "__main__":
    main()
