#!/usr/bin/env python3
"""Render MkDocs pages from catalog.json."""

from __future__ import annotations

import json
import re
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
CATALOG = ROOT / "catalog.json"
DOCS = ROOT / "docs"
PAPERS_DIR = DOCS / "papers"
PAPERS_MONTHS_DIR = PAPERS_DIR / "by-month"
PAPERS_YEARS_DIR = PAPERS_DIR / "by-year"
THEMES_DIR = DOCS / "themes"

DATE_DAY_RE = re.compile(r"^\d{4}-\d{2}-\d{2}$")
DATE_MONTH_RE = re.compile(r"^\d{4}-\d{2}$")


def slugify(text: str) -> str:
    slug = re.sub(r"[^a-z0-9]+", "-", text.lower()).strip("-")
    return slug or "theme"


def published_papers(data: dict) -> list[dict]:
    papers = [p for p in data.get("papers", []) if p.get("published", True)]
    papers.sort(key=lambda p: (p.get("order", 10_000), p.get("title", "")))
    return papers


def paper_date_value(paper: dict) -> str:
    return str(paper.get("date", "")).strip()


def paper_date_label(paper: dict) -> str:
    d = paper_date_value(paper)
    return d or "undated"


def paper_date_sort_token(paper: dict) -> str:
    d = paper_date_value(paper)
    if DATE_DAY_RE.match(d):
        return d
    if DATE_MONTH_RE.match(d):
        return f"{d}-00"
    return "0000-00-00"


def paper_month_key(paper: dict) -> str:
    d = paper_date_value(paper)
    if DATE_DAY_RE.match(d):
        return d[:7]
    if DATE_MONTH_RE.match(d):
        return d
    return "undated"


def paper_year_key(paper: dict) -> str:
    d = paper_date_value(paper)
    if DATE_DAY_RE.match(d) or DATE_MONTH_RE.match(d):
        return d[:4]
    return "undated"


def papers_alphabetical(papers: list[dict]) -> list[dict]:
    return sorted(papers, key=lambda p: p.get("title", "").lower())


def papers_chronological(papers: list[dict]) -> list[dict]:
    items = sorted(papers, key=lambda p: p.get("title", "").lower())
    return sorted(items, key=paper_date_sort_token, reverse=True)


def paper_month_groups(papers: list[dict]) -> list[tuple[str, list[dict]]]:
    grouped: dict[str, list[dict]] = {}
    for paper in papers:
        grouped.setdefault(paper_month_key(paper), []).append(paper)

    month_keys = sorted((m for m in grouped if m != "undated"), reverse=True)
    if "undated" in grouped:
        month_keys.append("undated")

    out: list[tuple[str, list[dict]]] = []
    for month in month_keys:
        items = sorted(grouped[month], key=lambda p: p.get("title", "").lower())
        items = sorted(items, key=paper_date_sort_token, reverse=True)
        out.append((month, items))
    return out


def paper_year_groups(papers: list[dict]) -> list[tuple[str, list[dict]]]:
    grouped: dict[str, list[dict]] = {}
    for paper in papers:
        grouped.setdefault(paper_year_key(paper), []).append(paper)

    year_keys = sorted((y for y in grouped if y != "undated"), reverse=True)
    if "undated" in grouped:
        year_keys.append("undated")

    out: list[tuple[str, list[dict]]] = []
    for year in year_keys:
        items = sorted(grouped[year], key=lambda p: p.get("title", "").lower())
        items = sorted(items, key=paper_date_sort_token, reverse=True)
        out.append((year, items))
    return out


def chips(themes: list[str], prefix: str = "") -> str:
    # Use Markdown links (with attr_list classes) so MkDocs rewrites .md -> .html.
    links: list[str] = []
    for theme in themes:
        slug = slugify(theme)
        links.append(f"[{theme}]({prefix}themes/{slug}.md){{ .theme-chip }}")
    return " ".join(links)


