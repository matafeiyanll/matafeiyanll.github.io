"""Rebuild data/bug-data.js from the Excel workbooks in data/.

This script uses only the Python standard library. It auto-discovers .xlsx files,
reads their first worksheets and regenerates the shared data/manifest for both
websites. Optional watch mode rebuilds after workbook saves settle.
"""

from __future__ import annotations

import argparse
import json
import posixpath
import re
import sys
import time
import zipfile
from pathlib import Path
from xml.etree import ElementTree as ET


ROOT = Path(__file__).resolve().parent
DATA_DIR = ROOT / "data"
MANIFEST_PATH = DATA_DIR / "workbooks.json"
OUTPUT_PATH = DATA_DIR / "bug-data.js"
EXPECTED_HEADERS = ["Program", "ID", "Bug ID", "Bug Link", "Bug Type", "Status", "Method"]

MAIN_NS = "http://schemas.openxmlformats.org/spreadsheetml/2006/main"
REL_NS = "http://schemas.openxmlformats.org/officeDocument/2006/relationships"
PACKAGE_REL_NS = "http://schemas.openxmlformats.org/package/2006/relationships"


def column_index(cell_reference: str) -> int:
    match = re.match(r"[A-Z]+", cell_reference.upper())
    if not match:
        raise ValueError(f"Invalid cell reference: {cell_reference}")
    index = 0
    for character in match.group(0):
        index = index * 26 + ord(character) - ord("A") + 1
    return index - 1


def parse_number(value: str):
    if re.fullmatch(r"-?\d+", value):
        return int(value)
    try:
        return float(value)
    except ValueError:
        return value


def cell_text(cell: ET.Element, shared_strings: list[str]):
    cell_type = cell.get("t", "")
    if cell_type == "inlineStr":
        return "".join(node.text or "" for node in cell.findall(f".//{{{MAIN_NS}}}t"))

    value_node = cell.find(f"{{{MAIN_NS}}}v")
    if value_node is None or value_node.text is None:
        return ""

    value = value_node.text
    if cell_type == "s":
        return shared_strings[int(value)]
    if cell_type == "b":
        return value == "1"
    if cell_type in {"str", "e"}:
        return value
    return parse_number(value)


def first_worksheet_path(archive: zipfile.ZipFile) -> str:
    workbook = ET.fromstring(archive.read("xl/workbook.xml"))
    first_sheet = workbook.find(f".//{{{MAIN_NS}}}sheet")
    if first_sheet is None:
        raise ValueError("Workbook has no worksheets")

    relationship_id = first_sheet.get(f"{{{REL_NS}}}id")
    relationships = ET.fromstring(archive.read("xl/_rels/workbook.xml.rels"))
    for relationship in relationships.findall(f"{{{PACKAGE_REL_NS}}}Relationship"):
        if relationship.get("Id") == relationship_id:
            target = relationship.get("Target", "")
            if target.startswith("/"):
                return target.lstrip("/")
            return posixpath.normpath(posixpath.join("xl", target))
    raise ValueError("Could not locate the first worksheet")


def read_workbook(path: Path) -> list[dict]:
    with zipfile.ZipFile(path) as archive:
        shared_strings: list[str] = []
        if "xl/sharedStrings.xml" in archive.namelist():
            shared_root = ET.fromstring(archive.read("xl/sharedStrings.xml"))
            shared_strings = [
                "".join(node.text or "" for node in item.findall(f".//{{{MAIN_NS}}}t"))
                for item in shared_root.findall(f"{{{MAIN_NS}}}si")
            ]

        worksheet = ET.fromstring(archive.read(first_worksheet_path(archive)))
        parsed_rows: list[list] = []
        for row in worksheet.findall(f".//{{{MAIN_NS}}}sheetData/{{{MAIN_NS}}}row"):
            cells: dict[int, object] = {}
            for cell in row.findall(f"{{{MAIN_NS}}}c"):
                reference = cell.get("r", "")
                cells[column_index(reference)] = cell_text(cell, shared_strings)
            if cells:
                parsed_rows.append([cells.get(index, "") for index in range(max(cells) + 1)])

    if not parsed_rows:
        raise ValueError(f"{path.name}: worksheet is empty")

    headers = [str(value).strip() for value in parsed_rows[0]]
    missing = [header for header in EXPECTED_HEADERS if header not in headers]
    if missing:
        raise ValueError(f"{path.name}: missing columns {', '.join(missing)}")

    records: list[dict] = []
    for values in parsed_rows[1:]:
        record = {
            header: values[index] if index < len(values) else ""
            for index, header in enumerate(headers)
            if header
        }
        normalized = {
            header: value.strip() if isinstance(value, str) else value
            for header in EXPECTED_HEADERS
            for value in [record.get(header, "")]
        }
        if normalized["Program"] and normalized["Bug ID"]:
            records.append(normalized)
    return records


