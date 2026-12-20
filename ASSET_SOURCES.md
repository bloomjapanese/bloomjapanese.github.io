# Asset sources

- `img/cinematic/study-pale-locked.jpg`: generated study scene; the original lighting is the reference for the softer mint paint edit.
- `img/cinematic/lounge.jpg` and `classroom.jpg`: generated scenes based on the user-approved room moodboard. The classroom chair is very pale lavender.
- `img/cinematic/daisy-cutout.png`: background-extraction derivative of user-supplied publicity photo 6, produced with the built-in image_gen tool.
- `img/cinematic/daisy-about.jpg` and `daisy-original.jpg`: web-sized copies of user-supplied publicity photos 4 and 6. Source photos were not overwritten.
- Download previews and downloadable teaching resources are reused unchanged from the existing website.
- `img/clay/*.png`: 22 original transparent clay assets generated on 2026-12-08 with the built-in image_gen tool. Simple rounded forms, opaque pastel colors, matte handmade texture and soft upper-left light. These replace all former `img/charms` references. Japanese characters on blank clay tiles are live Klee One text. Decorative daisy icons are not the official logo.
- Nunito and Playpen Sans are supplied with their SIL Open Font License notices in `fonts/`. Playpen notice source: https://raw.githubusercontent.com/google/fonts/main/ofl/playpensans/OFL.txt
- Cormorant Garamond, Jost, Rokkitt, Parisienne, Noto Serif JP and Klee One are delivered as WOFF2 subsets with their SIL Open Font License and copyright notices. The original full fonts are retained in the private project archive.
- `img/cinematic/*-props.png`: earlier generated groups retained as historical assets; current pages use the simpler new `img/clay/` objects instead. Room photographs and publicity photographs retain their previous files and lighting.

Generation prompts and original image masters are retained in the private project design archive, outside the published site.

- `img/clay-ui/*.png`: five original transparent matte-clay slabs (mint, peach, sky, lavender, butter) generated with the built-in image_gen tool for the approved colorful redesign. CSS nine-slice rendering preserves their rounded edges and material; all visible text remains HTML. Source references are the previously generated clay bowl and book. Prompt records and masters are retained in the private project archive.

- `img/chapter-clay/`: generated shelf, tab and frame assets from the approved shelf-navigation concept.
- `img/european-clay/`: original matte clay frame images derived from Daisy’s approved restrained European moodboard. Labels remain live HTML.
- `img/clay-story/`: thirty original clay objects matched to the existing page copy. Generated with the built-in image_gen tool. Source PNGs and prompts are retained in the private shared project.

## PDF detail previews (2026-12-09)

`img/pdf-previews/` contains cropped first-page renders of the existing public Hiragana Chart and N5 Verbs Plain Form Quiz PDFs. Original teaching text and files are unchanged. Poppler rendering and lossless WebP encoding; no generated learning characters. Source files remain in `downloads/`.

## Practice with Daisy

- Japanese with Daisy created the garden scene in `img/practice-garden.jpg` with OpenAI image generation.
- The 46 pronunciation clips in `audio/kana/` use Daisy’s authorized AI voice from the Japanese with Daisy lessons (Higgsfield).
- Japanese with Daisy supplied the stroke paths and lesson timings in `js/kana-data.js`.

## Hinata Station

- The station, monorail and overhead map in `town/` are renders of the original Japanese with Daisy game. The track mask comes from the scene’s depth data.
- The three listening exercises in `town/voice/` combine individual kana from Daisy’s Japanese lesson recordings (Higgsfield). Each highlighted beat follows the audio. The small っ marks a pause.
