# Content pack

Structured, reviewable clinical content for EmergencyIQ. Application code
does not contain algorithms, doses, intervals or thresholds.

Nothing in this directory is approved. Every module is `status: unreviewed`
and every clinical field is `TODO(clinical)`. Unreviewed content must not
reach a release build.

## How to add real content

1. Open the current publisher document. Record organisation, title, edition,
   date and URL in the module `source` block. Do not cite a document you
   have not opened.
2. Transcribe. Do not paraphrase, and do not fill gaps from memory.
3. A named clinician reviews the transcription against the source and sets
   `review.status: approved`.
4. Bump the content pack version.

The SDCEP Practice Support Manual page
[Medical emergencies in dental practice](https://www.psm.sdcep.org.uk/topics/medical-emergencies-and-life-support/medical-emergencies-in-dental-practice/)
is the **index** that named these modules. It is not the document to
transcribe algorithms from. See [`docs/CLINICAL-SOURCES.md`](../docs/CLINICAL-SOURCES.md).

The phone app loads a generated JSON pack (`npm run pack:content` writes
`app/assets/pack.json`). Edit the YAML here, not that JSON file.

## Layout

| Path | What |
| --- | --- |
| [`schema.yaml`](schema.yaml) | Structure the engine validates |
| [`modules/`](modules/) | One YAML file per guided module |

Kit-register item lists are not populated yet. They wait on a reading of
the Scottish Government 2024 kit document and the PSM drugs/equipment
pages.

## Modules

In-scope stubs follow the PSM/BNF list, plus RCUK-shaped cardiac
sub-modules and the additional events the PSM page names (aspiration,
choking, stroke).

`local-anaesthetic-toxicity` is `scope: reviewer-decision` — it appears in
the product brief, not on the PSM index page.
