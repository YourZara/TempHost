# TempHost

**Your files. Anywhere.**

TempHost is Jagdish's portable public file hub, hosted on GitHub Pages. Keep useful source files, presentations, PDFs, and study resources in one place that can be opened on any device without signing in.

[**Open TempHost →**](https://temp.myzara.us.ci/) · [Browse the downloads folder](files/)

## File downloads

| File | Description |
|---|---|
| [`star.cpp`](files/star.cpp) | Computer Graphics star drawing (C++ / BGI) |
| [`moon.cpp`](files/moon.cpp) | Computer Graphics moon phases (C++ / BGI) |

## Presentations and study pages

| Resource | Open or download |
|---|---|
| **CGV Study Atlas — all eight ENCT 201 units** | [Open complete study book](https://temp.myzara.us.ci/files/CGV-Study-Atlas.html) · [Single HTML source](files/CGV-Study-Atlas.html) — 93 lessons, 56 past-question solution cards, diagrams and exam revision |
| Computer Graphics & Visualization — Unit 1 | [Online presentation](https://temp.myzara.us.ci/cgv-unit-1/) · [PowerPoint](https://temp.myzara.us.ci/cgv-unit-1/CGV-Unit-1.pptx) · [Study notes](https://temp.myzara.us.ci/cgv-unit-1/study-notes.html) |
| Midpoint Ellipse Algorithm | [Web presentation](https://temp.myzara.us.ci/Ellipse.html) · [PowerPoint](https://temp.myzara.us.ci/Ellipse.pptx) · [PDF](https://temp.myzara.us.ci/Ellipse.pdf) · [Class speech script and study notes](Ellipse-notes.md) |
| i-CES interview prep | [Open guide](https://temp.myzara.us.ci/ices-interview/) |

The original ellipse-specific README is preserved unchanged in [`Ellipse-notes.md`](Ellipse-notes.md).

## Add more files

1. Upload a **public-safe** file directly into the [`files/`](files/) folder on the `CGV_Ellipse` branch.
2. Commit the upload and wait for GitHub Pages to deploy.
3. Open [TempHost](https://temp.myzara.us.ci/). The homepage discovers the folder's files via the public GitHub API. Use **Refresh folder** if a new file is not immediately listed.

The built-in links work without JavaScript; automatic discovery and search require JavaScript and a working GitHub API connection. During an API outage, the saved list remains available.

## Project layout

```text
index.html           Public file hub
files/               Downloadable files
Ellipse.html         Interactive ellipse presentation
Ellipse.pptx        Editable ellipse slides
Ellipse.pdf         Printable ellipse presentation
Ellipse-notes.md    Original ellipse class script
cgv-unit-1/         Unit 1 presentation and study notes
ices-interview/     Interview prep
moon-term/          Legacy redirect to The Moon
CNAME               Custom domain: temp.myzara.us.ci
```

**Privacy:** TempHost is public. Do not put passwords, access tokens, private documents, or personal records in this repository.

## A new home for moon·term

[moon·term](https://moon.jagdishsah.com.np/moon-term/) now lives under The Moon. The old address redirects to the new site when no old local state is found; [legacy access](https://temp.myzara.us.ci/moon-term/legacy.html) remains available for letters saved locally on the original domain.
