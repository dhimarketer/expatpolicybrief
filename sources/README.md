# Source register and archiving

This directory holds the citation register for the policy brief.

- `sources.csv` — one row per source. Columns: `id, author, title, publisher, date, url, accessed, archive_url, archive_hash, status, notes`.
- `archive/` — dated snapshots of public URLs, created by the archiver. Snapshots are not committed; the CSV records the path and SHA-256 hash.
- `archive_sources.py` — dependency-free archiver.

## Run the archiver

```bash
python3 sources/archive_sources.py
```

For each row with a URL and no `archive_url`, the script:

1. fetches the page with a dated user agent;
2. saves the response under `sources/archive/<id>-<date>.html`;
3. computes a SHA-256 hash;
4. writes the path and hash back to `sources.csv`;
5. sets `status` to `archived` (or `archive failed`).

## Schedule it

The script is safe to run on a timer. Use cron, a systemd timer, or an n8n **Execute Command** node:

```
cd /path/to/expatpolicybrief && python3 sources/archive_sources.py
```

A citation is not final until the row is archived or the primary source has been read. Items marked `pending` are still being verified.

## Rules

- Do not bypass paywalls, log in, or collect personal data.
- Do not archive a page that you are not prepared to cite publicly.
- Keep the original URL in `url`; never replace it with the archive path.
- If a page changes, keep the old snapshot and add a new row with a new access date. Do not overwrite history.
