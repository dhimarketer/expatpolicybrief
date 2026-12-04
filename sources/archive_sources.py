#!/usr/bin/env python3
"""Archive sources listed in sources.csv.

For each row with a non-empty URL and no archive_url, fetch the page, save a
dated snapshot under sources/archive/, compute a SHA-256 hash, and update the
CSV in place. Run from the repository root:

    python3 sources/archive_sources.py

The script is intentionally dependency-free so it can run in a cron job, a
systemd timer, or an n8n "Execute Command" node. It does not bypass paywalls,
log in, or scrape personal data. It records a public snapshot for citation.
"""

from __future__ import annotations

import csv
import datetime as dt
import hashlib
import pathlib
import sys
import urllib.error
import urllib.request

ROOT = pathlib.Path(__file__).resolve().parent
CSV_PATH = ROOT / "sources.csv"
ARCHIVE = ROOT / "archive"
USER_AGENT = (
    "MaldivesExpatPolicyBrief/4.0 (+https://github.com/dhimarketer/expatpolicybrief; "
    "source archiving for citation verification)"
)
TIMEOUT = 30


def fetch(url: str) -> bytes:
    req = urllib.request.Request(url, headers={"User-Agent": USER_AGENT})
    with urllib.request.urlopen(req, timeout=TIMEOUT) as response:
        return response.read()


def main() -> int:
    if not CSV_PATH.exists():
        print(f"missing {CSV_PATH}", file=sys.stderr)
        return 2
    ARCHIVE.mkdir(exist_ok=True)

    with CSV_PATH.open(newline="", encoding="utf-8") as handle:
        reader = csv.DictReader(handle)
        fieldnames = reader.fieldnames
        rows = list(reader)

    if not fieldnames:
        print("sources.csv has no header", file=sys.stderr)
        return 2

    changed = 0
    for row in rows:
        url = (row.get("url") or "").strip()
        if not url or (row.get("archive_url") or "").strip():
            continue
        today = dt.date.today().isoformat()
        source_id = (row.get("id") or "source").strip()
        suffix = ".html"
        name = f"{source_id}-{today}{suffix}"
        target = ARCHIVE / name
        try:
            body = fetch(url)
        except (urllib.error.URLError, TimeoutError, ValueError) as exc:
            row["status"] = "archive failed"
            row["notes"] = f"{(row.get('notes') or '').strip()} | {exc}".strip(" |")
            print(f"[{source_id}] failed: {exc}", file=sys.stderr)
            continue
        target.write_bytes(body)
        digest = hashlib.sha256(body).hexdigest()
        row["archive_url"] = str(target.relative_to(ROOT))
        row["archive_hash"] = digest
        row["status"] = "archived"
        row["accessed"] = today
        changed += 1
        print(f"[{source_id}] archived {len(body)} bytes -> {target}")

    if changed:
        with CSV_PATH.open("w", newline="", encoding="utf-8") as handle:
            writer = csv.DictWriter(handle, fieldnames=fieldnames)
            writer.writeheader()
            writer.writerows(rows)
    print(f"archived {changed} source(s)")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
