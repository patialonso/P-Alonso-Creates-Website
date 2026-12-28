# Information organisation model

Scope: public professional portfolio, not private CV data or recruitment scoring.

## Competency questions

1. Who is the portfolio about and what public education and experience does it describe?
2. Which projects are in the collection and what is each project's topic?
3. What did Patricia personally contribute, and what was accomplished by a team?
4. Which methods were used or proposed, what outcomes were measured, and what limitations apply?
5. Where can each claim be checked in the original human-readable source?

## Model

Schema.org Person, WebSite, CollectionPage, ItemList, CreativeWork, CollegeOrUniversity; Dublin Core source. Identifiers are absolute IRIs. The collection contains projects; the person contributes to projects (not equivalent to sole authorship). Keywords describe project topics, not certified individual skills. The same source can be retrieved through human-facing navigation, a concise index, full text or JSON-LD. No inference from absent values (open-world assumption).

## Maintenance

The HTML remains the source of truth. llms-full.txt is extracted from the public CV and cases, with source links and explicit status notes. Regenerate it when the source changes. The JSON-LD graph uses only public information; retain stable project IDs and check attribution. Sitemap contains actual documents, not fragments. GitHub Pages project-level robots.txt cannot govern the domain root. No transcript or private data is published by this layer.
