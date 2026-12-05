# DESIGN.md: Hermes Agent (Nous Research)

## Source
- URL: https://hermes-agent.nousresearch.com/#install
- Capture date: 2026-11-07
- Evidence: Firecrawl `branding` + `images` + `markdown` scrape (saved as `.firecrawl/hermes-agent-branding.json`), full-page screenshot (1920 × 7833), page metadata. No raw HTML was pulled, so class names, CSS variables and exact paddings are **inferred from the screenshot** and labelled as such.
- Extraction confidence: low-to-medium (Firecrawl reports overall 0.45; colors 0.61; buttons 0.29). Trust the screenshot over the button/radius tokens.

## Reference Screenshot
![Full-page screenshot of Hermes Agent](./.firecrawl/hermes-agent-screenshot.png)

Use this screenshot as the visual source of truth for layout, hierarchy, density, and feel. Tokens below describe the same page in machine-readable form. (Screenshot is 1920 px wide; multiply displayed coordinates by about 3.04 if you view it scaled.)

## Design Summary
A **single-hue, ultramarine-blue** page. Everything is either electric blue (`#0000F2`) or a very light gray (`#F2F2F2`), and every photographic image is **dithered/halftoned into a one-color blue duotone** (classical statues, engravings, a hand holding an orb). Type is a **tall, tightly set, light-weight condensed grotesque** for headings, with tiny uppercase labels and small body copy that give it a field-guide / scientific-plate feel. Edges are square (3 px radii), rules are hairlines, and the layout is a calm, centered ~1080 px column with generous vertical air. The mood is: occult-classical meets terminal, quiet but intense.

What to recreate: the monochrome discipline, the condensed display type against very small utility text, duotone halftone imagery, hairline structure, and the blue-to-light-gray section flip.

## Design Tokens

### Colors
Observed (from branding output unless noted):

| Role | Value | Notes |
|---|---|---|
| Brand / primary / accent / link | `#0000F2` | Also the `theme-color` meta. Hero background, buttons, headings on light, illustration ink. |
| Text on light | `#000091` | Deep navy, used for body and headings on `#F2F2F2`. |
| Secondary / muted text | `#616191` | Desaturated violet-gray for captions, table cells (inferred use). |
| Light surface | `#F2F2F2` | Features, FAQ, pricing sections. Also text color on blue. |
| Secondary button bg | `#FAFAFA` / `#F2F2F2` | White-ish button on blue. |

Inferred (read from the screenshot, approximate):
- **Page gutter / outer frame:** a slightly darker blue than the hero, about `#0000C8` to `#0000D8`, visible left and right of the central column and as a thin frame around the whole page.
- **Highlighted pricing column:** very light lavender, about `#E4E4FB`.
- **Card/code-box fill on blue:** `rgba(0, 0, 0, 0.18)` to `rgba(255, 255, 255, 0.08)` over `#0000F2`.
- **Hairlines on light:** `#0000F2` at about 60-100 % opacity, 1 px.
- **Imagery ink:** all artwork is a duotone of `#0000F2` shadows to near-white (`#E8E8FF`) highlights, with mid-blues dithered in between.
- **Black:** the video placeholder block is pure `#000000`.

### Typography
- **Headings:** `Rules Gothic Condensed` (fallbacks: `Rules Variable`, sans-serif). Very condensed, light weight (looks ~300-400), tight leading (about 0.9-1.0), slightly negative tracking. Mixed case, never uppercase for display.
- **Body / UI:** `Aeonik Fono Pro` (declared as a TRIAL build; fallback `Rules Condensed`, sans-serif). Geometric grotesque, very small and light.
- **Code:** a monospace (inferred, not reported) for the install command.
- **Scale (reported):** h1 `108px`, h2 `80px`, body `11px`.
- **Scale (inferred from screenshot):**
  - h1 "The Agent That Grows With You": ~108 px, 3 lines, white on blue.
  - Section headings ("Hermes Desktop App", "Features", "FAQs", "Nous Portal"): ~64-80 px.
  - Card / feature titles: ~32-40 px condensed.
  - FAQ questions: ~26-30 px condensed, blue.
  - Body copy: 11-14 px.
  - Micro labels ("#1 CONNECT", "INSTALL VIA TERMINAL", nav links, button text): ~9-11 px, **uppercase, letter-spaced**.
