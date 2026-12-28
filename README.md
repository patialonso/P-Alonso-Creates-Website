# Alonso Creates

My personal portfolio exploring the intersection of data, technology and people through human-centred design and interactive storytelling.

**[Visit my portfolio](https://patialonso.github.io/P-Alonso-Creates-Website/)**

## The idea behind it

I wanted to create something that feels more like my own sketchbook than a conventional professional portfolio. It brings together my background in data analytics, my experience in digital product management and what I am learning through my MSc in Human–Computer Interaction.

The website also explores a question from my Information Organisation studies: how can the same collection of resources support different information needs? Visitors can explore my work visually, while AI systems and other automated readers can retrieve a structured representation of the same public information.

## Selected work

| Project | Focus |
| --- | --- |
| [Look Beyond](https://patialonso.github.io/P-Alonso-Creates-Website/portfolio.html#look) | Museum experience, user research and interaction design |
| [ECHO](https://patialonso.github.io/P-Alonso-Creates-Website/portfolio.html#echo) | Multimodal interaction and applied machine learning |
| [Tempo](https://patialonso.github.io/P-Alonso-Creates-Website/portfolio.html#tempo) | Running analytics and information organisation |
| [UniFind](https://patialonso.github.io/P-Alonso-Creates-Website/portfolio.html#unifind) | Human–AI interaction and university discovery |
| [WildWithin](https://patialonso.github.io/P-Alonso-Creates-Website/portfolio.html#wildwithin) | Product discovery and UX design |
| [Time’s Up!](https://patialonso.github.io/P-Alonso-Creates-Website/portfolio.html#timesup) | Digital well-being and product strategy |

The case studies distinguish my own contributions from team outcomes, proposed designs from implemented systems, and research findings from future plans.

## Information organisation

The semantic layer is an application of principles from my Information Organisation course at the University of Amsterdam. Its purpose is to reduce the semantic gap between the visual experience and machine-readable information, without redesigning the website around automated readers.

- **Resource descriptions and granularity:** a concise index, detailed case studies and individual evidence statements.
- **Controlled vocabulary (SKOS):** preferred labels, alternative labels and concept hierarchies for professional topics, status and attribution.
- **Ontology (OWL/RDFS):** explicit classes and properties connecting projects, work experience and evidence.
- **Knowledge graph (JSON-LD):** linked resources using Schema.org, Dublin Core and the portfolio vocabulary.
- **Provenance and attribution:** source-backed statements that distinguish individual contributions, team work and planned activities.
- **Validation (SHACL):** constraints for checking the structure of the graph.

For example, AI evaluation is not just a keyword: the graph connects it to evidence from my digital product management experience at Arthrex and the relevant public CV statements. A project topic alone does not establish an individual skill.

### Machine-readable resources

| Resource | Purpose |
| --- | --- |
| [llms.txt](./llms.txt) | Guide to the available content |
| [llms-full.txt](./llms-full.txt) | Consolidated public CV, case studies and evidence |
| [sitemap.xml](./sitemap.xml) | Sitemap of independently addressable HTML documents |
| [knowledge/ontology.ttl](./knowledge/ontology.ttl) | Formal semantic model |
| [knowledge/vocabulary.ttl](./knowledge/vocabulary.ttl) | Controlled vocabulary |
| [knowledge/portfolio.jsonld](./knowledge/portfolio.jsonld) | Knowledge graph |
| [knowledge/evidence.md](./knowledge/evidence.md) | Source-backed evidence index |
| [knowledge/shapes.ttl](./knowledge/shapes.ttl) | SHACL validation constraints |

See the [information model documentation](./knowledge/README.md) for competency questions, scope and maintenance decisions.

### Current limitations

The HTML remains the source of truth. The knowledge layer is currently a snapshot and needs to be updated alongside content changes. Identifier, reference and evidence checks have been performed; full SHACL validation and external AI retrieval evaluation remain outstanding. Project-specific URLs currently use fragments, and independently indexable project pages remain a possible improvement.

The semantic layer is intended to improve information organisation and retrieval. It does not guarantee search rankings, ATS compatibility or adoption of the ontology by external AI systems.

## Built with

- HTML, CSS and JavaScript
- GitHub Pages
- RDF, OWL/RDFS, SKOS, JSON-LD and SHACL
- Schema.org and Dublin Core metadata

## Author

Patricia Alonso Muñoz  
Data Analytics | Digital Product Management | Human–Computer Interaction

*An ongoing creative project.*
