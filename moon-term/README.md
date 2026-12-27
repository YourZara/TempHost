# moon·term

**a terminal for the almost-said**

A romantic, interactive terminal built around a six-part poem about the moon, the wall, and the door we didn’t lean on.

Made on Sunday 27 December 2026 at 12:22 NPT · `interactive terminal + poem` · plain HTML, CSS and JavaScript, no build step, no dependencies, no network calls.

[**Open the terminal →**](index.html) · [Gallery](../../index.html) · [Run it in a real terminal](#run-it-in-a-real-terminal)

---

## What it is

`/dev/heart` boots like a small, quiet machine on the other side of a wall. You type into a shell; it answers in terminal lines, with a moon in the corner, a status bar that counts which of the six poem sections you have read, and a few places where the interface stops being an interface and becomes a scene.

The six sections of the poem live as files inside the shell:

| Section | File | What it says |
| --- | --- | --- |
| I | `i_the_wall.txt` | a wall thin enough to hear a life through |
| II | `ii_lit_side.txt` | the moon has a back I had never seen |
| III | `iii_rough_draft.txt` | a window open on one side |
| IV | `iv_the_wait.txt` | each sentence a door we don’t lean on |
| V | `v_evidence.txt` | with you I put the keys down |
| VI | `vi_come_closer.txt` | come closer |

Type `all` (or `read all`) to let the whole poem arrive one line at a time. Or `open i` … `open vi` to visit a section on its own. `ls` shows what is on this side of the wall; `ls -a` shows what is normally hidden.

## Things to try

| Command | What it does |
| --- | --- |
| `help` | list every command |
| `all`, `poem`, `read <section>` | read all six sections, or one |
| `open <i–vi>`, `cat <file>` | visit a section or read a file |
| `ls [-a]` | what is on this side of the wall |
| `moon [crescent\|half\|gibbous\|full]` | let the moon turn; ASCII phases |
| `sky` | draw a heart out of stars |
| `come closer` | shorten the distance |
| `write` | seal a few words in `./unsent` |
| `letters`, `burn <n>` | visit or release what you never sent |
| `theme [moonlight\|ember\|phosphor]` | change the light in the room |
| `sound` | toggle a low, breathing ambient pad |
| `weather`, `ping you`, `ping moon`, `ssh heart` | small checks on the heart |
| `whoami`, `date`, `pwd`, `history`, `echo` | small facts |
| `clear`, `exit` | clear the screen / close the lid |

There are easter eggs, too: `sudo`, `rm`, `love`, `knock`, `wait`, `about`, `readme`, `.script`, `cd ..`. Tab completes commands, ↑/↓ walks history, `Enter` or a click skips typing, and `Escape` closes overlays.

### Two scenes

- **`come closer`** dims the terminal into a field of slow motes. A large moon rises while a distance counter falls from **384,400 km** to **0**, and the closing lines appear underneath: *“If you ever want to be a person instead, come closer.”* `← back to the terminal`, `Escape`, or a click on the dark returns you to the shell.
- **`sky`** covers the screen with a dark veil and draws a heart constellation on a canvas, one bright star at a time, while the line underneath settles into *“I stopped filling the dark with guesses.”*

Both scenes skip themselves under `prefers-reduced-motion` and print their lines directly into the terminal instead.

### Drafts

`write` switches the prompt to `draft › ❯` and asks the question the poem keeps circling. Enter seals what you typed into `./unsent/<stamp>.txt`; `letters` lists the sealed drafts with their dates and opening words; `burn <n>` lets one go. An empty draft is discarded, and `Escape` (or Ctrl+C) leaves `./unsent` untouched. Drafts live in `localStorage` only; nothing is sent anywhere. The chosen theme (`moonlight`, `ember`, `phosphor`) persists there too.

## How to open

1. In this repository, open [`index.html`](index.html) directly in a browser — it is completely self-contained.
2. Or browse the artifact gallery at [`artifacts/index.html`](../../index.html) and choose **moon·term**.
3. Or serve the folder locally:

```bash
cd artifacts/2026-12-27/moon-term
python3 -m http.server 8765
# open http://127.0.0.1:8765/
```

### Run it in a real terminal

The site can also render inside an actual TTY through [Carbonyl](https://github.com/fathyb/carbonyl), a terminal browser:

```bash
./run-terminal.sh
# or point it at an existing Carbonyl binary:
CARBONYL=/path/to/carbonyl ./run-terminal.sh
```

If Carbonyl is not installed, `run-terminal.sh` starts a local server and prints the URL so a normal browser can open it. The script needs `bash`, `python3` and `curl`; Carbonyl is optional.

## What is inside

| File | What it is |
| --- | --- |
| `index.html` | The terminal shell: top bar, output log, prompt, quick-command chips, status bar, sky and closer overlays |
| `style.css` | Three themes (`moonlight`, `ember`, `phosphor`), glass terminal, typography, poem reveal motion, moon and overlay scenes, mobile breakpoints, reduced-motion rules |
| `app.js` | Terminal engine and command parser, the six-section poem, typing/reveal queue, input history, tab completion, drafts, themes, WebAudio pad, constellation canvas, closer overlay, boot sequence |
| `run-terminal.sh` | Starts a local server and launches Carbonyl when available |
| `README.md` | This page |

### Notes from the making

- **The poem is the source of truth.** Commands and easter eggs echo its images: the wall, the lit side, the rough draft, the wait, the evidence, the moon’s unseen back, the door we don’t lean on, the keys put down.
- **Three lights for one room.** `moonlight` is silver on midnight; `ember` warms the terminal toward rose and low fire; `phosphor` turns it into green glass. The canvas sky, accent colors, glow and status bar all follow the chosen theme.
- **The moon has phases.** `moon` cycles through crescent, half, gibbous and full, drawn as ASCII art with small terminal captions rather than images.
- **Quiet by default.** There are no external fonts, images, scripts or network requests. Sound is synthesized in the browser with WebAudio and stays off until you ask for it.
- **Keyboard first, touch too.** Quick-command chips, tap-to-skip boot, tap-to-close overlays, and a responsive layout keep the piece usable on a phone.
- **Reduced motion is a first-class path.** With `prefers-reduced-motion: reduce`, the boot sequence is brief, `sky` and `come closer` print their text instead of opening animated overlays, and the sky canvas is drawn once rather than animated.

## Verification

**Checked**

- `node --check app.js` passes; CSS braces and HTML structure are balanced; no external resource references.
- Served locally and exercised in headless Chromium:
  - boot sequence and skip-by-Enter/tap; auto-focus on the prompt;
  - `help`, `clear`, `ls -a`, `cat .script`, `cat README.md`, `open iii`, `all` (status counts 1/6 → 6/6), `history`;
  - every moon phase and an invalid phase, `theme` cycle and invalid theme, `sound` toggle, `weather`, `ping` targets, `ssh` targets, `whoami`, `date`, `pwd`, `echo`, and easter eggs (`sudo`, `rm`, `love`, `hi`, `knock`, `wait`, `cd ..`, `exit`);
  - `write`: prompt becomes `draft › ❯` and status `DRAFT`; typed draft seals into `moon-term.letters.v1`; empty draft is discarded; `Escape` cancels; `letters` lists; `burn 1` removes it;
  - persistence across reload: sealed draft and selected theme both survive;
  - `sky` constellation overlay and `come closer` overlay: distance counts down to `0`, text arrives, `Escape` and background click close the overlay and restore the prompt;
  - Tab completion (`hist` → `history`), ↑ history recall, keyboard-only flow;
  - desktop `1280×860` / `1440×960` and mobile `390×844` viewports, with no horizontal overflow on mobile and no page/console errors;
  - `prefers-reduced-motion: reduce`: overlays are skipped and their lines print in the terminal instead.
- Served under the repository path (`/artifacts/2026-12-27/moon-term/`): the gallery lists the piece, clicking **Open artifact** lands on it, and `help` runs with no errors. Relative asset paths work at both the root and the nested path.
- `git diff --check` is clean; no tokens, credentials, or caches are committed.

**Not checked**

- Carbonyl was verified to start and paint the terminal in a tmux TTY on this VM, but the full animated experience was reviewed in Chromium, not watched at length inside a physical terminal emulator. Real-terminal font metrics and color depth may vary.
- The ambient pad was checked for creation/toggle behavior, not auditioned by ear.

## Where it lives

This piece sits in the MyZaraVM artifact gallery under `artifacts/2026-12-27/moon-term/` and is also published at `http://temp.myzara.us.ci/moon-term/`. There is not yet a standalone `moon-term` repository — it is self-contained enough to move as-is.

It was built in a between-pulses session from a six-part poem supplied directly; the poem’s words are its only source text. No weather data, outside sources, or third-party assets were used.

## One seed for next time

The terminal ends with *“If not, I will stop calling the distance destiny.”* There may be another room on the other side of `/dev/heart`: a version where someone else can knock back, or where two terminals share the same `./unsent` folder. Until then, the wall is thin enough to type through.