def action_links(paper: dict, prefix: str = "", download_label: str = "Download") -> list[str]:
    pdf = paper["pdf"]
    links = [
        f"[Open PDF]({prefix}pdf/{pdf})",
        f"<a href=\"{prefix}pdf/{pdf}\" download>{download_label}</a>",
    ]

    website_url = paper.get("website_url", "").strip()
    if website_url:
        links.insert(0, f"[Open interactive report]({prefix}{website_url})")

    simulator_url = paper.get("simulator_url", "").strip()
    if simulator_url:
        links.insert(0, f"[Open Simulator]({prefix}{simulator_url})")

    arxiv_url = paper.get("arxiv_url", "").strip()
    if arxiv_url:
        links.append(f"[arXiv]({arxiv_url})")

    return links


def paper_page(paper: dict) -> str:
    slug = paper["slug"]
    title = paper["title"]
    summary = paper["summary"]
    pdf = paper["pdf"]
    themes = paper.get("themes", [])
    date_line = f"**Date:** {paper_date_label(paper)}"
    links = action_links(paper, prefix="../", download_label="Download PDF")
    links_line = " | ".join(links)
    simulator_url = paper.get("simulator_url", "").strip()
    simulator_preview = paper.get("simulator_preview", "").strip()
    simulator_preview_block = ""
    article_block = ""
    if article := paper.get("article", "").strip():
        article_path = (ROOT / article).resolve()
        if not article_path.is_relative_to((ROOT / "articles").resolve()):
            raise ValueError("Article sources must be inside articles/")
        article_block = article_path.read_text(encoding="utf-8").strip() + "\n\n## Full report\n\n"
    if simulator_url and simulator_preview:
        simulator_preview_block = f"""
## Simulator

[![Simulator preview](../{simulator_preview}){{ .simulator-preview }}](../{simulator_url})
"""

    return f"""# {title}

{summary}

{date_line}

{chips(themes, prefix="../")}

{links_line}

{simulator_preview_block}

{article_block}![First page preview](../assets/thumbs/{slug}.png){{ .paper-thumb-large }}

## Inline Reader

<iframe src=\"../pdf/{pdf}#view=FitH\" class=\"pdf-frame\" title=\"{title}\" loading=\"lazy\"></iframe>
"""


def papers_index(papers: list[dict]) -> str:
    lines: list[str] = [
        "# Papers",
        "",
        "Browse papers in both alphabetical and chronological views.",
        "",
        "- [Alphabetical](alphabetical.md)",
        "- [Chronological](chronological.md)",
        "- [By Month](by-month/index.md)",
        "- [By Year](by-year/index.md)",
        "",
        "## Recent Papers",
        "",
    ]
    for paper in papers_chronological(papers)[:10]:
        lines.append(
            f"- **[{paper['title']}]({paper['slug']}.md)** ({paper_date_label(paper)})"
        )
    lines.append("")
    return "\n".join(lines)


def papers_alphabetical_page(papers: list[dict]) -> str:
    lines: list[str] = [
        "# Papers: Alphabetical",
        "",
        "[Papers overview](index.md) · [Chronological](chronological.md) · [By month](by-month/index.md) · [By year](by-year/index.md)",
        "",
    ]
    for paper in papers_alphabetical(papers):
        title = paper["title"]
        slug = paper["slug"]
        summary = paper["summary"]
        lines.extend(
            [
                f"- **[{title}]({slug}.md)** ({paper_date_label(paper)})",
                f"  {summary}",
                "",
            ]
        )
    return "\n".join(lines)


def papers_chronological_page(papers: list[dict]) -> str:
    lines: list[str] = [
        "# Papers: Chronological",
        "",
        "[Papers overview](index.md) · [Alphabetical](alphabetical.md) · [By month](by-month/index.md) · [By year](by-year/index.md)",
        "",
    ]
    for month, items in paper_month_groups(papers):
        lines.extend(
            [
                f"## {month}",
                "",
                f"[Open month page](by-month/{month}.md)",
                "",
            ]
        )
        for paper in items:
            lines.append(
                f"- **[{paper['title']}]({paper['slug']}.md)** ({paper_date_label(paper)})"
            )
        lines.append("")
    return "\n".join(lines)


def papers_by_month_index(papers: list[dict]) -> str:
    lines: list[str] = [
        "# Papers by Month",
        "",
        "[Papers overview](../index.md) · [Alphabetical](../alphabetical.md) · [Chronological](../chronological.md) · [By year](../by-year/index.md)",
        "",
    ]
    for month, items in paper_month_groups(papers):
        lines.append(f"- [{month} ({len(items)})]({month}.md)")
    lines.append("")
    return "\n".join(lines)