- **Rule of thumb:** the contrast between enormous condensed headings and 10 px uppercase labels *is* the typographic voice. Avoid mid-sized text.
- Fallback recommendation if the commercial faces are unavailable: Google Fonts **Antonio** or **Oswald** (weight 300) for headings, **Inter** or **Geist** for body, **JetBrains Mono** / **Geist Mono** for code.

### Spacing And Layout
- **Base unit:** 8 px (reported).
- **Container:** one centered column about **1080 px** wide (x≈414 to 1493 on a 1920 canvas), constant across every section.
- **Grid:** 3 equal columns, ~334 px each with ~36 px gutters (desktop cards and feature items). Square-ish cells (aspect ≈ 1 : 1 to 1 : 0.96).
- **Section rhythm (inferred):** very generous vertical padding, roughly 160-200 px above and below each section; ~88 px between the two feature rows.
- **Hero art:** ~578 × 680 px block on the right, top-aligned with the headline.
- **Wide banner (Portal):** 1080 × ~360 px.
- **Radius:** reported `0px` global, with `3px` on buttons. Treat the system as square-cornered.
- **Borders:** 1 px hairlines only; no shadows. Depth comes from flat color flips and image density, not elevation.
- **Section flip:** hero + desktop-app block sit on blue; from "Features" down the page flips to a `#F2F2F2` panel the same width as the column plus gutters; below the footer the page returns to blue.

## Components

**Header (hero):** thin, centered. A stacked two-line condensed wordmark "HERMES / AGENT" with a tiny row of social icons beneath it sits dead center; text links split left (NOUS, HERMES) and right (COMMUNITY, PORTAL), then a small white-outline pill-ish button "INSTALL HERMES". All nav text is tiny uppercase.

**Buttons:**
- Primary on blue: white (`#F2F2F2`) fill, blue text, uppercase micro label, small icon left, 3 px radius. Example: "INSTALL VIA TERMINAL".
- Secondary on blue: transparent with a 1 px light outline, light text. Example: "DEPLOY TO THE CLOUD".
- Primary on light: solid `#0000F2`, `#F2F2F2` text. Example: "CREATE ACCOUNT" / "START PLUS".
- Tertiary: underlined text link ("SIGN IN", "VIEW DOCS", "Download .exe instead").

**Install block:** three tabs (`macOS` / `Linux` / `Windows`) over a dark-blue translucent panel holding a monospace command, `curl -fsSL …/install.sh | bash`, with a copy icon at the right end. Hairline outline, square corners.

**Video / demo placeholder:** a full-column pure-black 16:9 rectangle (renders black until video loads).

**Platform cards (Mac OS / Windows / Linux):** three square tiles with a dithered blue duotone art backdrop. Inside: tiny uppercase OS requirement label at top ("macOS 12+"), condensed 36-40 px OS name centered, and a white button with platform icon below. No border, no radius.

**Feature item:** `#N  VERB` micro label (e.g. "#1 CONNECT"), condensed blue title, 2-4 lines of small body text, then a square duotone halftone image. Image top edge aligns across a row.

**FAQ accordion:** full-width rows separated by 1 px blue hairlines; question in condensed blue type left, a small `+` right; "VIEW DOCS" text link top-right of the heading row.

**Pricing table (Nous Portal):** four tier chips (`FREE` `PLUS` `SUPER` `ULTRA`) as small outlined micro-labels above the heading; tiny-type table with first column of feature names, hairline row separators, check marks, and the **popular tier column shaded lavender** with a solid blue "POPULAR" badge and a solid primary button; other tiers get an outlined or text button.

**Footer:** oversized ghost "HERMES" wordmark (outline / ~5 % opacity, ~280 px tall) behind a thin row: left `THE INTERNET'S OWN AI © 2026 NOUS RESEARCH, INC.`, center three small framed icons, right `TERMS | PRIVACY` over `MIT LICENSE · 2026`. All micro-uppercase.