def write_text_atomic(path: Path, text: str) -> None:
    if path.is_file() and path.read_text(encoding="utf-8") == text:
        return
    temporary = path.with_name(f".{path.name}.tmp")
    temporary.write_text(text, encoding="utf-8", newline="\n")
    temporary.replace(path)


def workbook_files(data_dir: Path) -> list[Path]:
    """Ignore Excel's temporary lock files and discover new workbooks automatically."""
    return sorted(
        (p for p in data_dir.iterdir()
         if p.is_file() and p.suffix.lower() == ".xlsx" and not p.name.startswith("~$")),
        key=lambda p: p.name.casefold(),
    )


def rebuild(data_dir: Path = DATA_DIR) -> int:
    manifest_path = data_dir / "workbooks.json"
    previous = json.loads(manifest_path.read_text(encoding="utf-8-sig")) if manifest_path.exists() else []
    order = {entry["file"]: index for index, entry in enumerate(previous)}
    files = sorted(workbook_files(data_dir), key=lambda p: (order.get(p.name, len(order)), p.name.casefold()))
    manifest = []
    all_records: list[dict] = []
    seen_methods: set[str] = set()
    for workbook_path in files:
        records = read_workbook(workbook_path)
        methods = {str(row["Method"]) for row in records if row["Method"]}
        if len(methods) > 1:
            raise ValueError(f"{workbook_path.name}: use one Method per workbook, found {sorted(methods)}")
        method = next(iter(methods), workbook_path.stem)
        if method in seen_methods:
            raise ValueError(f"{workbook_path.name}: duplicate Method {method!r} in multiple workbooks")
        seen_methods.add(method)
        for row in records:
            row["Method"] = row["Method"] or method
            if not re.match(r"^https?://", str(row["Bug Link"]), re.I):
                raise ValueError(f"{workbook_path.name}: invalid Bug Link for {row['Bug ID']}")
        entry = {"method": method, "file": workbook_path.name, "count": len(records)}
        manifest.append(entry)
        all_records.extend(records)
        print(f"{method}: {len(records)} records")

    manifest_text = json.dumps(manifest, ensure_ascii=False, indent=2) + "\n"
    fallback_text = "window.BUG_DATA = " + json.dumps(all_records, ensure_ascii=False, indent=2) + ";\n"
    fallback_text += "window.BUG_MANIFEST = " + json.dumps(manifest, ensure_ascii=False, indent=2) + ";\n"
    # Parse and validate every workbook before replacing either published file.
    write_text_atomic(data_dir / "bug-data.js", fallback_text)
    write_text_atomic(manifest_path, manifest_text)
    print(f"Updated data/bug-data.js with {len(all_records)} records.")
    return len(all_records)


def snapshot(data_dir: Path) -> tuple:
    return tuple((p.name, p.stat().st_mtime_ns, p.stat().st_size) for p in workbook_files(data_dir))


def watch(data_dir: Path, interval: float) -> None:
    """Wait for a stable file snapshot; retry partial/locked saves without losing good data."""
    print(f"Watching {data_dir}. Save an Excel file to rebuild; Ctrl+C to stop.", flush=True)
    applied = None
    observed = None
    last_error = None
    while True:
        try:
            current = snapshot(data_dir)
            if current == observed and current != applied:
                rebuild(data_dir)
                applied = current
                last_error = None
                print("Both bug pages are ready. Refresh your browser.", flush=True)
            observed = current
        except Exception as error:
            if str(error) != last_error:
                print(f"Waiting for a valid workbook save: {error}", file=sys.stderr, flush=True)
                last_error = str(error)
        time.sleep(interval)


def main() -> int:
    parser = argparse.ArgumentParser(description="Auto-discover Excel files and rebuild both website bug lists.")
    parser.add_argument("--watch", action="store_true", help="Rebuild automatically whenever Excel files change")
    parser.add_argument("--interval", type=float, default=1.0, help="Watch interval in seconds (default: 1)")
    args = parser.parse_args()
    if args.interval < 0.1:
        parser.error("--interval must be at least 0.1 seconds")
    if args.watch:
        try:
            watch(DATA_DIR, args.interval)
        except KeyboardInterrupt:
            print("\nStopped watching.")
    else:
        rebuild()
    return 0


if __name__ == "__main__":
    try:
        raise SystemExit(main())
    except Exception as error:
        print(f"Update failed: {error}", file=sys.stderr)
        raise SystemExit(1)
