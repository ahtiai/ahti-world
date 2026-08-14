# Ahti's World Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Publish a minimal Ahti product index at `https://ahti.world`.

**Architecture:** A zero-dependency static site serves one semantic HTML document, one stylesheet, and two local product marks. Node's built-in test runner validates the copy, destinations, motion contract, font roles, accessibility fallbacks, and local assets before GitHub/Vercel delivery.

**Tech Stack:** HTML5, CSS, Node.js 22 built-in test runner, Git, GitHub, Vercel.

**Spec:** `docs/superpowers/specs/2026-08-14-ahtis-world-design.md`

## Global Constraints

- Static HTML, CSS, and JavaScript. No framework. No runtime dependencies.
- Body font: Figtree.
- Wordmark font: Kalam 700.
- Header copy: `HUMAN FIRST. ALWAYS.`
- Product copy and destinations must match the spec exactly.
- Twelve echoes use the approved `mirror-sweep` animation.
- Hover or focus pauses motion; reduced motion is static.
- No horizontal scrolling.
- Branch: `main`.
- Repository: `ahtiai/ahti-world`.
- Vercel team/project: `Ahti` / `ahti-world`.
- Production domain: `ahti.world`.

---

### Task 1: Static document contract

**Files:**
- Create: `package.json`
- Create: `tests/site.test.mjs`
- Create: `index.html`

**Interfaces:**
- Consumes: approved product names, URLs, copy, and metadata from the spec.
- Produces: semantic selectors `.ahti-world`, `.ahti-world__echo`, `.product`, `.product--soon`, and the stylesheet link `./styles.css`.

- [ ] **Step 1: Write the failing document tests**

Create `package.json`:

```json
{
  "name": "ahti-world",
  "private": true,
  "scripts": {
    "test": "node --test",
    "check": "npm test"
  }
}
```

Create `tests/site.test.mjs` with `node:test`, `node:assert/strict`, and `readFile` from `node:fs/promises`. Read `index.html` and `styles.css` from `process.cwd()`. Assert:

```js
assert.match(html, /<title>Ahti's World<\/title>/);
assert.match(html, /HUMAN FIRST\. ALWAYS\./);
assert.match(html, /href="https:\/\/www\.ahti\.at"/);
assert.match(html, /href="https:\/\/www\.lfgo\.at"/);
assert.match(html, /class="product product--soon"/);
assert.equal((html.match(/class="ahti-world__echo"/g) ?? []).length, 12);
assert.doesNotMatch(html, /product--soon[^>]*href=/);
```

- [ ] **Step 2: Run the test to verify it fails**

Run: `npm test`

Expected: FAIL because `index.html` and `styles.css` do not exist.

- [ ] **Step 3: Write the semantic HTML**

Create `index.html` with:

- metadata from the spec;
- Google Fonts preconnects and Figtree/Kalam stylesheet;
- `.site-header` containing only `HUMAN FIRST. ALWAYS.` and the `AH` mark;
- `.ahti-world` with the accessible hidden `<h1>`, 12 echoes copied from the approved example, fixed wordmark, rotating inline globe SVG, and texture layer;
- two full-row anchors for Ahti and LFGOAT;
- one non-interactive `.product.product--soon` for Vibinglit.es;
- local image paths `./assets/ahti.png` and `./assets/lfgoat.png`;
- `<link rel="stylesheet" href="./styles.css">`.

- [ ] **Step 4: Run the test and isolate the remaining expected failure**

Run: `npm test`

Expected: document assertions pass; stylesheet read still fails because Task 2 has not created `styles.css`.

- [ ] **Step 5: Commit the document contract**

```bash
git add package.json tests/site.test.mjs index.html
git commit -m "Build Ahti's World structure"
```

### Task 2: Visual system and mirror sweep

**Files:**
- Create: `styles.css`
- Modify: `tests/site.test.mjs`

**Interfaces:**
- Consumes: class names produced by Task 1.
- Produces: `@keyframes mirror-sweep`, `@keyframes globe-turn`, Figtree body styling, Kalam wordmark styling, responsive rules, focus styling, pause behavior, and reduced-motion behavior.

- [ ] **Step 1: Add failing style assertions**

Append assertions for:

```js
assert.match(css, /font-family:\s*['"]?Figtree/);
assert.match(css, /font-family:\s*['"]Kalam['"]/);
assert.match(css, /@keyframes mirror-sweep/);
assert.match(css, /animation-play-state:\s*paused/);
assert.match(css, /prefers-reduced-motion:\s*reduce/);
assert.match(css, /overflow-x:\s*clip/);
```

- [ ] **Step 2: Run the tests to verify they fail**

Run: `npm test`

Expected: FAIL because `styles.css` is absent.

- [ ] **Step 3: Implement the approved styling**

Create `styles.css` from the approved example, preserving its 12-layer `mirror-sweep` transforms exactly:

```css
@keyframes mirror-sweep {
  0%, 100% { transform: translate(-50%, -50%) translate(calc(0px - var(--depth)), calc(0px - var(--depth))) scale(var(--scale)); }
  25% { transform: translate(-50%, -50%) translate(var(--depth), calc(0px - var(--depth))) scale(var(--scale)); }
  50% { transform: translate(-50%, -50%) translate(var(--depth), var(--depth)) scale(var(--scale)); }
  75% { transform: translate(-50%, -50%) translate(calc(0px - var(--depth)), var(--depth)) scale(var(--scale)); }
}
```

