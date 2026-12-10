"""Regression tests use temporary workbooks only; real research data is never modified."""
import importlib.util
import json
import tempfile
import unittest
import zipfile
from pathlib import Path
from xml.sax.saxutils import escape

spec = importlib.util.spec_from_file_location("importer", Path(__file__).with_name("update-bug-data.py"))
importer = importlib.util.module_from_spec(spec)
spec.loader.exec_module(importer)


def workbook(path, method="NewMethod", status="Confirmed", bad=False):
    headers = importer.EXPECTED_HEADERS if not bad else ["Wrong header"]
    rows = [headers, ["MySQL", "1", "BUG-001", "https://example.com/1", "Logical Bug", status, method]]
    xml_rows = []
    for number, values in enumerate(rows, 1):
        cells = ''.join(f'<c r="{chr(65+i)}{number}" t="inlineStr"><is><t>{escape(str(value))}</t></is></c>' for i, value in enumerate(values))
        xml_rows.append(f'<row r="{number}">{cells}</row>')
    with zipfile.ZipFile(path, "w") as archive:
        archive.writestr("xl/workbook.xml", f'<workbook xmlns="{importer.MAIN_NS}" xmlns:r="{importer.REL_NS}"><sheets><sheet name="Bugs" sheetId="1" r:id="rId1"/></sheets></workbook>')
        archive.writestr("xl/_rels/workbook.xml.rels", f'<Relationships xmlns="{importer.PACKAGE_REL_NS}"><Relationship Id="rId1" Target="worksheets/sheet1.xml"/></Relationships>')
        archive.writestr("xl/worksheets/sheet1.xml", f'<worksheet xmlns="{importer.MAIN_NS}"><sheetData>{"".join(xml_rows)}</sheetData></worksheet>')


class ImporterTests(unittest.TestCase):
    def test_discovery_edit_delete_and_lock_file(self):
        with tempfile.TemporaryDirectory() as directory:
            root = Path(directory)
            workbook(root / "NewMethod.xlsx")
            (root / "~$Locked.xlsx").write_text("not an Excel file")
            self.assertEqual(importer.rebuild(root), 1)
            self.assertEqual(json.loads((root / "workbooks.json").read_text())[0]["file"], "NewMethod.xlsx")
            before = importer.snapshot(root)
            workbook(root / "NewMethod.xlsx", status=" Fixed ")
            self.assertNotEqual(before, importer.snapshot(root))
            importer.rebuild(root)
            output = (root / "bug-data.js").read_text()
            self.assertIn('"Status": "Fixed"', output)
            self.assertIn('window.BUG_MANIFEST', output)
            workbook(root / "Second.xlsx", method="Second")
            self.assertEqual(importer.rebuild(root), 2)
            (root / "NewMethod.xlsx").unlink()
            self.assertEqual(importer.rebuild(root), 1)
            self.assertEqual(json.loads((root / "workbooks.json").read_text())[0]["method"], "Second")

    def test_invalid_workbook_does_not_replace_good_output(self):
        with tempfile.TemporaryDirectory() as directory:
            root = Path(directory)
            workbook(root / "Good.xlsx", method="Good")
            importer.rebuild(root)
            old = [(root / name).read_bytes() for name in ["bug-data.js", "workbooks.json"]]
            workbook(root / "Bad.xlsx", bad=True)
            with self.assertRaises(ValueError):
                importer.rebuild(root)
            self.assertEqual(old, [(root / name).read_bytes() for name in ["bug-data.js", "workbooks.json"]])

    def test_watch_rebuilds_after_save(self):
        with tempfile.TemporaryDirectory() as directory:
            root = Path(directory)
            workbook(root / "Watch.xlsx", method="Watch")
            tick = 0
            real_sleep = importer.time.sleep
            def sleep(_):
                nonlocal tick
                tick += 1
                if tick == 2:
                    workbook(root / "Watch.xlsx", method="Watch", status="Fixed")
                if tick == 4:
                    raise KeyboardInterrupt
            importer.time.sleep = sleep
            try:
                with self.assertRaises(KeyboardInterrupt):
                    importer.watch(root, 0.1)
            finally:
                importer.time.sleep = real_sleep
            self.assertIn('"Status": "Fixed"', (root / "bug-data.js").read_text())


if __name__ == "__main__":
    unittest.main()
