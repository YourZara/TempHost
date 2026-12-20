# Ellipse Presentation — Class Speech Transcript, Actions & Follow-up

**Deck:** `Ellipse.pptx` (15 slides, 16:9, ~14–15 minutes + Q&A) — synced with `Ellipse.pdf`, `Ellipse.html`, and `index.html`
**Topic:** Mid-Point Ellipse Algorithm — Unit 2, Topic 2.3 (ENCT 201, Computer Graphics and Visualization)
**Presented by:** Jagdish Sah (`PAS082BCT024`) · **Submitted to:** HPB · **Campus:** Pashchimanchal Campus (WRC), IOE, Tribhuvan University

> **About "transcript":** no audio or video recording of the class was in the folder, so this
> README is the **word-for-word transcript of what you will say in class** (your presentation
> script), paired with the **physical action** to perform on every slide, plus the action
> checklist to complete before, during and after the class. If an actual recording is added
> later, it can be transcribed separately and appended here.

---

## 0. At a glance

| Item | Detail |
|---|---|
| Slides | 15 (title, 12 content, summary, thank you) |
| Study aids | Hover/drag over **`?`** (top-right on every slide) in `Ellipse.html` or `Ellipse.pptx`, or open **Speaker Notes** in PowerPoint/LibreOffice for private understanding notes |
| Speaking time | ~14 min at the scripted pace; compress slides 4, 10, 13 to finish in ~12 min |
| Q&A buffer | 2–3 min |
| Must-memorise | `f(x,y) = ry²x² + rx²y² − rx²ry²`, `p1` initial value, both region conditions, the 8 × 6 trace |
| Board work | ellipse diagram, `f(x,y)`, region conditions, 8 × 6 quadrant trace |
| Deliverable | Spoken delivery of `Ellipse.pptx` and answers to sir's questions |


**Files in this folder**

| File | Purpose |
|---|---|
| `index.html` | Homepage with 3 options: **Download PPTX**, **Download PDF**, and **Preview HTML** |
| `Ellipse.pptx` | Main 15-slide PowerPoint deck (includes `?` hover ScreenTips + full Speaker Notes) |
| `Ellipse.pdf` | 15-page PDF backup exported from `Ellipse.pptx` |
| `Ellipse.html` | Self-contained web presentation (arrow keys, `F` fullscreen, hover/drag/click `?` or press `?`/`H` for study notes) |
| `README.md` | This presenter script, private understanding notes, viva Q&A, and cheat card |

**Timing plan**

| Slide | Topic | Time |
|---|---|---|
| 1 | Title | 0:30 |
| 2 | What is an ellipse? | 1:00 |
| 3 | Properties and symmetry | 0:50 |
| 4 | Why the mid-point method? | 1:00 |
| 5 | Two regions of a quadrant | 1:15 |
| 6 | Expression for the ellipse | 1:20 |
| 7 | Region 1: p1 | 1:15 |
| 8 | Region 2: p2 | 1:10 |
| 9 | Mid-point ellipse algorithm | 1:30 |
| 10 | Plotting with 4-way symmetry | 0:50 |
| 11 | Worked example: Region 1 | 1:20 |
| 12 | Worked example: Region 2 + full ellipse | 1:10 |
| 13 | C program | 0:50 |
| 14 | Summary | 0:40 |
| 15 | Thank You (Made with ♥ by J & Z) | 0:15 |

---

## 1. Before class — actions to perform

Do these in order. Tick each box only after it is actually done.

- [ ] **Open the deck once in PowerPoint** (not only in Google Slides or LibreOffice) and confirm all 15 slides display: titles not clipped, tables aligned, formulas readable, figures inside their green boxes.
- [ ] **Check fonts** — the deck uses Times New Roman. If the presentation PC lacks it, text will substitute; test on the classroom PC if possible.
- [ ] **Copy `Ellipse.pptx` to a USB drive** and also keep a second copy: email it to yourself or upload it to Google Drive so you can download it on the classroom PC.
- [ ] **Export a PDF backup** (`File → Export → PDF`); it opens on any machine even if PowerPoint is missing or fonts change.
- [ ] **Verify the projector aspect ratio is 16:9** (or set "Fit to window" in Slide Show settings); check nothing is cut at the edges.
- [ ] **Rehearse the 8 × 6 trace on paper at least twice** without looking at the table:
  `p1 = −332, −224, −44, 208, −108, 288, 244, 400` → points `(0,6) … (7,3)` → switch to Region 2 → `p2 = −23, 361, 297, 361` → points `(8,2), (8,1), (8,0)`.
- [ ] **Rehearse once aloud with a timer** using sections 3 and 4 of this README. Target: 12–14 minutes.
- [ ] **Practise the board work** (section 4): drawing the ellipse, writing `f(x,y)`, the two conditions, and the 8 × 6 quadrant points. Keep board writing to key formulas only; do not copy the whole slide.
- [ ] **Print this README** or keep it on your phone for a last-minute glance. Highlight the numbers `−332`, `504 ≥ 384`, `−23`, `361`, `40 pixels`.
- [ ] **Prepare the answers to the likely questions** in section 5 — at least read them once aloud.
- [ ] **Prepare a fallback**: if the projector fails, you must be able to deliver slides 2, 5, 6, 7, 8, 11 and 12 from the board.
- [ ] **Pack**: USB, printed notes, pen, whiteboard marker/chalk, pointer or scale (optional).
- [ ] **Enter the room early**, open the file, start Slide Show mode, test next/previous with the keyboard, then press `B` (black screen) or `Esc` to return while waiting.

---

## 2. Delivery rules (actions during the whole talk)

- Stand to the **side of the screen**, not in front of it; face the class, glance at the slide only to point.
- **Pause for two seconds** after each formula and after each table row group; let the class copy.
- When a formula appears, **say it in words first**, then point to it: e.g. "r y squared x squared plus r x squared y squared minus r x squared r y squared".
- Use the pointer to trace **P → M → chosen pixel** on slides 7 and 8; this is where most marks/attention are.
- On slides 11 and 12, **call out each row result** (`p1 = −332`, next pixel `(1,6)`, …) instead of reading all columns.
- If sir asks you to move faster: skip slide 4 detail, slide 10, and slide 13, and go straight to the algorithm and worked example.
- If sir asks a question mid-way: answer in one or two sentences (section 5), then say "I will show this on the next slide" if it is covered later.
- Write only **one or two lines on the board per slide**; never turn your back to the class for more than a few seconds while talking.
- At the end, **stop, step back, and invite questions**; do not trail off while packing.