def papers_by_month_page(month: str, papers: list[dict]) -> str:
    lines: list[str] = [
        f"# Papers in {month}",
        "",
        "[All months](index.md) · [All years](../by-year/index.md) · [Chronological](../chronological.md) · [Alphabetical](../alphabetical.md)",
        "",
    ]
    for paper in papers:
        title = paper["title"]
        slug = paper["slug"]
        summary = paper["summary"]
        lines.extend(
            [
                f"- **[{title}](../{slug}.md)** ({paper_date_label(paper)})",
                f"  {summary}",
                "",
            ]
        )
    return "\n".join(lines)


def papers_by_year_index(papers: list[dict]) -> str:
    lines: list[str] = [
        "# Papers by Year",
        "",
        "[Papers overview](../index.md) · [Alphabetical](../alphabetical.md) · [Chronological](../chronological.md) · [By month](../by-month/index.md)",
        "",
    ]
    for year, items in paper_year_groups(papers):
        lines.append(f"- [{year} ({len(items)})]({year}.md)")
    lines.append("")
    return "\n".join(lines)


def papers_by_year_page(year: str, papers: list[dict]) -> str:
    lines: list[str] = [
        f"# Papers in {year}",
        "",
        "[All years](index.md) · [All months](../by-month/index.md) · [Chronological](../chronological.md) · [Alphabetical](../alphabetical.md)",
        "",
    ]
    for paper in papers:
        title = paper["title"]
        slug = paper["slug"]
        summary = paper["summary"]
        lines.extend(
            [
                f"- **[{title}](../{slug}.md)** ({paper_date_label(paper)})",
                f"  {summary}",
                "",
            ]
        )
    return "\n".join(lines)


def theme_map(papers: list[dict]) -> dict[str, dict]:
    mapping: dict[str, dict] = {}
    for paper in papers:
        for theme in paper.get("themes", []):
            slug = slugify(theme)
            if slug not in mapping:
                mapping[slug] = {"name": theme, "slug": slug, "papers": []}
            mapping[slug]["papers"].append(paper)
    return mapping


def themes_index(mapping: dict[str, dict], themes_meta: dict[str, dict] | None = None) -> str:
    themes_meta = themes_meta or {}
    lines: list[str] = [
        "# Themes",
        "",
        "Click a theme to browse matching papers.",
        "",
    ]

    featured_items = [
        (slug, meta, mapping[slug])
        for slug, meta in themes_meta.items()
        if meta.get("featured") and slug in mapping
    ]
    if featured_items:
        lines.extend(
            [
                "## Featured Research Series",
                "",
            ]
        )
        for slug, meta, item in featured_items:
            name = meta.get("title") or item["name"]
            count = len(item["papers"])
            subtitle = meta.get("subtitle", "").strip()
            if subtitle:
                lines.append(f"- **[{name} ({count})]({slug}.md)** — {subtitle}")
            else:
                lines.append(f"- **[{name} ({count})]({slug}.md)**")
        lines.extend(
            [
                "",
                "## All Themes",
                "",
            ]
        )

    for item in sorted(mapping.values(), key=lambda x: x["name"].lower()):
        name = item["name"]
        slug = item["slug"]
        count = len(item["papers"])
        lines.append(f"- [{name} ({count})]({slug}.md)")
    lines.append("")
    return "\n".join(lines)


def render_theme_paper_item(paper: dict) -> list[str]:
    title = paper["title"]
    slug = paper["slug"]
    summary = paper["summary"]
    themes = paper.get("themes", [])
    links = [f"[Open Page](../papers/{slug}.md)", *action_links(paper, prefix="../")]
    return [
        f"- **[{title}](../papers/{slug}.md)**",
        f"  Date: {paper_date_label(paper)}",
        f"  {summary}",
        f"  {chips(themes, prefix='../')}",
        f"  {' · '.join(links)}",
        "",
    ]


