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

## Ontology and controlled vocabulary (v1)

- ontology.ttl: OWL/RDFS classes and properties; namespace https://patialonso.github.io/P-Alonso-Creates-Website/knowledge/ontology.ttl#
- vocabulary.ttl: SKOS concept schemes for topics, resource status and attribution; namespace https://patialonso.github.io/P-Alonso-Creates-Website/knowledge/vocabulary.ttl#
- portfolio.jsonld: instance graph, including vocabulary concepts for standalone retrieval.
- shapes.ttl: SHACL resource and evidence constraints.
- evidence.md: readable evidence index for systems without RDF support.

A project or experience has topics, status and evidence. Evidence has source, statement, attribution and topics; only individual evidence credits the person directly. A topic tag does not establish personal proficiency. No OWL rule infers a skill from team participation, future plans or a broader SKOS concept. Use preferred labels in new records; alternative labels are genuine lexical variants, not loose associations. Preserve stable IDs. Do not equate reported outcomes with independently verified credentials.

Validation procedure: load portfolio.jsonld with ontology.ttl and vocabulary.ttl into an RDF processor; validate with shapes.ttl (e.g. pySHACL). The build checked unique IDs, vocabulary references and verbatim evidence against llms-full.txt; full SHACL execution is not yet performed. Recheck evidence against the public HTML when updating the snapshot.