Keep the main wordmark fixed. Apply Figtree to `body`, navigation, product names, domains, and status copy. Apply Kalam 700 only to wordmark and echoes. Reuse the spec tokens. Add visible `:focus-visible`, hover lift only for linked rows, mobile rules below 520px, pause on hero hover/focus, and static reduced-motion output.

- [ ] **Step 4: Run the tests to verify they pass**

Run: `npm test`

Expected: PASS with zero failures.

- [ ] **Step 5: Commit the visual system**

```bash
git add styles.css tests/site.test.mjs
git commit -m "Add Ahti's World mirror sweep"
```

### Task 3: Local service marks and repository documentation

**Files:**
- Create: `assets/ahti.png`
- Create: `assets/lfgoat.png`
- Create: `README.md`
- Modify: `tests/site.test.mjs`

**Interfaces:**
- Consumes: the local image paths in `index.html`.
- Produces: self-contained production assets and a minimal local verification command.

- [ ] **Step 1: Add failing local-asset assertions**

Use `access` from `node:fs/promises`:

```js
await access('assets/ahti.png');
await access('assets/lfgoat.png');
assert.doesNotMatch(html, /<img[^>]+src="https?:/);
```

- [ ] **Step 2: Run the tests to verify they fail**

Run: `npm test`

Expected: FAIL because both local images are absent.

- [ ] **Step 3: Download the authoritative marks**

```bash
mkdir -p assets
curl -L --fail https://www.ahti.at/ahti-color.png -o assets/ahti.png
curl -L --fail https://www.lfgo.at/lfgoat-goat.png -o assets/lfgoat.png
file assets/ahti.png assets/lfgoat.png
```

Expected: both files report PNG image data.

- [ ] **Step 4: Add minimal README**

Create `README.md`:

```markdown
# Ahti's World

Human first. Always.

## Check

`npm test`
```

- [ ] **Step 5: Run tests and validate the asset payloads**

Run: `npm test && file assets/ahti.png assets/lfgoat.png && git diff --check`

Expected: PASS; both files are PNG; no whitespace errors.

- [ ] **Step 6: Commit the assets**

```bash
git add assets README.md tests/site.test.mjs
git commit -m "Add local product marks"
```

### Task 4: Browser verification

**Files:**
- Modify only if verification finds a requirement defect.

**Interfaces:**
- Consumes: the complete static site.
- Produces: desktop/mobile visual evidence and accessibility/runtime evidence.

- [ ] **Step 1: Start one local static server**

Run: `python3 -m http.server 4173 --bind 127.0.0.1`

Expected: the site is available at `http://127.0.0.1:4173/`.

- [ ] **Step 2: Verify desktop behavior**

At 1440×900, confirm:

- wordmark remains centered;
- echoes orbit around it;
- globe rotates;
- product rows fit without clipping;
- linked rows navigate to the exact destinations;
- Vibinglit.es is not interactive;
- console contains no errors.

- [ ] **Step 3: Verify mobile behavior**

At 390×844, confirm no horizontal scroll, readable product names, visible marks, and a centered wordmark.

- [ ] **Step 4: Verify accessibility motion states**

Confirm keyboard focus pauses the hero, linked rows show focus, and emulated `prefers-reduced-motion: reduce` produces a static hero.

- [ ] **Step 5: Run the full source checks**

Run: `npm test && git diff --check && git status -sb`

Expected: tests pass, no whitespace errors, and only intended changes remain.

### Task 5: GitHub, Vercel, and production domain

**Files:**
- Vercel may create `.vercel/project.json`; keep `.vercel` untracked.

**Interfaces:**
- Consumes: verified `main` branch.
- Produces: GitHub repository, linked Vercel project, production deployment, and `ahti.world` domain binding.

- [ ] **Step 1: Ignore local Vercel state**

Create `.gitignore` containing:

```gitignore
.vercel
```

Run: `git add .gitignore && git commit -m "Ignore local Vercel state"`

- [ ] **Step 2: Create and push the GitHub repository**

Verify authentication without printing credentials, then run:

```bash
gh repo create ahtiai/ahti-world --public --source . --remote origin --push
```

Expected: `origin/main` equals local `main`.

- [ ] **Step 3: Link the GitHub repository to Vercel**

Create or reuse project `ahti-world` in Vercel team `Ahti`, linked to `ahtiai/ahti-world`, with framework preset `Other` and repository root as output.

- [ ] **Step 4: Deploy main to production**

Push the final `main` commit. Verify Vercel reports a successful production deployment and returns HTTP 200.

- [ ] **Step 5: Bind the production domain**

Use Vercel's domain command/API to add `ahti.world` to `ahti-world`. Apply only the DNS record Vercel explicitly reports if the domain is not already delegated.

- [ ] **Step 6: Verify production**

Run fresh checks:

```bash
git fetch origin main
test "$(git rev-parse HEAD)" = "$(git rev-parse origin/main)"
curl -I https://ahti.world
```

Expected: local and remote `main` match; `https://ahti.world` returns HTTP 200; browser verification shows the approved page with no console errors.