---

## 3. Slide-by-slide transcript, actions & understanding notes

> **How to read this section:**
> - **Transcript (spoken):** what you say aloud to the class.
> - **Understanding (for you — NOT to say aloud):** deeper intuition, derivations, and edge cases so you genuinely grasp *why* every step works (also available inside the **`?`** hover/drag tooltip and Speaker Notes in `Ellipse.pptx` and `Ellipse.html`).

### Slide 1 — Title (0:30)

**Action before speaking:** Stand to the right of the screen, slide 1 displayed, pointer down. Look at the class, then at sir.

**Transcript (spoken):**

> Good morning HPB sir, and good morning everyone. I am **Jagdish Sah** (`PAS082BCT024`).
> Today I am presenting on **Ellipse**, using the **Mid-Point Ellipse Drawing Algorithm** from our syllabus — Unit 2, Raster Graphics and Algorithms, Topic 2.3: Rasterizing a circle and an ellipse.
> I will cover the basic idea of an ellipse, its symmetry, the expression and decision parameters, the complete algorithm in two regions, one worked example from a past question, and a short C program.

**Action after speaking:** Advance to slide 2.


> **Understanding (for you — not to say aloud):** *Title Slide — Overview & Prep*
>
> - **Quick intuition:** Prep tip: Know ENCT 201 Unit 2 Topic 2.3 and the syllabus method (Mid-point ellipse algorithm). Keep Slide 1 up while greeting HPB sir and the class. Hover ? on every slide for study notes (not to read aloud).
> - What this deck covers: theory (definition, 4-way symmetry, two regions), exact derivation of f(x,y), p1, p2, full pseudocode, the 2082 Bhadra Q2 worked trace (rx=8, ry=6), a Turbo C/graphics.h program, and a summary table.
> - Why the syllabus specifies the mid-point method: it draws ellipses with integer additions/subtractions and no sqrt/cos/sin per pixel, making it fast on raster hardware.
> - Presenter details: Jagdish Sah (PAS082BCT024), Pashchimanchal Campus (WRC), IOE, Tribhuvan University. Instructor: HPB.

---

### Slide 2 — What is an Ellipse? (1:00)

**Action:** Advance to slide 2. Point to the ellipse figure on the right as you mention `rx` and `ry`.

**Transcript:**

> First, what is an ellipse? An ellipse is the set of all points in a plane whose distances from two fixed points — called foci — add up to a constant.
> To define an ellipse we need three things: the **centre** `(xc, yc)`, the **semi-major axis** `rx`, which is the horizontal radius, and the **semi-minor axis** `ry`, which is the vertical radius.
> The standard equation with the centre at the origin is:
> **x squared by rx squared, plus y squared by ry squared, equals one.**
> If `rx` equals `ry` equal to `r`, the ellipse becomes a circle — so a circle is a special case of an ellipse.
> We see ellipses in planetary orbits, wheels seen in perspective, lens shapes, buttons and icons.

**Board (optional, while speaking):** Draw an ellipse with axes, mark centre `O`, `rx`, `ry`; write `x²/rx² + y²/ry² = 1`.

**Action:** Tap the figure, then advance to slide 3.


> **Understanding (for you — not to say aloud):** *What is an Ellipse?*
>
> - **Quick intuition:** Key idea: Sum of distances to two foci = 2a (constant). Setting rx=ry=r turns x²/rx² + y²/ry² = 1 into x² + y² = r² (circle). If centre is (xc, yc), replace x→(x−xc) and y→(y−yc) — the algorithm computes around (0,0) and shifts at plot time.
> - Foci definition: for any point P on the ellipse, d(P, F1) + d(P, F2) = constant (= 2·rx when rx > ry). A circle is the limiting case where both foci collapse onto the centre (rx = ry = r).
> - Semi-major vs semi-minor: conventionally rx ≥ ry makes rx semi-major and ry semi-minor. The Mid-Point algorithm works identically even if ry > rx (tall ellipse) — the region condition automatically adjusts where |slope| = 1.
> - Shifted centre trick: instead of plugging (x−xc, y−yc) into every formula, we always trace around (0, 0) and only add (xc, yc) inside plot4(). That keeps the math tiny and reusable.

---

### Slide 3 — Properties and Symmetry (0:50)

**Action:** Advance to slide 3. Point to the four red points in the figure as you name them.

**Transcript:**

> Now the properties and symmetry.
> An ellipse is symmetric about both axes. That means if a point `(x, y)` lies on the ellipse, then `(−x, y)`, `(x, −y)` and `(−x, −y)` also lie on it.
> So we get **four-way symmetry**: we compute only the **first quadrant**, and reflect it into the other three quadrants.
> Remember — there is **no eight-way symmetry** here. In a circle we can also swap `x` and `y` because `rx` equals `ry`; but in an ellipse `rx` is not equal to `ry`, so swapping `x` and `y` does not give the same curve.
> For example, if the algorithm finds the quadrant point `(4, 5)`, it directly plots `(4, 5)`, `(−4, 5)`, `(4, −5)` and `(−4, −5)`.
> Therefore the algorithm calculates only one quarter of the ellipse.

**Action:** Advance to slide 4.


> **Understanding (for you — not to say aloud):** *Properties and Symmetry*
>
> - **Quick intuition:** Why only 4-way, NOT 8-way? Because rx ≠ ry! Swapping (x,y)→(y,x) breaks the equation: ry²y² + rx²x² ≠ ry²x² + rx²y². Circle has rx=ry so swapping works. We still save 75% of computation by tracing only Quadrant 1.
> - Proof there is NO 8-way symmetry: substitute (y, x) into x²/rx² + y²/ry² = 1. You get y²/rx² + x²/ry² = 1, which equals the original ONLY when rx = ry (a circle).
> - Test with numbers: for rx=8, ry=6, the point (8, 0) is on the ellipse (64/64 + 0 = 1). Swap it to (0, 8): 0 + 64/36 = 1.78 ≠ 1, so (0, 8) is far outside!
> - Still huge savings: computing Quadrant 1 (x ≥ 0, y ≥ 0) and reflecting to (±x, ±y) cuts the work to 1/4 (75% saved). Axis points like (0, ry) and (rx, 0) overlap under negation so they plot 2 distinct pixels instead of 4.

---

### Slide 4 — Why the Mid-Point Method? (1:00)

**Action:** Advance to slide 4. Point to the direct-method formula first, then the key-idea box.

**Transcript:**