## Page Patterns
Section order: **Hero** (headline + CTAs + install command + big illustration) → **Video** → **Desktop App** (3 platform cards) → *(blue → light flip)* **Features** (3 × 2 grid) → **FAQs** → **Portal / Pricing** (banner + table) → **Footer** with ghost wordmark. Sections are one idea each, separated by empty space, not by dividers (except hairlines inside lists and tables). The column never changes width; only the background color does. Expect responsive behavior of 3 columns → 1 column on narrow screens (inferred, not observed).

Imagery: all editorial images are classical art or engravings (statues, armor, helmeted figures, a hand with orb, a staircase scene) with **heavy halftone/dither and a single blue ink**. Squares are tightly cropped; some feature tiles bleed text ("HERMES") off the edge.

Motion: not observable from a static capture. Inferred: accordion expand, hover inversion on buttons, possible scroll-reveal of the footer (the blurred blue "ghost" content below the footer suggests a sticky/parallax footer reveal).

## Content Style
- Headlines are short, warm, and declarative: "The Agent That Grows With You", "Lives Everywhere", "Persistent Memory", "Tasks Multiplied".
- Each feature is tagged with a **numbered verb**: `#1 Connect`, `#2 Remember`, `#3 Schedule`, `#4 Delegate`, `#5 Search`, `#6 Experiment`.
- Body copy is one or two dense, specific sentences with concrete nouns (platform names, backends), no marketing adjectives.
- CTAs are uppercase verbs plus object: "INSTALL VIA TERMINAL", "DEPLOY TO THE CLOUD", "DOWNLOAD DESKTOP APP", "START PLUS".
- FAQ answers are plain, honest, and slightly long (pricing, data persistence, what happens when stopped).

## Agent Build Instructions
1. **Palette:** define CSS variables `--blue: #0000F2`, `--navy: #000091`, `--muted: #616191`, `--paper: #F2F2F2`, `--gutter: #0000D0` (inferred). Use only these plus black for the video block. No gradients, no shadows.
2. **Type:** load a light condensed display face for headings (use Antonio or Oswald 300 if Rules Gothic is unavailable), a neutral grotesque for body, and a mono for code. Headings: mixed case, line-height ~0.92, tracking ~-0.01em. Micro labels: 9-11 px, uppercase, `letter-spacing: 0.08em`.
3. **Layout:** one `max-width: 1080px` centered column; 3-column grid with ~36 px gaps; 160-200 px vertical section padding; hero as a two-column split (type left, tall illustration right).
4. **Shape:** `border-radius: 3px` on buttons, 0 elsewhere; 1 px hairlines in blue; no elevation.
5. **Imagery:** generate or source **your own** artwork and run it through a duotone + halftone/dither treatment (CSS `mix-blend-mode: multiply` over a blue fill with a pre-dithered grayscale source works well). Do not reuse Nous/Hermes artwork, logos, wordmark, or copy.
6. **Section flip:** hero and app-download block on `--blue`; features, FAQ and pricing on `--paper`; footer ends on `--blue` with a giant low-opacity outline wordmark.
7. **Interactions:** accordions with a `+` to `-` swap, buttons that invert (blue to paper) on hover, tabs for OS-specific install commands with a working copy button.
8. **Accessibility:** the source's 9-11 px body is below comfortable reading size; keep the micro-label style for labels only and use at least 14 px for paragraphs.

## Rights And Use
This file records the *visual language* of a public page for inspiration. The Hermes name, wordmark, illustrations, and copy belong to Nous Research. Do not copy their logos, images, trademarks, or text into another product.

## Notes For This Repo (AGKBuilds)
The current landing page uses a dark, lime-on-black, ASCII-art look. This reference is the opposite palette (blue and paper, duotone halftone art). Carry over **structure, not color**: the single hue discipline, the very condensed display headings (already in use via Barlow Condensed), tiny uppercase utility labels, hairline rules, and the dithered-image treatment, re-expressed in lime duotone rather than blue.

## Rerun Inputs
workflow: firecrawl-website-design-clone
source_url: https://hermes-agent.nousresearch.com/#install
target_stack: React 19 + Vite + Tailwind CSS 4 (shadcn/ui present)
output: DESIGN.md