def theme_page(item: dict, meta: dict | None = None) -> str:
    name = item["name"]
    papers = sorted(item["papers"], key=lambda p: (p.get("order", 10_000), p.get("title", "")))

    if not meta:
        lines: list[str] = [
            f"# Theme: {name}",
            "",
            "[All themes](index.md) · [Home](../index.md)",
            "",
        ]
        for paper in papers:
            lines.extend(render_theme_paper_item(paper))
        return "\n".join(lines)

    heading = meta.get("title") or name
    lines = [
        f"# {heading}",
        "",
        "[All themes](index.md) · [Home](../index.md)",
        "",
    ]

    subtitle = meta.get("subtitle", "").strip()
    description = meta.get("description", "").strip()
    if subtitle or description:
        lines.extend(
            [
                "<section class=\"journal-intro\" markdown>",
                "",
            ]
        )
        if subtitle:
            lines.extend([f"**{subtitle}**", ""])
        if description:
            lines.extend([description, ""])
        lines.extend(
            [
                "</section>",
                "",
            ]
        )

    by_slug = {p["slug"]: p for p in papers}
    placed_slugs: set[str] = set()
    sections = meta.get("sections", [])

    for section in sections:
        sec_papers = [
            by_slug[s]
            for s in section.get("slugs", [])
            if s in by_slug and s not in placed_slugs
        ]
        if not sec_papers:
            continue
        placed_slugs.update(p["slug"] for p in sec_papers)
        lines.extend(
            [
                f"## {section['title']}",
                "",
            ]
        )
        blurb = section.get("blurb", "").strip()
        if blurb:
            lines.extend([f"*{blurb}*", ""])
        for paper in sec_papers:
            lines.extend(render_theme_paper_item(paper))

    remaining = [p for p in papers if p["slug"] not in placed_slugs]
    if remaining:
        if placed_slugs:
            lines.extend(["## Additional Papers", ""])
        for paper in remaining:
            lines.extend(render_theme_paper_item(paper))

    return "\n".join(lines)


def home_page(
    site: dict,
    papers: list[dict],
    mapping: dict[str, dict] | None = None,
    themes_meta: dict[str, dict] | None = None,
) -> str:
    title = site.get("title", "Journal of Bjorn")
    tagline = site.get("tagline", "")
    intro = site.get("intro", "")
    welcome = site.get("welcome", {})

    lines: list[str] = [
        f"# {title}",
        "",
        f"> {tagline}",
        "",
        intro,
        "",
    ]

    if welcome:
        lines.extend(
            [
                "<section class=\"journal-intro\" markdown>",
                "",
            ]
        )

        welcome_title = welcome.get("title")
        welcome_subtitle = welcome.get("subtitle")
        disclaimer = welcome.get("disclaimer")
        process_intro = welcome.get("process_intro")
        process_steps = welcome.get("process_steps", [])
        quality_title = welcome.get("quality_title")
        quality_text = welcome.get("quality_text")
        closing = welcome.get("closing")
        note_oe_title = welcome.get("note_oe_title")
        note_oe_text = welcome.get("note_oe_text")

        if welcome_title:
            lines.append(f"### {welcome_title}")
            lines.append("")
        if welcome_subtitle:
            lines.append(f"**{welcome_subtitle}**")
            lines.append("")
        if disclaimer:
            lines.append(disclaimer)
            lines.append("")
        if process_intro:
            lines.append(process_intro)
            lines.append("")
        if process_steps:
            for step in process_steps:
                lines.append(f"- {step}")
            lines.append("")
        if quality_title:
            lines.append(f"**{quality_title}**")
            lines.append("")
        if quality_text:
            lines.append(quality_text)
            lines.append("")
        if closing:
            lines.append(closing)
            lines.append("")
        if note_oe_title:
            lines.append(f"**{note_oe_title}**")
            lines.append("")
        if note_oe_text:
            lines.append(note_oe_text)
            lines.append("")

        lines.extend(
            [
                "</section>",
                "",
            ]
        )

    lines.extend(
        [
            "## Browse Papers",
            "",
            "[Alphabetical](papers/alphabetical.md) · [Chronological](papers/chronological.md) · [By month](papers/by-month/index.md) · [By year](papers/by-year/index.md)",
            "",
            "<div class=\"grid cards\" markdown>",
            "",
        ]
    )

    for paper in papers:
        slug = paper["slug"]
        title = paper["title"]
        summary = paper["summary"]
        themes = paper.get("themes", [])
        links = [f"[Open Page](papers/{slug}.md)", *action_links(paper)]

        lines.extend(
            [
                f"-   [![{title} preview](assets/thumbs/{slug}.png)](papers/{slug}.md)",
                f"    **[{title}](papers/{slug}.md)**",
                "",
                f"    {summary}",
                "",
                f"    *Date: {paper_date_label(paper)}*",
                "",
                f"    {chips(themes)}",
                "",
                f"    {' · '.join(links)}",
                "",
            ]
        )

    lines.extend(
        [
            "</div>",
            "",
            "## Browse by Theme",
            "",
        ]
    )

    if mapping and themes_meta:
        for slug, meta in themes_meta.items():
            if meta.get("featured") and slug in mapping:
                name = meta.get("title") or mapping[slug]["name"]
                count = len(mapping[slug]["papers"])
                subtitle = meta.get("subtitle", "").strip()
                lines.append(
                    f"- **Featured Series:** [{name} ({count} papers)](themes/{slug}.md)"
                    + (f" — {subtitle}" if subtitle else "")
                )
                lines.append("")

    lines.extend(
        [
            "[Open themes index](themes/index.md)",
            "",
        ]
    )
    return "\n".join(lines)


