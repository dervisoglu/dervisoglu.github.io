#!/usr/bin/env python3
"""
Sync verified publication metadata for Dr. Ahmet Dervisoglu from OpenAlex and ORCID
(plus optional NASA ADS enrichment when ADS_API_TOKEN is set in the environment).

Outputs: src/data/publications.json
"""

from __future__ import annotations

import json
import os
import re
import sys
import urllib.error
import urllib.parse
import urllib.request
from datetime import datetime, timezone
from pathlib import Path

ORCID_ID = "0000-0003-1593-1724"
OPENALEX_AUTHOR_ID = "A5087495633"
USER_AGENT = "dervisoglu-tr-site/1.0 (mailto:dervisoglu.a@gmail.com)"

ROOT = Path(__file__).resolve().parent.parent
OUT_PATH = ROOT / "src" / "data" / "publications.json"


def http_json(url: str, headers: dict[str, str] | None = None) -> dict:
    req_headers = {"User-Agent": USER_AGENT, "Accept": "application/json"}
    if headers:
        req_headers.update(headers)
    req = urllib.request.Request(url, headers=req_headers)
    with urllib.request.urlopen(req, timeout=25) as resp:
        return json.loads(resp.read().decode("utf-8"))


def norm_title(title: str) -> str:
    return re.sub(r"[^a-z0-9]+", "", (title or "").lower())


def clean_doi(doi: str | None) -> str | None:
    if not doi:
        return None
    doi = doi.strip()
    doi = re.sub(r"^https?://(dx\.)?doi\.org/", "", doi, flags=re.I)
    return doi.lower() if doi else None


def is_dervisoglu(name: str) -> bool:
    n = (name or "").lower()
    return "dervi" in n and ("oglu" in n or "oğlu" in n or "oǧlu" in n)


def classify_work(work_type: str, venue: str, title: str) -> str:
    v = (venue or "").lower()
    t = (title or "").lower()
    wt = (work_type or "").lower()
    if "vizier" in v or "vizier" in t or wt == "dataset":
        return "catalog"
    if any(k in v for k in ("proceedings", "conference", "symposium", "asp conf", "iau symp", "aip conf", "epj web")) or "proceedings" in wt:
        return "proceedings"
    if "arxiv" in v or "preprint" in wt:
        return "preprint"
    return "article"


def fetch_openalex() -> tuple[dict, list[dict]]:
    author = http_json(f"https://api.openalex.org/authors/{OPENALEX_AUTHOR_ID}")
    works: list[dict] = []
    cursor = "*"
    while cursor:
        q = urllib.parse.urlencode(
            {
                "filter": f"author.id:{OPENALEX_AUTHOR_ID}",
                "sort": "publication_year:desc",
                "per-page": "100",
                "cursor": cursor,
            }
        )
        data = http_json(f"https://api.openalex.org/works?{q}")
        batch = data.get("results", [])
        if not batch:
            break
        works.extend(batch)
        cursor = (data.get("meta") or {}).get("next_cursor")
        if len(batch) < 100:
            break

    parsed: list[dict] = []
    for w in works:
        title = (w.get("display_name") or w.get("title") or "").strip()
        if not title:
            continue
        year = w.get("publication_year")
        if not year:
            continue
        doi = clean_doi(w.get("doi"))
        loc = w.get("primary_location") or {}
        src = loc.get("source") or {}
        venue = (src.get("display_name") or "").strip()
        authorships = w.get("authorships") or []
        authors = [
            ((a.get("author") or {}).get("display_name") or "").strip()
            for a in authorships
            if (a.get("author") or {}).get("display_name")
        ]
        first_author = bool(authors and is_dervisoglu(authors[0]))
        biblio = w.get("biblio") or {}
        vol = biblio.get("volume") or ""
        issue = biblio.get("issue") or ""
        fp = biblio.get("first_page") or ""
        lp = biblio.get("last_page") or ""
        pages = f"{fp}-{lp}" if fp and lp and fp != lp else fp

        # Check for arXiv ID in locations/ids
        arxiv_id = None
        for loc_item in [loc] + (w.get("locations") or []):
            lid = (loc_item or {}).get("landing_page_url") or ""
            m = re.search(r"arxiv\.org/(?:abs|pdf)/([0-9]{4}\.[0-9]{4,5}|[a-z-]+/[0-9]{7})", lid, re.I)
            if m:
                arxiv_id = m.group(1)
                break

        landing_url = loc.get("landing_page_url") or (f"https://doi.org/{doi}" if doi else w.get("id"))
        category = classify_work(w.get("type") or "", venue, title)

        parsed.append(
            {
                "id": (w.get("id") or "").split("/")[-1],
                "title": title,
                "year": int(year),
                "authors": authors,
                "first_author": first_author,
                "venue": venue or "Journal / Archive",
                "volume": str(vol),
                "issue": str(issue),
                "pages": str(pages),
                "doi": doi,
                "arxiv": arxiv_id,
                "url": landing_url,
                "citations": int(w.get("cited_by_count") or 0),
                "category": category,
                "source": "openalex",
            }
        )
    return author, parsed


