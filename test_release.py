from pathlib import Path
import json, re, sys

root = Path(sys.argv[1] if len(sys.argv) > 1 else ".")
ext = root / "extension" if (root / "extension").exists() else root

m = json.loads((ext / "manifest.json").read_text())
assert m["manifest_version"] == 3
assert m["version"] == "0.11.0"
assert "activeTab" in m["permissions"] and "scripting" in m["permissions"]
assert "<all_urls>" not in json.dumps(m)
assert "host_permissions" not in m or all(
    host in {"http://127.0.0.1:8787/*", "http://localhost:8787/*"}
    for host in m["host_permissions"]
), "Extension host access must be restricted to the local MetaTruth portal."
assert "content_scripts" not in m, "No global content scripts; capture is on-demand only."

required_files = ["service-worker.js", "popup.html", "popup.js", "portal-api.js", "workspace.html", "workspace.js", "admin.html", "source-scoring.js", "evidence-normalizer.js", "claim-comparison.js"]
for f in required_files:
    assert (ext / f).exists(), f"Missing required file: {f}"

popup = (ext / "popup.html").read_text()
popup_js = (ext / "popup.js").read_text()
assert 'id="capturePage"' in popup
assert "chrome.scripting.executeScript" in popup_js
assert "executeScript" not in (ext / "workspace.js").read_text(), "Capture injection must happen from the user-clicked toolbar popup."

for html in ext.glob("*.html"):
    s = html.read_text()
    assert not re.search(r'onclick\\s*=', s, re.I), f"Inline onclick found in {html.name}"
    for match in re.finditer(r'<script\\b(?![^>]*\\bsrc=)[^>]*>', s, re.I):
        raise AssertionError(f"Inline <script> tag found in {html.name}")

for js in ext.glob("*.js"):
    s = js.read_text()
    assert "eval(" not in s
    assert "new Function(" not in s

print("PASS: static release checks")

# © 2026 BareBones Projects. All rights reserved. Client logos, brand marks, and featured project deliverables remain the property of their respective owners.