> Why do we need the mid-point method?
> If we draw an ellipse directly from the equation, **y equals ry times square root of one minus x squared by rx squared**. That needs a square root for every pixel and floating-point calculations — it is slow.
> The trigonometric method uses **x equals rx cos theta** and **y equals ry sin theta**. It is also slow, and with a fixed theta step the pixels cluster together or leave gaps.
> Our syllabus method is the **mid-point ellipse algorithm**. It uses only integer addition, subtraction and multiplication.
> The key idea is simple: between two candidate pixels we take the **midpoint M**, evaluate the ellipse function at M, and from the sign we decide which pixel is closer to the curve.
> It computes only one quadrant, and the remaining three quadrants come from four-way symmetry.

**Action:** Advance to slide 5.


> **Understanding (for you — not to say aloud):** *Why the Mid-Point Method?*
>
> - **Quick intuition:** Direct method needs sqrt() and floating-point per pixel — slow and leaves vertical gaps where the curve is steep. Trig method needs cos/sin and fixed Δθ clusters points at the ends while spacing them out on the flat sides. Mid-point uses integer arithmetic + uniform pixels.
> - Direct method gap bug: if you step x by 1 and compute y = ry·√(1 − x²/rx²), near the side (x ≈ rx) the curve drops steeply, so consecutive pixels jump by multiple y-rows and look broken/disconnected.
> - Trigonometric clustering: near the flatter top/bottom a small Δθ moves x a lot (wider spacing); near the tighter sides (when rx > ry) the same Δθ packs pixels on top of each other (wasted work).
> - Why Mid-point wins: it always steps the faster-changing axis by 1 pixel (guaranteed 8-connected curve with NO gaps), evaluates f(x, y) at the exact halfway point M, and updates the decision parameter incrementally using only add/subtract/multiply.

---

### Slide 5 — Two Regions of a Quadrant (1:15)

**Action:** Advance to slide 5. Point to the blue arc for Region 1 and the orange arc for Region 2 in the figure.

**Transcript:**

> Now, is one quadrant uniform? No.
> The slope of the ellipse is **dy by dx equals minus ry squared x, divided by rx squared y**.
> Near the top, the curve is **shallow**: the slope magnitude is less than one, so `x` increases by one at each step, and `y` either stays or decreases by one. This is **Region 1**, and its condition is:
> **2 ry squared x is less than 2 rx squared y.**
> As we move down towards the side, the curve becomes **steep**: the slope magnitude becomes greater than one, so now `y` decreases by one, and `x` stays or increases by one. This is **Region 2**, where:
> **2 ry squared x is greater than or equal to 2 rx squared y.**
> The two regions meet at the point where the slope equals minus one.
> We start at the top point `(0, ry)` and move towards `(rx, 0)`.

**Board:** Write the two conditions one below the other:

```
Region 1:  2 ry² x <  2 rx² y     (x steps)
Region 2:  2 ry² x >= 2 rx² y     (y steps)
```

**Action:** Advance to slide 6.


> **Understanding (for you — not to say aloud):** *Two Regions of a Quadrant*
>
> - **Quick intuition:** Differentiate f(x,y)=0 implicitly: 2ry²x + 2rx²y(dy/dx)=0 ⇒ dy/dx = −(ry²x)/(rx²y). In Q1 (x≥0,y>0), |slope|<1 ⇔ ry²x < rx²y ⇔ 2ry²x < 2rx²y (Region 1, step x). Once ≥ (Region 2, steep), step y so no vertical gaps appear!
> - Where the slope formula comes from: differentiate ry²x² + rx²y² − rx²ry² = 0 with respect to x using the chain rule → 2ry²x + 2rx²y·(dy/dx) = 0 → dy/dx = −(ry²x)/(rx²y). Notice the factor of 2 stays in the textbook condition 2ry²x < 2rx²y because those exact terms (dx = 2ry²x, dy = 2rx²y) are already computed for the p1/p2 updates!
> - Why Region 1 stops at |slope| = 1: as long as |dy/dx| < 1, y changes by less than 1 for every 1-unit step in x, so stepping x keeps pixels connected. Once |dy/dx| ≥ 1, y drops faster than x grows — so we must switch to stepping y by −1.
> - Why a circle didn't need two regions: for a circle (rx = ry), |slope| = 1 is always at x = y (45°), and 8-way symmetry mirrors that half to fill the rest. An ellipse can't swap x and y, so it must explicitly trace both Region 1 and Region 2.

---

### Slide 6 — Expression for the Ellipse (1:20)

**Action:** Advance to slide 6. Point to the top bullets, then the Region 1 box, then the Region 2 box.

**Transcript:**

> This slide shows where the decision parameters come from.
> We start with the standard equation: **x squared by rx squared, plus y squared by ry squared, equals one.**
> Multiply both sides by `rx squared ry squared`, and bring everything to one side. We get:
> **f(x, y) equals ry squared x squared, plus rx squared y squared, minus rx squared ry squared, equals zero.**
> If `f` is negative, the point is **inside** the ellipse; if `f` equals zero, it is **on** the ellipse; and if `f` is positive, it is **outside**.
> In the mid-point method we evaluate this `f` at the midpoint between two candidate pixels.
> In **Region 1**, `x` moves by one, so the midpoint is **`(x + 1, y − ½)`**. Substituting in `f` gives the decision parameter:
> **p1 equals ry squared times (x + 1) squared, plus rx squared times (y − ½) squared, minus rx squared ry squared.**
> In **Region 2**, `y` moves down by one, so the midpoint is **`(x + ½, y − 1)`**, giving:
> **p2 equals ry squared times (x + ½) squared, plus rx squared times (y − 1) squared, minus rx squared ry squared.**

**Board:** Write `f(x, y) = ry²x² + rx²y² − rx²ry²` and the two midpoint expressions while saying them.

**Action:** Advance to slide 7.


> **Understanding (for you — not to say aloud):** *Expression for the Ellipse*
>
> - **Quick intuition:** Multiplying x²/rx²+y²/ry²=1 by rx²ry² clears fractions → f(x,y)=ry²x²+rx²y²−rx²ry². Check sign at origin (0,0): f=−rx²ry² < 0 (inside!). At boundary f=0; outside f>0. Substituting midpoint M directly gives p1 and p2.
> - Sanity check on the sign of f(x, y): plug in (0, 0) → f(0, 0) = −rx²ry² < 0 (clearly inside). Plug in (rx, 0) → ry²rx² + 0 − rx²ry² = 0 (on curve). Plug in (2rx, 0) → 3rx²ry² > 0 (clearly outside). Zero memorization needed!
> - Why ½ appears in the midpoints: in Region 1 the two candidates are (x+1, y) and (x+1, y−1), whose midpoint is the average → (x+1, y−½). In Region 2 candidates are (x, y−1) and (x+1, y−1), average → (x+½, y−1).
> - Common exam trap: don't swap the ½ between p1 and p2! Remember which axis steps by 1 — that axis gets ±1, and the other (decision) axis gets ±½.