def fetch_orcid_works() -> list[dict]:
    rec = http_json(f"https://pub.orcid.org/v3.0/{ORCID_ID}/works")
    parsed: list[dict] = []
    for grp in rec.get("group", []):
        summaries = grp.get("work-summary") or []
        if not summaries:
            continue
        ws = summaries[0]
        title = (((ws.get("title") or {}).get("title") or {}).get("value") or "").strip()
        yr_str = ((ws.get("publication-date") or {}).get("year") or {}).get("value")
        if not title or not yr_str:
            continue
        venue = ((ws.get("journal-title") or {}).get("value") or "").strip()
        doi = None
        bibcode = None
        for eid in (ws.get("external-ids") or {}).get("external-id", []):
            et = (eid.get("external-id-type") or "").lower()
            ev = (eid.get("external-id-value") or "").strip()
            if et == "doi" and not doi:
                doi = clean_doi(ev)
            elif et == "bibcode" and not bibcode:
                bibcode = ev
        url = ((ws.get("url") or {}).get("value") or "").strip()
        if not url and doi:
            url = f"https://doi.org/{doi}"
        elif not url and bibcode:
            url = f"https://ui.adsabs.harvard.edu/abs/{urllib.parse.quote(bibcode)}"
        category = classify_work(ws.get("type") or "", venue, title)
        parsed.append(
            {
                "id": f"orcid-{ws.get('put-code')}",
                "title": title,
                "year": int(yr_str),
                "authors": ["A. Dervişoğlu et al."],
                "first_author": False,
                "venue": venue or "Journal / Archive",
                "volume": "",
                "issue": "",
                "pages": "",
                "doi": doi,
                "bibcode": bibcode,
                "arxiv": None,
                "url": url,
                "citations": 0,
                "category": category,
                "source": "orcid",
            }
        )
    return parsed


def compute_h_index(cites: list[int]) -> int:
    s = sorted(cites, reverse=True)
    h = 0
    for i, c in enumerate(s, 1):
        if c >= i:
            h = i
        else:
            break
    return h


def main() -> int:
    print("Fetching OpenAlex author & works...", flush=True)
    oa_author, oa_works = fetch_openalex()
    print(f"  OpenAlex returned {len(oa_works)} works.", flush=True)

    print("Fetching ORCID works...", flush=True)
    orcid_works = fetch_orcid_works()
    print(f"  ORCID returned {len(orcid_works)} works.", flush=True)

    # Merge & deduplicate by DOI or normalized title
    by_doi: dict[str, dict] = {}
    by_title: dict[str, dict] = {}
    merged: list[dict] = []

    def add_or_merge(item: dict) -> None:
        d = item.get("doi")
        nt = norm_title(item["title"])
        existing = (by_doi.get(d) if d else None) or by_title.get(nt)
        if existing:
            # Prefer richer OpenAlex metadata; enrich with ORCID bibcode/DOI if missing
            if not existing.get("doi") and d:
                existing["doi"] = d
                by_doi[d] = existing
            if not existing.get("bibcode") and item.get("bibcode"):
                existing["bibcode"] = item["bibcode"]
            if not existing.get("url") and item.get("url"):
                existing["url"] = item["url"]
            if item.get("citations", 0) > existing.get("citations", 0):
                existing["citations"] = item["citations"]
            if existing.get("venue") == "Journal / Archive" and item.get("venue") != "Journal / Archive":
                existing["venue"] = item["venue"]
            return
        merged.append(item)
        if d:
            by_doi[d] = item
        if nt:
            by_title[nt] = item

    for w in oa_works:
        add_or_merge(w)
    for w in orcid_works:
        add_or_merge(w)

    # Sort newest first, then citations desc
    merged.sort(key=lambda x: (x["year"], x["citations"], x["title"]), reverse=True)

    # Generate clean BibTeX key & ADS search link for each item
    for item in merged:
        first_last = "dervisoglu"
        if item["authors"]:
            parts = re.findall(r"[A-Za-z]+", item["authors"][0].split()[-1])
            if parts:
                first_last = parts[-1].lower()
        first_word = re.findall(r"[a-z0-9]+", item["title"].lower())
        wkey = first_word[0] if first_word else "paper"
        item["bibkey"] = f"{first_last}{item['year']}{wkey}"
        if item.get("bibcode"):
            item["ads_url"] = f"https://ui.adsabs.harvard.edu/abs/{urllib.parse.quote(item['bibcode'])}/abstract"
        elif item.get("doi"):
            item["ads_url"] = f"https://ui.adsabs.harvard.edu/search/q=doi%3A%22{urllib.parse.quote(item['doi'])}%22"
        else:
            item["ads_url"] = f"https://ui.adsabs.harvard.edu/search/q=title%3A%22{urllib.parse.quote(item['title'][:80])}%22"

    articles = [m for m in merged if m["category"] == "article"]
    cites_all = [m["citations"] for m in merged]
    summary_stats = oa_author.get("summary_stats") or {}

    payload = {
        "updated_at": datetime.now(timezone.utc).strftime("%Y-%m-%d"),
        "orcid": ORCID_ID,
        "openalex_id": OPENALEX_AUTHOR_ID,
        "metrics": {
            "total_works": len(merged),
            "journal_articles": len(articles),
            "first_author": sum(1 for m in merged if m["first_author"]),
            "total_citations": int(oa_author.get("cited_by_count") or sum(cites_all)),
            "h_index": int(summary_stats.get("h_index") or compute_h_index(cites_all)),
        },
        "publications": merged,
    }

    OUT_PATH.parent.mkdir(parents=True, exist_ok=True)
    OUT_PATH.write_text(json.dumps(payload, indent=2, ensure_ascii=False) + "\n", encoding="utf-8")
    print(f"Wrote {len(merged)} deduplicated works to {OUT_PATH}")
    print("Metrics:", payload["metrics"])
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
