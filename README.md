# The Economist, 1870 and 1908–1915: a reading edition

A static site for reading the weekly issues of *The Economist* in
[ocr_13](https://github.com/jburnford/ocr_13), split into articles, with each article's text beside the
Internet Archive scan of its page.

**Site:** https://jimclifford.ca/the_economist/

- 382 issues: 1 January 1870, and January 1908 to April 1915.
- 23,687 articles, found from each issue's own table of contents: leaders, Notes on Business and
  Finance, Foreign and Colonial Correspondence, letters, reviews, company meetings, trade reports.
- Each article is tagged with the commodities and places it names, with an index page for each.
- Search over titles, tags and dates.

The text is machine OCR (Chandra 2) and has not been checked by hand. Figures in tables are not
reproduced and should be read from the scan. Tags are finding aids, not findings.

This repository holds only the built site. The code and data that make it are part of
[Global Ghost Acres](https://github.com/jburnford/spark-drive-archive) (`scripts/parse_economist_articles.py`,
`scripts/tag_economist_articles.py`, `scripts/build_economist_site.py`, `layer2_llm/economist/`).

Not affiliated with or endorsed by The Economist Group. The issues here were printed before 1926;
the OCR text is dedicated to the public domain under
[CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/), as in ocr_13. Page images are served
by the Internet Archive.