def main() -> None:
    data = json.loads(CATALOG.read_text(encoding="utf-8"))
    site = data.get("site", {})
    themes_meta = data.get("themes_meta", {})
    papers = published_papers(data)
    month_groups = paper_month_groups(papers)
    year_groups = paper_year_groups(papers)

    PAPERS_DIR.mkdir(parents=True, exist_ok=True)
    PAPERS_MONTHS_DIR.mkdir(parents=True, exist_ok=True)
    PAPERS_YEARS_DIR.mkdir(parents=True, exist_ok=True)
    THEMES_DIR.mkdir(parents=True, exist_ok=True)
    mapping = theme_map(papers)

    # Remove stale generated pages before re-rendering.
    for old in PAPERS_DIR.glob("*.md"):
        old.unlink()
    for old in PAPERS_MONTHS_DIR.glob("*.md"):
        old.unlink()
    for old in PAPERS_YEARS_DIR.glob("*.md"):
        old.unlink()
    for old in THEMES_DIR.glob("*.md"):
        old.unlink()

    # Generate landing page and index pages.
    (DOCS / "index.md").write_text(
        home_page(site, papers, mapping=mapping, themes_meta=themes_meta),
        encoding="utf-8",
    )
    (PAPERS_DIR / "index.md").write_text(papers_index(papers), encoding="utf-8")
    (PAPERS_DIR / "alphabetical.md").write_text(
        papers_alphabetical_page(papers), encoding="utf-8"
    )
    (PAPERS_DIR / "chronological.md").write_text(
        papers_chronological_page(papers), encoding="utf-8"
    )
    (PAPERS_MONTHS_DIR / "index.md").write_text(
        papers_by_month_index(papers), encoding="utf-8"
    )
    (PAPERS_YEARS_DIR / "index.md").write_text(
        papers_by_year_index(papers), encoding="utf-8"
    )

    for month, items in month_groups:
        (PAPERS_MONTHS_DIR / f"{month}.md").write_text(
            papers_by_month_page(month, items), encoding="utf-8"
        )
    for year, items in year_groups:
        (PAPERS_YEARS_DIR / f"{year}.md").write_text(
            papers_by_year_page(year, items), encoding="utf-8"
        )

    (THEMES_DIR / "index.md").write_text(
        themes_index(mapping, themes_meta=themes_meta), encoding="utf-8"
    )

    # Generate one page per paper.
    for paper in papers:
        slug = paper["slug"]
        (PAPERS_DIR / f"{slug}.md").write_text(paper_page(paper), encoding="utf-8")

    # Generate one page per theme.
    for item in mapping.values():
        slug = item["slug"]
        (THEMES_DIR / f"{slug}.md").write_text(
            theme_page(item, meta=themes_meta.get(slug)), encoding="utf-8"
        )


if __name__ == "__main__":
    main()