---

### Slide 7 — Region 1: Decision Parameter p1 (1:15)

**Action:** Advance to slide 7. Point to the figure and trace `P → M → E` before reading the rules.

**Transcript:**

> Now Region 1.
> `x` steps by one. The two candidates are `(x + 1, y)` — the **east** pixel `E` — and `(x + 1, y − 1)` — the **south-east** pixel `SE`.
> The initial value at `(0, ry)` is:
> **p1 equals ry squared, minus rx squared times ry, plus one-fourth rx squared.**
> The decision rules are — and note that `x` is already incremented:
> If **p1 is less than zero**, we choose **E**, pixel `(x + 1, y)`, and update
> **p1 equals p1 plus 2 ry squared x, plus ry squared.**
> If **p1 is greater than or equal to zero**, we choose **SE**, pixel `(x + 1, y − 1)`, and update
> **p1 equals p1 plus 2 ry squared x, minus 2 rx squared y, plus ry squared.**
> We continue while **2 ry squared x is less than 2 rx squared y**.
> Why do we choose E when p1 is negative? Because negative means the midpoint is **inside** the ellipse, so the curve lies above the midpoint, and the upper pixel is closer.

**Action:** Point to the green caption box in the figure, then advance to slide 8.


> **Understanding (for you — not to say aloud):** *Region 1: Decision Parameter p1*
>
> - **Quick intuition:** Derivation of initial p1 at (0,ry): f(1, ry−½) = ry²(1)+rx²(ry²−ry+¼)−rx²ry² = ry²−rx²ry+¼rx². Update uses ALREADY-UPDATED x (and y for SE): Δp1 = ry²[(x+1)²−x²] = 2ry²x+ry², minus 2rx²y if y decremented. p1<0 ⇒ M inside ⇒ pick outer E.
> - Step-by-step derivation of Δp1 (let new coords be x' = x+1, y'): p1(k+1) − p1(k) = f(x'+1, y'−½) − f(x', y−½). Since x' = x+1, the x-part is ry²[(x'+1)² − x'²] = ry²(2x' + 1) = 2ry²x' + ry².
> - For the y-part: if p1 < 0, E is chosen so y' = y and the y-terms cancel completely (Δ = 0). If p1 ≥ 0, SE is chosen so y' = y − 1, and rx²[(y'−½)² − (y'+½)²] = rx²(−2y') = −2rx²y'.
> - Watch out for the index trap! Always increment x FIRST (and decrement y FIRST in the SE branch), THEN plug the NEW x and y into 2ry²x + ry² or 2ry²x − 2rx²y + ry². Some older textbooks use old x,y and write +3ry² instead — don't mix the two conventions!
> - Intuition for sign: p1 < 0 means midpoint M is INSIDE the ellipse, so the actual curve lies ABOVE M → the upper pixel E is closer.

---

### Slide 8 — Region 2: Decision Parameter p2 (1:10)

**Action:** Advance to slide 8. Trace the figure: `P(7,3)` → midpoint → chosen `(8,2)`.

**Transcript:**

> In Region 2 the roles change.
> Now `y` steps down by one. The candidates are `(x, y − 1)` and `(x + 1, y − 1)`.
> The initial `p2` is **not** computed at the start. It is computed at the **last point of Region 1**, using the same formula:
> **p2 equals ry squared times (x + ½) squared, plus rx squared times (y − 1) squared, minus rx squared ry squared.**
> The rules are — with `y` already decremented:
> If **p2 is greater than zero**, `x` stays, and
> **p2 becomes p2 plus rx squared, minus 2 rx squared y.**
> If **p2 is less than or equal to zero**, we increase `x` by one, and
> **p2 becomes p2 plus 2 ry squared x, minus 2 rx squared y, plus rx squared.**
> We continue while **y is greater than zero**, and stop when `y` becomes zero.
> Here, `p2` less than or equal to zero means the midpoint is inside, the curve lies to the right, so we choose `(x + 1, y − 1)`.

**Action:** Advance to slide 9.


> **Understanding (for you — not to say aloud):** *Region 2: Decision Parameter p2*
>
> - **Quick intuition:** p2 CANNOT start at (0,ry) — it's computed once at the last Region 1 pixel (x,y) using f(x+½, y−1). Same physical rule: M inside (p2≤0) ⇒ curve is to the right ⇒ pick outer (x+1,y−1). Update uses ALREADY-UPDATED y (and x).
> - Why Region 2 swaps the sign rule compared to Region 1: it's actually the EXACT same geometric rule! In both regions, p ≤ 0 means the midpoint is INSIDE, so we pick the OUTER candidate. In Region 1 outer = E (y stays); in Region 2 outer = SE (x+1, y−1).
> - Step-by-step derivation of Δp2 (let new coords be y' = y−1): the y-part is rx²[(y'−1)² − y'²] = rx²(−2y' + 1) = rx² − 2rx²y'. If p2 > 0 (x stays), Δp2 = rx² − 2rx²y'. If p2 ≤ 0 (x' = x+1), the extra x-part is ry²[(x'+½)² − (x'−½)²] = 2ry²x', so Δp2 = 2ry²x' − 2rx²y' + rx².
> - Boundary tie-breaking: at p2 = 0 the midpoint lies exactly on the curve; both candidates are equidistant, and this standard form groups p2 = 0 with the (x+1, y−1) branch.
> - Stopping rule: Region 2 ends as soon as y reaches 0 (the horizontal axis point (rx, 0)).

---

### Slide 9 — Mid-Point Ellipse Algorithm (1:30)

**Action:** Advance to slide 9. Follow the pseudocode with your finger or pointer line by line; point to the `plot4` box when it is called.

**Transcript:**

> Here is the complete algorithm.
> The inputs are `rx`, `ry`, and the centre `(xc, yc)`.
> We start with `x = 0`, `y = ry`, and plot four symmetric points using `plot4`.
> Then we compute `p1` using the initial formula.
> In the first `while` loop, while `2 ry squared x` is less than `2 rx squared y`: we increment `x`, test `p1`; if `p1` is less than zero we add `2 ry squared x` plus `ry squared`; otherwise we decrement `y` and add `2 ry squared x`, minus `2 rx squared y`, plus `ry squared`. Then we call `plot4` again.
> When the loop ends, we compute `p2` at the current point — the switch point.
> In the second `while` loop, while `y` is greater than zero: we decrement `y`, test `p2`; if `p2` is greater than zero we add `rx squared` minus `2 rx squared y`; otherwise we increment `x` and add `2 ry squared x`, minus `2 rx squared y`, plus `rx squared`. Then we call `plot4`.
> `plot4` is just four `setPixel` calls: `(xc + x, yc + y)`, `(xc − x, yc + y)`, `(xc + x, yc − y)`, and `(xc − x, yc − y)`.
> As a note: if `rx` equals `ry` equal to `r`, the two regions reduce to the mid-point circle algorithm.

**Action:** Advance to slide 10.


> **Understanding (for you — not to say aloud):** *Mid-Point Ellipse Algorithm*
>
> - **Quick intuition:** Flow: plot4(0,ry) → compute p1 → while(2ry²x < 2rx²y){x++; test p1; update; plot4} → compute p2 at switch point → while(y>0){y--; test p2; update; plot4}. Notice plot4 happens AFTER updating x,y in both loops.
> - Read the update order carefully: inside Region 1, x ← x+1 happens at the TOP of the loop, then p1 is tested, then (if else) y ← y−1, then p1 is updated using the NEW x and y, and finally plot4 plots the new pixel.
> - Inside Region 2, y ← y−1 happens at the TOP of the loop, then p2 is tested, then (if else) x ← x+1, then p2 is updated using the NEW x and y, and finally plot4 plots the new pixel.
> - Performance tip (extra credit): in a real implementation you can maintain dx = 2ry²x and dy = 2rx²y as running variables, adding 2ry² when x increments and subtracting 2rx² when y decrements — replacing every multiplication inside both loops with one addition/subtraction!

---

### Slide 10 — Plotting with 4-Way Symmetry (0:50)

**Action:** Advance to slide 10. Point to each of the four blue dots as you name the pixel.

**Transcript:**

> This slide shows how symmetry works on the screen.
> Screen coordinates start at the top-left, and `y` increases downward.
> For centre `(10, 10)` and quadrant point `(4, 5)`, `plot4` gives four pixels:
> `(14, 15)`, `(6, 15)`, `(14, 5)` and `(6, 5)`.
> Only the signs change, so one computed point produces four pixels.
> Points on the axes produce only two distinct pixels — for example, `(0, 6)` gives `(10, 16)` and `(10, 4)`.

**Action:** Advance to slide 11.


> **Understanding (for you — not to say aloud):** *Plotting with 4-Way Symmetry*
>
> - **Quick intuition:** Screen y grows DOWNWARD, but symmetry still works because plot4 plots both +y and −y! For (xc,yc)=(10,10) and (4,5): (14,15), (6,15), (14,5), (6,5). Axis points like (0,6) collapse to only 2 distinct pixels: (10,16) & (10,4).
> - Why screen y-down doesn't break anything: math coordinates have +y up, screen coordinates have +y down. Because we mirror symmetrically across both +y and −y relative to yc, the entire ellipse flips onto itself and looks identical!
> - Pixel count rule of thumb: if an ellipse has K points in Quadrant 1 including (0, ry) and (rx, 0), those 2 axis points plot 2 unique pixels each (not 4), and the remaining K−2 interior points plot 4 unique pixels each → total = 4(K−2) + 4 = 4K − 4 pixels.
> - Check with rx=8, ry=6: K = 11 → 4(11) − 4 = 40 pixels!

---

### Slide 11 — Worked Example: rx = 8, ry = 6 (Region 1) (1:20)

**Action:** Advance to slide 11. Point to each row of the table as you call it out. Write `p1 = −332` and `504 ≥ 384` on the board if space allows.

**Transcript:**

> Let us do the worked example from the past question: **rx = 8, ry = 6**, centre at the origin.
> `rx squared` is 64 and `ry squared` is 36.
> The initial value is `p1 = 36 − 64 times 6 + one-fourth of 64`, that is `36 − 384 + 16 = −332`.
> Region 1 continues while `72x` is less than `128y`.
> From the table:
> at `(0, 6)`, `p1 = −332`, so E gives `(1, 6)`;
> at `(1, 6)`, `p1 = −224`, E gives `(2, 6)`;
> at `(2, 6)`, `p1 = −44`, E gives `(3, 6)`;
> at `(3, 6)`, `p1 = 208`, so SE gives `(4, 5)`;
> at `(4, 5)`, `p1 = −108`, E gives `(5, 5)`;
> at `(5, 5)`, `p1 = 288`, SE gives `(6, 4)`;
> at `(6, 4)`, `p1 = 244`, SE gives `(7, 3)`;
> at `(7, 3)`, `p1 = 400`.
> Now check the condition: `72 times 7 = 504`, and `128 times 3 = 384`. Since `504` is greater than or equal to `384`, Region 1 ends here, and we switch to Region 2 at `(7, 3)`.

**Action:** Advance to slide 12.


> **Understanding (for you — not to say aloud):** *Worked Example: rx = 8, ry = 6 (Region 1)*
>
> - **Quick intuition:** How to verify fast in exam: rx²=64, ry²=36, 2ry²=72, 2rx²=128. Start p1=36−384+16=−332. For row k→k+1, plug the NEXT pixel's (x,y): e.g. k=0→1 next=(1,6), −332+72(1)+36=−224; k=3→4 next=(4,5), 208+72(4)−128(5)+36=−108.
> - Quick mental verification of every row (2ry²=72, ry²=36, 2rx²=128):
>   - Start (0,6): p1 = 36 − 64×6 + 64/4 = 36 − 384 + 16 = −332 (<0 ⇒ E → (1,6)).
>   - To (1,6): p1 = −332 + 72(1) + 36 = −224 (<0 ⇒ E → (2,6)).
>   - To (2,6): p1 = −224 + 72(2) + 36 = −44 (<0 ⇒ E → (3,6)).
>   - To (3,6): p1 = −44 + 72(3) + 36 = 208 (≥0 ⇒ SE → (4,5)).
>   - To (4,5): p1 = 208 + 72(4) − 128(5) + 36 = −108 (<0 ⇒ E → (5,5)).
>   - To (5,5): p1 = −108 + 72(5) + 36 = 288 (≥0 ⇒ SE → (6,4)).
>   - To (6,4): p1 = 288 + 72(6) − 128(4) + 36 = 244 (≥0 ⇒ SE → (7,3)).
>   - To (7,3): p1 = 244 + 72(7) − 128(3) + 36 = 400. Check: 72×7=504 ≥ 128×3=384 → STOP Region 1!

---

### Slide 12 — Worked Example: Region 2 and Full Ellipse (1:10)

**Action:** Advance to slide 12. Point to the three table rows, then the first-quadrant list, then the figure.

**Transcript:**

> Now Region 2. We start at `(7, 3)`.
> `p2 = 36 times 7.5 squared, plus 64 times 2 squared, minus 2304`.
> That is `2025 + 256 − 2304 = −23`.
> Since `p2` is less than or equal to zero, `x` becomes 8 and `y` becomes 2, so we plot `(8, 2)`, and the new `p2` is `−23 + 2 times 36 times 8 − 2 times 64 times 2 + 64`, which is **361**.
> At `(8, 2)`, `p2 = 361` is greater than zero, so `x` stays 8, `y` becomes 1: pixel `(8, 1)`, and `p2 = 297`.
> At `(8, 1)`, `p2 = 297` is greater than zero, `x` stays 8, `y` becomes 0: pixel `(8, 0)`, and `p2 = 361`.
> At `y = 0` we stop.
> So the first quadrant has **eleven points**: `(0,6), (1,6), (2,6), (3,6), (4,5), (5,5), (6,4), (7,3), (8,2), (8,1), (8,0)`.
> Reflect them four ways and we get the complete ellipse. The two axis points give 2 pixels each, and the other nine give 4 each, so the total is **2 + 2 + 9 times 4 = 40 pixels**.

**Action:** Point to the green quadrant pixels in the figure and then advance to slide 13.


> **Understanding (for you — not to say aloud):** *Worked Example: Region 2 and Full Ellipse*
>
> - **Quick intuition:** p2 check: at switch (7,3), rx²ry²=64×36=2304. p2=36(7.5)²+64(2)²−2304=2025+256−2304=−23 (≤0 ⇒ x=8,y=2). Next: −23+72(8)−128(2)+64=361; then 361+64−128(1)=297; then 297+64−0=361. Total = 2+2+9×4 = 40 pixels.
> - Remember how to compute (7.5)² fast in an exam without a calculator: 7.5 = 15/2 → 225/4 = 56.25. Multiply by 36: (36/4)×225 = 9×225 = 2025!
> - Row-by-row Region 2 check (rx²=64, 2ry²=72, 2rx²=128):
>   - Initial at (7,3): p2 = 2025 + 256 − 2304 = −23 (≤0 ⇒ x←8, y←2 → (8,2)).
>   - Update for (8,2): p2 = −23 + 72(8) − 128(2) + 64 = −23 + 576 − 256 + 64 = 361 (>0 ⇒ x stays, y←1 → (8,1)).
>   - Update for (8,1): p2 = 361 + 64 − 128(1) = 297 (>0 ⇒ x stays, y←0 → (8,0)).
>   - Update for (8,0): p2 = 297 + 64 − 128(0) = 361. Now y = 0 → STOP.
> - Why 40 pixels (not 44): (0,6) and (8,0) lie on the axes so they only yield 2 pixels each; the 9 interior points yield 4 each → 2+2+36 = 40.

---

### Slide 13 — Program: Mid-Point Ellipse Algorithm in C (0:50)

**Action:** Advance to slide 13. Point to `plot4` in the left box, then the two `while` loops, then the right box.

**Transcript:**

> This is the C program using `graphics.h`.
> `plot4` draws the four symmetric pixels using `putpixel`.
> In `main`, we take `rx = 80`, `ry = 60`, and centre `(320, 240)` for a `640 × 480` screen. `rx2` and `ry2` are stored as `long`.
> Region 1 uses `p1 = ry2 − rx2 * ry + rx2 / 4`; here `rx2 / 4` is the integer form of one-fourth `rx squared`. The first `while` loop follows the Region 1 rules.
> Then `p2` is calculated, and the second `while` loop follows the Region 2 rules.
> Finally `getch` waits for a key and `closegraph` closes the graphics window.

**Action:** Advance to slide 14.


> **Understanding (for you — not to say aloud):** *Program: Mid-Point Ellipse Algorithm (C)*
>
> - **Quick intuition:** Code quirks: `long` prevents 16-bit int overflow in Turbo C (rx²ry²=23M > 32767!). `rx2/4` is exact for even rx (80). In p2, `(x+0.5)` promotes to double then truncates to long (exact for even ry=60 since 0.25×3600=900).
> - Why `long` is essential: in classic 16-bit Turbo C, `int` maxes out at 32,767. With rx=80 and ry=60, rx²·ry² = 6400 × 3600 = 23,040,000, which massively overflows 16-bit int and ruins every sign check!
> - Integer vs floating-point nuance: `rx2 / 4` gives the exact value of ¼rx² when rx is even. For odd rx, it drops 0.25 (still harmless for most radii because integer p1 values compare cleanly against 0, or you can write `(rx2 + 2) / 4` to round).
> - In Region 2, `ry2 * (x + 0.5) * (x + 0.5)` evaluates in `double` then truncates to `long` — exact when ry is even (since `0.25 * ry2` is a whole number). For general odd ry, storing `p2` as `double` or rounding prevents a tiny bias.
> - Modern Linux/GCC note: `<graphics.h>` and `<conio.h>` are Borland/Turbo C headers (BGI). On Linux you can replace `putpixel` with SDL2/OpenGL or print `(x, y)` coordinates to verify the exact trace.

---

### Slide 14 — Summary: Key Formulas (0:40)

**Action:** Advance to slide 14. Move the pointer down the table row by row; do not read every symbol.

**Transcript:**

> To summarise quickly:
> an ellipse follows `x squared by rx squared, plus y squared by ry squared, equals one`;
> the implicit function is `ry squared x squared, plus rx squared y squared, minus rx squared ry squared`;
> symmetry is four-way, `(±x, ±y)`.
> Region 1 condition is `2 ry squared x` less than `2 rx squared y`, with initial `p1 = ry squared − rx squared ry + one-fourth rx squared`.
> Region 2 condition is `2 ry squared x` greater than or equal to `2 rx squared y`, and `p2` is computed at the switch point.
> The example `8 × 6` gives 11 points in the first quadrant and 40 pixels in total.

**Closing (on slide 14, after the summary):**

> That completes my presentation. Thank you sir, thank you everyone. I am ready for questions.

**Action:** Pause briefly on the summary table, then advance to Slide 15 (Thank You) for your closing line.

> **Understanding (for you — not to say aloud):** *Summary: Key Formulas*
>
> - **Quick intuition:** Last-minute exam memory trick: memorize ONLY f(x,y) = ry²x²+rx²y²−rx²ry² and dy/dx = −(ry²x)/(rx²y). Both region conditions, p1, p2, and all 4 update rules derive from them in under 60 seconds!
> - Everything in this entire table comes from just TWO equations:
> - 1) Implicit ellipse: f(x, y) = ry²x² + rx²y² − rx²ry²  (plug in midpoints (x+1, y−½) for p1 and (x+½, y−1) for p2, then take differences).
> - 2) Slope: dy/dx = −(ry²x)/(rx²y)  (set |slope| < 1 for Region 1 and ≥ 1 for Region 2).
> - Exam checklist: always double-check that you switched regions at the right pixel, used the NEW x/y in update formulas, and noted that axis points produce 2 pixels while interior points produce 4.

---

### Slide 15 — Thank You (0:15)

**Action:** Advance to Slide 15 (displays **Thank You**, *Questions & Discussion are Welcome*, campus footer, and the **Made with ♥ by J & Z** badge). Step back, hands relaxed, look at sir and the class.

**Transcript (spoken):**

> That concludes my presentation on the Mid-Point Ellipse Drawing Algorithm. Thank you HPB sir, and thank you everyone. I am ready for your questions.

**Action after speaking:** Answer questions using Section 5 (press Left Arrow once to jump back to Slide 14 Summary if needed). Do not close the laptop or pack up until sir says the presentation is over.

> **Understanding (for you — not to say aloud):** *Thank You — Closing & Viva Tip*
>
> - **Quick intuition:** Pause, step back, invite questions cleanly. Top 3 viva questions: (1) Why 4-way not 8-way? (rx≠ry), (2) Why switch at 2ry²x ≥ 2rx²y? (|slope|≥1 prevents gaps), (3) Why p2 computed after Region 1? (needs switch point). Made with ♥ by J & Z.
> - Top viva questions to be ready for: why no 8-way symmetry (rx ≠ ry), why p1 < 0 picks E (midpoint inside → curve above), why p2 ≤ 0 picks (x+1, y−1) (midpoint inside → curve to right), why 40 pixels instead of 44 (2 axis points give 2 each), and why long is used in C (avoids 16-bit overflow).
> - Close calmly: invite questions, keep the Summary slide (#14) just one Left-Arrow away if sir asks to point at a formula during Q&A.
> - Deck credits: Jagdish Sah (PAS082BCT024) · WRC, IOE · Instructor: HPB · Made with ♥ by J & Z.


---

## 4. Board work plan

Write only what helps the class follow; the figures are already on screen.

| When | What to write on the board |
|---|---|
| Slide 2 | Simple ellipse with axes; label `O`, `rx`, `ry`; write `x²/rx² + y²/ry² = 1` |
| Slide 5 | `Region 1: 2ry²x < 2rx²y (x steps)` and `Region 2: 2ry²x ≥ 2rx²y (y steps)` |
| Slide 6 | `f(x, y) = ry²x² + rx²y² − rx²ry²`; Region 1 midpoint `(x+1, y−½)` → `p1`; Region 2 midpoint `(x+½, y−1)` → `p2` |
| Slide 7 | `p1 = ry² − rx²·ry + ¼rx²`; update rules in short form |
| Slide 8 | `p2` initial at switch point; update rules in short form |
| Slide 11 | `p1 = −332`; at `(7,3)`: `504 ≥ 384 → Region 2` |
| Slide 12 | First-quadrant points `(0,6) … (8,0)`; `40 pixels` |

**Order to draw the ellipse diagram:** axes first → ellipse → centre `O` → `rx` arrow → `ry` arrow → labels. This takes about 15 seconds; do it while saying the definition on slide 2.

---

## 5. Likely questions from sir / examiner — and answers

**Q1. Why is there no 8-way symmetry in an ellipse?**
Because `rx ≠ ry`. A circle is symmetric under swapping `x` and `y`; an ellipse is not, since `ry²x² + rx²y²` changes when `x` and `y` are interchanged. So only the 4 reflections `(±x, ±y)` hold.

**Q2. Why do we choose E when `p1 < 0`?**
`p1` is `f` evaluated at the midpoint `(x+1, y−½)`. Negative means the midpoint is **inside** the ellipse, so the boundary lies above it; the upper candidate `(x+1, y)` (E) is closer to the curve.

**Q3. Why do we choose `(x+1, y−1)` when `p2 ≤ 0`?**
In Region 2 the midpoint between `(x, y−1)` and `(x+1, y−1)` is `(x+½, y−1)`. Negative or zero means it is inside, so the curve lies to the right; the right candidate `(x+1, y−1)` is closer.

**Q4. Where does the region condition `2ry²x < 2rx²y` come from?**
The slope is `dy/dx = −(ry²x)/(rx²y)`. Region 1 is the shallow part where `|slope| < 1`, i.e. `ry²x < rx²y`, written in the textbook form as `2ry²x < 2rx²y`. Region 2 is `|slope| ≥ 1`, i.e. `2ry²x ≥ 2rx²y`.

**Q5. Why is there a `¼rx²` in the initial value of `p1`?**
It comes from expanding the midpoint term `rx²(y − ½)²`. At `x = 0, y = ry`, the `ry²y²` term cancels with `−rx²ry²`, leaving `ry² − rx²·ry + ¼rx²`. For even `rx`, `rx²/4` is an integer and the whole algorithm stays in integers.

**Q6. Why is `p2` computed only after Region 1 ends?**
Because Region 2 begins at the last point `(x, y)` reached by Region 1, and the `p2` formula needs that point. It is not an initial value at `(0, ry)`.

**Q7. What happens at the point where the two regions meet?**
The slope is `−1`. The loop condition `2ry²x < 2rx²y` fails, so Region 1 stops; `p2` is computed at that same point and Region 2 takes over. In the `8 × 6` example this point is `(7, 3)`.

**Q8. Why does the 8 × 6 example give 40 pixels?**
There are 11 points in the first quadrant. `(0, 6)` and `(8, 0)` lie on axes, so each gives only 2 distinct pixels; the other 9 points give 4 each: `2 + 2 + 9 × 4 = 40`.

**Q9. Why not use the direct or trigonometric formula?**
The direct formula needs a square root and floating point at every step; the trigonometric method is slow and fixed angle steps cluster or leave gaps. The mid-point algorithm uses only integer add/subtract and multiplication.

**Q10. How is the mid-point circle algorithm related to this?**
A circle is the special case `rx = ry = r`. The ellipse algorithm then reduces to the circle case (and the 8-way symmetry of the circle follows from 4-way symmetry plus swapping `x` and `y`).

**Q11. Does screen coordinates (y downward) change the algorithm?**
No. The formula is evaluated in mathematical coordinates; `plot4` plots all four sign combinations `(xc ± x, yc ± y)`, so the ellipse appears symmetric on screen regardless of y-axis direction.

**Q12. Why is `rx2/4` used in the C code instead of `0.25 * rx2`?**
To keep the calculation in integers. `rx` is even in the example (`80`), so `rx2/4` is exact.

**Q13. How many points does the algorithm compute for a circle of radius `r` using the ellipse form?**
One quadrant, then symmetry gives the full circle; in the ellipse formulation the quadrant is split at slope `−1` (at 45°) into two regions, and with `rx = ry` the two regions are mirror halves.

---

## 6. During-class action checklist

- [ ] Enter early, connect laptop, start slide show, test navigation.
- [ ] Keep this script/cheat card beside the laptop; glance only when needed.
- [ ] Speak the title and outline clearly (slide 1); do not rush.
- [ ] Point to `rx`, `ry` on slide 2; say the standard equation in words.
- [ ] State clearly: **4-way symmetry, not 8-way** (slide 3).
- [ ] Say why integer arithmetic matters (slide 4).
- [ ] Point to the blue and orange arcs and name both region conditions (slide 5).
- [ ] Write `f(x, y)` and the two midpoints on the board (slide 6).
- [ ] Trace `P → M → E/SE` and say the reason for each sign (slides 7–8).
- [ ] Walk through the pseudocode loops once (slide 9).
- [ ] Call out the four pixels for `(4, 5)` (slide 10).
- [ ] Call out each `p1` value and the switch check `504 ≥ 384` (slide 11).
- [ ] Call out `p2 = −23`, `(8,2)`, `(8,1)`, `(8,0)`, and `40 pixels` (slide 12).
- [ ] Mention `plot4`, integer form `rx2/4`, and the two loops (slide 13).
- [ ] Advance to slide 15 (Thank You — *Made with ♥ by J & Z*) and close with "I am ready for your questions."
- [ ] During Q&A: listen fully, repeat the question if needed, answer in two or three sentences using section 5.

### If something goes wrong

| Problem | Action |
|---|---|
| Projector does not show the laptop | Switch to the PDF copy on USB/phone; use board section 4. |
| Fonts change or formulas look broken | Use the PDF backup; formulas are written on the board anyway. |
| Sir asks to shorten | Deliver slides 1, 2, 5, 6, 7, 8, 9, 11, 12, 14 only (~11 min). |
| A calculation is challenged | Re-derive on the board from `f(x,y)`; the trace rows are verified. |
| You forget a formula | Go back to the implicit expression `f(x, y)` and substitute the midpoint; both `p1` and `p2` follow from it. |
| You lose your place | Say "Let me show the switch point again", go to slide 11/12. |

---

## 7. After-class actions to perform

- [ ] **Write down sir's remarks** immediately after class (what he appreciated, what he corrected, any extra question).
- [ ] **Correct the deck** if sir pointed out any error or suggested a change; re-export and keep the new version.
- [ ] **Answer the assignment questions given by sir** in your notebook in full sentences. Check each against slides 6–12 and the Summary table.
- [ ] **Redraw the 8 × 6 trace by hand once** without looking; verify the `p1 = 400` row and `p2 = 361` at `(8,0)`.
- [ ] **Practise the two derivations** (`p1` and `p2`) on blank paper from `f(x,y)` — this is the most likely exam question.
- [ ] **Run the C program** if a lab machine or Turbo C/Code::Blocks with `graphics.h` is available; note the output is an ellipse on a 640 × 480 window.
- [ ] **Submit the assignment** on or before the date sir announces.
- [ ] **Record the presentation in the journal** (`Journal.md`): date, topic, questions asked, feedback, and follow-up fixes.

---

## 8. One-page cheat card

**Expressions**

```
Standard:        x²/rx² + y²/ry² = 1
Implicit:        f(x, y) = ry²x² + rx²y² − rx²ry²
Sign:            f < 0 inside,  f = 0 on,  f > 0 outside

Symmetry:        (x, y) → (±x, ±y)      (4-way, not 8-way)

Region 1 (x steps, 2ry²x < 2rx²y):
  M  = (x + 1, y − ½)
  p1 = ry²(x + 1)² + rx²(y − ½)² − rx²ry²
  initial: p1 = ry² − rx²·ry + ¼rx²
  p1 < 0 : choose E  (x+1, y)     ; p1 += 2ry²x + ry²
  p1 ≥ 0 : choose SE (x+1, y−1)   ; p1 += 2ry²x − 2rx²y + ry²

Region 2 (y steps, 2ry²x ≥ 2rx²y):
  M  = (x + ½, y − 1)
  p2 = ry²(x + ½)² + rx²(y − 1)² − rx²ry²   (computed at switch point)
  p2 > 0 : x stays                ; p2 += rx² − 2rx²y
  p2 ≤ 0 : x ← x+1                ; p2 += 2ry²x − 2rx²y + rx²
  stop when y = 0

plot4: (xc+x, yc+y), (xc−x, yc+y), (xc+x, yc−y), (xc−x, yc−y)
```

**Worked example — `rx = 8, ry = 6` (rx² = 64, ry² = 36)**

```
p1: −332 −224 −44 208 −108 288 244 400
Region 1 pixels: (0,6) (1,6) (2,6) (3,6) (4,5) (5,5) (6,4) (7,3)
Switch at (7,3): 72·7 = 504 ≥ 128·3 = 384
p2 = 36(7.5)² + 64(2)² − 2304 = 2025 + 256 − 2304 = −23
Region 2 pixels: (8,2) [p2=361]  (8,1) [p2=297]  (8,0) [p2=361]
First quadrant: (0,6) (1,6) (2,6) (3,6) (4,5) (5,5) (6,4) (7,3) (8,2) (8,1) (8,0)
Total pixels: 2 + 2 + 9×4 = 40
```

**Spoken one-liners**

- "A circle is an ellipse with `rx = ry`; an ellipse has only 4-way symmetry."
- "Region 1 is shallow — `x` steps; Region 2 is steep — `y` steps."
- "Negative `p` means the midpoint is inside, so the curve lies outside the midpoint."
- "Compute one quadrant; mirror the rest."

---

*Prepared alongside `Ellipse.pptx`. Keep this file with the deck; tick the checkboxes as you complete each action.*
