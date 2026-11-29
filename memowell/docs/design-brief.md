# Memowell® website: Brand, UX and Creative Design Brief

Internal working record. Not public copy.
Version 1 · 2026-10-12 · Source authority: `brief/BRIEF.md` (agency-approved build brief, identical in both uploads) and the assets in `brief/assets/`.

## Executive summary

- **Focused problem.** People who notice small memory changes, in themselves or in someone close, and caregivers acting for them, cannot find clear and reliable information about memory, Alzheimer's and Memowell in one place. Some readers are elderly or have memory problems. The site informs them calmly and prepares them for **a conversation with a doctor or pharmacist** (DOC-01 Part 1, Part 2.1). It does not sell and it gives no medical advice.
- **Offer.** Memowell®, a dietary supplement (90 vegetarian capsules) with K-Vie™ boswellic acids, made by Kondor Pharma in Canada under NPN 80107357.
- **Primary action.** Take the one-page summary to a doctor or pharmacist. The summary PDF does not exist yet, so every summary button has an honest pending state. There are no dead links.
- **Secondary paths.** Professionals go to `/science/professionals` (scientific-question and feedback forms). Distributors go to `/about/partners` (partnership form). All forms are built but inactive.
- **Fixed.** The English copy is verbatim, plus the site map, the claim matrix, the official assets and the technical requirements. EN, FR and AR are built from day one. FR and AR stay pending. AR is built but not published.
- **Creative opportunity.** The approved closing line, *"the conversation goes better with the facts in hand"*, becomes the site's narrative premise. As the visitor reads, the homepage visibly gathers a doctor-ready note.
- **Non-goals.** No shop, price, testimonials, newsletter, analytics, audience gateway, competitor comparison, FDA mark, generated people or generated packaging.

## Source register

| ID | Source | Coverage |
|---|---|---|
| DOC-01 | `brief/BRIEF.md` Parts 1–9 | Read in full (text) |
| AST-01 | `assets/official/memowell-bottle-front.png` | Viewed. Front label: blue organic blobs, cyan diagonal stripes, "Memory Health", "90 vegetarian capsules", ™ on wordmark |
| AST-02 | `assets/official/memowell-capsule-in-hand.jpeg` | Viewed. Cream/tan capsule between finger and thumb, white background |
| AST-03 | `assets/official/memowell-bottle-in-hand-photo.jpeg` | Viewed. Casual office photo, shows scale |
| AST-04 | `assets/web-ready/*` logos | Viewed. Memowell wordmark (blue→navy "memo", cyan "well", leaf, ™); Kondor Pharma (blue + green leaf) |
| AST-05 | `existing-brand-communications/*` | Viewed. Context only. The Instagram headline is the source of the H1. The social creative copy and people are **not** usable |

## Key findings → implications

| ID | Finding (DOC-01 locator) | Implication |
|---|---|---|
| FIND-01 | Readability for older people and caregivers is a priority; some readers have memory problems (P1, P7) | Body text 20px desktop / 19px mobile, line-height 1.6, measure ≈ 36rem, tap targets ≥ 48px (buttons 56px), click-only disclosures (no hover menus), predictable sticky header, motion never carries meaning |
| FIND-02 | Primary action is a doctor/pharmacist conversation, prepared with a one-page summary (P2.1) | Signature scene = the summary note assembling; header action points to the summary section |
| FIND-03 | Visuals count as claims: no cure, no before/after, no "fog lifting", no mechanism beyond the copy (P5) | No brain imagery, no clarity/fog transitions, no memory-restoration metaphors. The transformation is about *gathering information*, not changing a person |
| FIND-04 | Every number keeps population, duration, comparison and source (P4 notes) | The "3.11" figure is only shown inside a block that carries all four |
| FIND-05 | Copy is verbatim; new words must be flagged (How to use) | UI microcopy and pending-state strings live in CMS settings and are listed in the handoff |
| FIND-06 | Bottle: front view only, no 3D, no new angles; capsule is cream/tan (P6) | Bottle is a 2D official cutout. The capsule appears only as the real photo or as a flat cream glyph |
| FIND-07 | No brand guidelines; label uses organic blobs and diagonal stripes (P6) | The label's blob and stripe vocabulary becomes a quiet graphic motif. Royal/navy are for ink and actions; cyan is decorative only (it fails text contrast) |
| FIND-08 | CMS with Draft → Approved; three languages; blog is the main search entry (P7) | Astro static site + Decap CMS (editorial workflow, i18n). Content gating: production renders only `approved` entries |
| FIND-09 | Forms inactive until addresses are supplied; never fake success (P7) | `<fieldset disabled>` plus the visible honest state "This form will open soon." The endpoint, once configured in the CMS, activates the form |

## Define

- **Problem statement.** A worried adult or caregiver arrives from search, social, Amazon or a QR code, often unsure whether this concerns them. They need a calm, plain explanation of what Memowell is, who it was studied in, what the research found, and how it is taken and when not to take it. Every number is sourced. They leave ready to talk to their doctor or pharmacist.
- **Experience principles.**
  1. Calm, never alarming: quiet surfaces and no urgency devices.
  2. Facts with their context: numbers, populations and sources stay together.
  3. One path for patients and caregivers; depth on demand for professionals.
  4. Readable first: motion and colour are never the only carriers of meaning.
  5. Honest gaps: pending items show truthful states, never fake content.
- **Observable build criteria.** Copy matches the deck verbatim (scripted check). No banned word in the rendered HTML (scripted). Footer disclaimer on every page. Professional band at the end of content pages. No FDA mark. Summary and catalogue buttons never 404. Rendering verified at 1440, 1024 and 390 widths, RTL preview, and reduced motion.

## Creative interpretation

**Narrative premise: "facts in hand".** The approved closing line is turned into a visible relationship. A plain paper note titled *Taking this to your doctor* (the approved heading from `/memowell`) leaves the bottle in the hero. It travels beside the reading column and ticks off what the visitor has just read. It arrives, complete, beside the summary action in the closing section. The visitor watches information being gathered for a conversation, which is exactly the site's job. Nothing about a person's memory changes on screen.

**Visual treatment: calm editorial guide with a label-derived graphic motif.**
- The page reads like a well-edited health guide rather than a supplement advert, which sets it apart from the brand's social creatives and from competitor-style product pages.
- The warm paper background (#FBF9F4) and a cream note (echoing the real capsule) balance the brand's cool royal blue and navy.
- The label's organic blobs and cyan stripes appear as a stage under the bottle, in section dividers and in the professional band. They are drawn as new SVG shapes inspired by the label, not copied from it.

**Alternatives considered.**
- (A) **Label blob as aperture.** The bottle's blue blob expands into full-bleed chapter backgrounds. Rejected: it is a decorative expansion with no meaning tied to the visitor's task, and it is close to the frame-opening default the skill warns against.
- (B) **Capsule journey.** A capsule travels from resin to capsule to the meals. Rejected: any depiction of the capsule reaching the body risks implying absorption or mechanism (needs scientific-officer approval).
- (C) **"Facts in hand" note.** Selected: it is traceable to Part 2.1 and the approved closing copy, it involves no claims, and it supports memory-impaired readers as a recap device.

**Hero structure.** A type-led split:
- a large serif question with the eyebrow, lead and two actions on the reading side
- the official bottle standing in an open field on a soft royal blob with cyan stripes on the other side
- the blank note tucked behind the bottle

There is no photograph, frame mask or pinned hero.

**Typography.**
- **Source Serif 4 (variable, opsz)**, OFL, for display and section headings. It gives calm editorial authority and clear numerals for 3.11 and 1.65.
- **Atkinson Hyperlegible Next (variable)**, OFL, for body text and UI. It was designed for low-vision legibility and fits FIND-01 directly, with distinct `I l 1` and `O 0` forms.
- **Noto Naskh Arabic (variable)**, OFL, for Arabic. Naskh is the most familiar Arabic reading style for older readers.
- Rejected: Inter (it reads as a product UI and loses warmth) and an all-sans system matching the logo (it would look like the ad creatives).
- Files come from `@fontsource-variable/*` npm packages and are self-hosted.

**Palette roles.** All text pairs were checked to AA or better (see the verification notes).

| Token | Value | Role |
|---|---|---|
| paper | #FBF9F4 | Page background |
| ink | #101A47 | Text (≈16:1 on paper) |
| ink-soft | #3B4470 | Secondary text (≈9:1) |
| royal | #2A3DAB | Links, buttons (≈8.4:1 on paper; white on royal ≈8.9:1) |
| night | #0E1C55 | Professional band, footer |
| cyan | #00B4C0 / stripe #5EBAC8 | Decorative only |
| cream | #F2E6D3 / note #FFFBF3 | Note card, summary surfaces |
| line | #D8DBE6 | Rules |

**Motion engine decision.**
- Native scroll, with no Lenis. A smooth-scroll layer changes scroll physics for older visitors and assistive-technology users, and the scene does not need it.
- No GSAP. Holds come from CSS `position: sticky`, and the note's pose is a pure function of the anchor geometry, evaluated in one rAF-throttled scroll and resize handler (a single pose writer).

## Signature scene contract: "facts in hand" (homepage)

| Field | Decision |
|---|---|
| Reason | P2.1 primary action. Closing copy: "the conversation goes better with the facts in hand" |
| Subject | One decorative note card (aria-hidden). The real content and actions stay in semantic HTML |
| Anchors | `hero` (behind the bottle, rotated −7°, 70% scale) → `column` (sticky slot, right column of the "facts" chapter, sections 2–6) → `held` (the column's on-screen position, while sections 7–8 pass; scale 0.86, rotation 3°) → `final` (closing section, beside the summary action, scale 1) |
| Before | A blank ruled note peeks from behind the bottle |
| Transformation | As the facts chapter rises, the note slides out from behind the bottle and settles upright in the reading column. Rows tick as their sections reach reading position: §3 "What is in it", §5 "What the research found", §6 "How to take it". Over §7–8 the note stays with the reader, tilted like something carried. In §9 it glides into its place and the last row ("Five questions worth asking") ticks |
| Resolved | A complete note beside the "Download a one-page summary (PDF)" and "Contact us" actions |
| Reverse, skip and anchors | The pose is computed from the live anchor rects each frame, so it is correct on reload mid-page, on direct anchors and in reverse |
| Mobile (<1100px) | No overlay. The hero note is static behind the bottle. The closing note is static and its rows tick in when it enters view |
| Reduced motion | No travel and no tick animation. Static complete note in the column slot and in the closing section |
| No-JS | Same as reduced motion |

Row labels are fragments of approved copy: the `/memowell` §6 sentence and the section headings. They are flagged in the handoff.

## Open gaps (build around, never invent)

See `memowell/README.md` → "Placeholders and pending items". The README carries the single consolidated list required by DOC-01 Part 8.4.

## Decisions log

| ID | Decision | Source | Status |
|---|---|---|---|
| DEC-01 | Build the full site directly (concept recorded here, not a separate approval round) | User request "build the site with these briefs" (overrides P8.1 sequencing) | Selected |
| DEC-02 | Astro 5 static + Decap CMS editorial workflow, i18n multiple_folders | P7 | Selected |
| DEC-03 | Production build = EN only, approved content. Preview build = all locales and drafts, with local pending states and noindex; global banner removed at the client's request on 2026-10-20 | P7 (FR/AR pending, AR unpublished); client revision | Selected |
| DEC-04 | The header action is labelled "Taking this to your doctor" and links to `/memowell#summary` (approved heading; avoids a dead PDF link) | P3, P7 downloads | Flagged |
| DEC-05 | No chart of study results (only between-group differences are supplied; a chart would need scientific-officer approval) | P4 science note | Selected |
| DEC-06 | Privacy policy translated from the Persian draft into EN, FR and AR as drafts awaiting approval | P4 §6 | Draft |

---

## Version 2: visual redesign (2026-10-12)

**User feedback (supersedes the v1 visual direction):**

> The visual is not trendy or new; it's too simple and old-fashioned. Build a modern, trendy, attractive visual.

This matches the owner's standing preference in the skill's taste profile: cinematic, modern, scroll-triggered motion with a "wow" effect, and creative freedom beyond a cautious reading of the brief.

**Unchanged:**

- the copy (verbatim)
- the site map and navigation
- the claim rules
- the official assets
- accessibility for older readers
- the CMS, the three languages and the pending states

**Replaced:**

- the visual treatment
- the type system
- the motion system
- the homepage scenes

### Direction: "Clinical-cosmic product stage"

| Field | Decision |
|---|---|
| Treatment | *(v2, superseded 2026-11-08 by Version 3 below)* Deep midnight/cobalt immersive bands alternate with bright ice-white reading sections. The label's royal-cyan colours become luminous aurora gradients. Glass chips and cards, oversized display type with one italic serif accent word, bento grids, large 28–40px radii and subtle grain |
| Hero | The product sits in an open field on a midnight aurora. A giant headline uses an italic accent on "names". The official bottle has a glow halo and orbit rings, with floating glass fact chips taken from the label |
| Type | IBM Plex Sans Variable for every Latin role (headings 600, body 450, UI 600–700, with italics); IBM Plex Sans Arabic (AR). All OFL, self-hosted. Replaced Bricolage Grotesque / Plus Jakarta Sans on 2026-10-26; see "Typeface change" below |
| Colour | *(v2, superseded)* midnight #060C33 / #0C1650; royal #2B3FD9; electric #4C63FF; cyan #19D3E2; ice #F4F6FF; cream #F2DFC2. **v3:** see Version 3 |
| Motion engine | GSAP 3.15 (ScrollTrigger, SplitText) + Lenis 1.3.26, on one GSAP ticker clock. `gsap.matchMedia` for desktop, mobile and reduced motion. HTML renders the final state; JS only animates from it. Three.js r186 renders the formulation scene (v3; the hero since v4) from the same ticker |

### Signature scenes

**1. Resin → K-Vie™ → capsule** (home §3, pinned on desktop)

This answers the client's own question: how does Memowell differ from ordinary frankincense?

Version 3 (client feedback: the 2D version felt "basic, like PowerPoint") renders it in real-time 3D:

| Beat | Before → transformation → resolved |
|---|---|
| 01 Resin | A lumpy amber resin tear, lit like a product shot (warm key, brand-blue rim, studio reflections); the camera dollies in |
| 02 Micronized | The tear disintegrates from the base up with glowing edges. Each grain is born exactly where the surface opens, then the dust spins into a flat vortex seen from above |
| 03 Microcrystalline | The dust snaps into a 3D lattice with faceted crystals and faint unit-cell lines; the camera orbits to show depth |
| 04 K-Vie™ | The lattice condenses into a capsule-shaped cloud; the cream body and cap slide in from depth and close around it, with a rim-light pulse |
| 05 Vegetarian, gluten-free | The closed capsule (colour and 2.9:1 proportion taken from the official capsule photo) turns under a sweeping light |

- One scroll value drives everything, so reverse scroll, fast skips and anchor entry land on the same frame.
- Labels use exact copy fragments, shown one at a time as film-style captions with a progress rail.
- Particles fade behind the reading column (canvas mask), so the copy stays clean.
- No body, no bloodstream and no mechanism is shown beyond the copy's own words.

**2. One capsule with each of the three main meals** (home §6)

- A capsule drops in and splits into three, each landing on one of three plates.
- This is a literal staging of the approved sentence.

**3. Who it was studied in** (home §4)

- A pinned horizontal track of four large cards.
- On mobile it becomes a vertical stack.

**4. Evidence** (home §5)

- On midnight, the approved sentence lights up word by word as you scroll.
- "3.11 points higher on MMSE" resolves in cyan inside its full sentence, so the population, duration, placebo comparison and source all stay present.
- Unlit words stay readable (≥ 4.5:1).

**Supporting motion:**

- Hero load choreography: masked line reveal and the bottle rising.
- The hero scroll-out has depth, and the aurora reacts to the pointer.
- A scroll-linked fact marquee (not auto-moving).
- Batched reveals on inner pages.

### Claim-rule check for visuals

- No dark-to-light "clarity" transition is tied to memory.
- No brain imagery, no before/after, no fog.
- The particle sequence depicts only the processing words in the copy: resin, micronized, microcrystalline, standardised, capsule.

### Responsive and accessibility

- **Below 900px:** no pins, except the formulation stage (v4: the hero scene), which pins full-screen after its copy so the 3D sequence has room; other scenes play as scrubbed sequences inside normal flow; the horizontal track becomes a vertical stack. Fewer particles on phones.
- **Formulation fallbacks:** reduced motion renders one still 3D frame of the closed capsule and lists all five labels; without WebGL (or on context loss) the SVG capsule poster stays.
- **Reduced motion and no JS:** final composed states only, with no Lenis.
- **Auto-moving content:** none runs beyond the load entrance (WCAG 2.2.2). The 3D scene's ambient motion advances only while the visitor scrolls and settles within about 1.5 s.

### Also replaced

The v1 "facts in hand" travelling note is retired. The summary returns as a glass "Taking this to your doctor" card in the closing section and on `/memowell`.

## Version 4: the hero tells the formulation (2026-10-13)

**Request (client):** use the 3D formulation motion in the hero, with text that changes on scroll together with the motion, telling the production story from frankincense resin to capsule.

**Decision.** The hero and the former home §3 become one pinned scene. Chapter 0 is the approved hero; chapters 1–5 are the formulation, one per stage of the existing 3D scene. The separate §3 section is removed so the story is told once.

| Chapter | Text (verbatim) | Scene stage (scene progress) |
|---|---|---|
| 0 | Approved hero: eyebrow, "Searching for names a little more often lately?", lead, two buttons | Resin tear, studio-lit (0–0.05) |
| 1 Resin of Boswellia trees — frankincense | §3 ¶1 (two sentences) | The tear turns in the light (0.05–0.13) |
| 2 Micronized | §3 ¶2 (two sentences, K-Vie™ — pending approval) | Disintegrates into micronized dust, vortex (0.13–0.42) |
| 3 Microcrystalline | — | Crystal lattice (0.42–0.62) |
| 4 K-Vie™ · standardised to 40% boswellic acids | — (pending approval) | Lattice condenses into a capsule-shaped cloud (0.62–0.74) |
| 5 Vegetarian and gluten-free | "One bottle holds 90 vegetarian capsules." (`/memowell` §1) + "More about the formulation" | Halves close; the capsule turns (0.74–1) |

- **Sync rule:** one scrubbed value picks the chapter and the scene progress. Each chapter plays its stage in its first 70% and holds the resolved frame for reading, so text and motion change at the same moment, in both directions.
- **Layout:** desktop pins the whole hero (≈4.6 screens); the reading column holds the intro, then the §3 heading, a five-part rail and one chapter at a time as a title card; the scene plays to the right (left in RTL) and fades behind the text. The intro scales with viewport height so it fits one screen on laptops. Phones read the intro in flow, then pin the scene (≈4 screens) with the chapter text over a scrim at the bottom.
- **Fallbacks:** reduced motion and no JS show the resolved composition (intro beside the still closed capsule, five chapters listed); without WebGL the SVG capsule poster stays. Keyboard focus into a hidden chapter scrolls to it.
- **Must not imply:** no body, bloodstream, brain or mechanism; no dark→light "clarity" tied to memory; the capsule is not shown "working"; nothing links the scene to an outcome. The story depicts only the processing words in the copy.
- **Retired:** the v2 hero bottle, orbit rings, glow and fact chips (the bottle remains in the closing panel; the chips' fragments remain in the marquee).

## Version 5: page order restored, hero film pending (2026-10-13)

- **Reverted from v4:** the approved hero question followed directly by a transformation that ends on a capsule reads as problem → product → solution (Kondor rule 7, montage causality). Order is now hero question → "why" (inflammation research, "not a settled answer") → the formulation story in 3D, with the v4 chapter system unchanged.
- **Hero:** the approved question on the aurora, scaled to fit one screen on laptops. A silent hero film (Memowell cognitive-moment grammar, no product, no on-screen text) is in concept approval; nothing generated yet.

## Scoped research-section redesign (2026-10-19)

- **Request / baseline:** redesign the homepage `#why` section shown in the user's screenshot; baseline `78401a0`. The current hero film, formulation scene, centred header, navigation and all other sections are protected.
- **Source authority:** DOC-01 HOME §2 and `content/pages/en/home.yml`. The heading, both paragraphs, CTA and DOI remain verbatim. The existing caregiver/calendar photograph and its illustrative-image note remain intact. No new claim or public label is introduced.
- **Visitor question → answer → next step:** why is inflammation being discussed here? Read the sourced research context together with its explicit uncertainty, then follow the existing memory-health link.
- **Creative interpretation:** an open editorial spread replaces the raised white text card. A portrait photograph occupies five shares of an eleven-share composition; the reading column occupies six, separated by a fluid 40–96px gutter. The approved heading's qualifying clause becomes a readable lead-in, while the research subject carries the display scale. Cyan underlines and a logical-side rule reuse the label-derived vocabulary.
- **Foundation:** retain Bricolage / Plus Jakarta / IBM Plex Arabic, ice canvas, navy text, existing max-width and page gutters. Body copy uses the existing 19–20px role and 1.62 line height. The research qualification gets its own restrained note, followed by the action and readable DOI behind a thin divider. The photograph has one enlarged logical corner; no additional shadows or card surface.
- **Responsive contract:** below 64rem, the columns would leave the long heading and prose too narrow. Switch to heading → image → explanation → qualification → action/source in DOM order. The portrait becomes 5:4 on tablets and square below 40rem, keeping both people and their calendar interaction visible. Long DOI text may wrap. Missing-photo content uses one reading column.
- **Motion:** reuse the existing one-time reveal on whole blocks. No new scroll driver, pin or scientific mechanism illustration. The semantic heading remains whole, and complete static HTML is the reduced-motion / no-JavaScript counterpart.
- **Verification:** preview build and the existing copy/link check passed (232 sentences/labels; 3,576 internal links). Actual desktop, 1,023px / 1,024px breakpoint, 390px and 320px compositions were inspected. The tablet reading column was centred after observing excess space on one side. No section overflow at 320px; both people and the calendar remain visible. Arabic preview mirrors the columns, corner and note rule, keeping its existing English fallback. Enter on the reading link opens `/ar/memory-health`. Existing reduced-motion logic is unchanged; its media preference was not emulated interactively. The pre-existing mobile header wraps at 320px and is outside this section-only change.
- **Release:** use the existing `claude/happy-volta-7wdu1t` push workflow to `memowell-preview-site.vercel.app`; live readiness and section appearance must be verified before delivery.

## Scoped lower-homepage redesign (2026-10-19)

- **Request / baseline:** redesign the "Who it was studied in" section, then continue through the remaining homepage sections. Baseline `6131b40`. The client explicitly freezes "Boswellic acids, in a formulation built for absorption". Header, hero, the completed research introduction and shared footer are also outside this change.
- **Source authority:** approved homepage content in `content/pages/en/home.yml` and the brief. All headings, group descriptions, study sentences, sources, actions and pending-file states remain. No new public claims, labels, photographs or product artwork.
- **Journey:** population relevance → sourced study result → daily routine → professional information / local availability → a conversation with a doctor or pharmacist. Preserve the existing destinations and honest unavailable-PDF state.
- **Selected direction:** an open numbered index replaces the audience carousel. A repeated card grid was rejected because it would flatten the distinction between audience context, evidence, practical directions and the closing action. Existing typography, ice/navy/cyan palette, page gutters and label-derived stripe vocabulary bind the varied compositions together.
- **Audience:** a short sticky introduction occupies one share beside a two-share ruled list. Each group has a visible index and its full title and explanation. Below 80rem, title and explanation stack within each row; below 64rem the whole section becomes one centred reading column. The horizontal scroll pin is retired; existing one-time reveals are used instead.
- **Evidence:** one navy study spread pairs the complete context sentence and DOI with the complete result sentence. The existing word-focus animation applies to the result only. A ruled foot carries the other-study sentence and both real actions. Population, duration, placebo comparison and prescribed-care context remain visible together with the result, without a new numerical chart.
- **Directions:** heading and two complete paragraphs establish the instruction above a full-width three-plate stage. The existing capsule-to-three-meals timeline is unchanged. At the tablet breakpoint use a single grid column; on phones reserve seven rem above the plate stage so the moving capsule clears the action above it.
- **Professionals / availability:** an outlined lavender panel gives professional readers a distinct route. Availability returns to an open text-and-photo spread. The existing pharmacy image keeps its full source aspect ratio so the people and product on the counter remain visible.
- **Closing:** navy copy/action panel with a restrained stripe field, an upright document illustration and the official bottle in separate visual columns. The existing PDF action stays disabled with its availability message and preview approval note. Below 40rem the duplicate, aria-hidden document is omitted; substantive text, real actions, status and bottle remain. Narrow-phone padding and body size were adjusted after inspecting the 320px rendering.
- **Protection audit:** exact comparison against the baseline confirms unchanged formulation markup, chapter/animation JavaScript, all 51 formulation CSS rules and shared global styles. The 3D renderer has no diff. No formulation fix, refactor or timing adjustment is included.
- **Verification:** preview build passed. The existing content/link checker preserved 232 sentences/labels and 3,576 internal links; its Windows CRLF reading workaround is external to the repository. An additional section-local check preserved 35 approved headings, sentences, descriptions and action labels in their own sections. Actual 1280px desktop, 1024px/1023px breakpoint, 390px and 320px compositions were inspected. Narrow layouts have no horizontal overflow. Arabic preview mirrors columns and visuals with its existing English fallback; Enter on the closing contact action opens `/ar/contact`, and Enter on the audience action opens `/who-its-for`. No browser errors were observed. Reduced-motion logic and static HTML fallbacks remain; the media preference was not interactively emulated in this pass.
- **Release:** publish through the existing branch workflow and verify the deployed section DOM and rendered appearance before delivery. Source freeze checks are required immediately before committing.

## Shared footer and decorative-text revision (2026-10-20)

- **Request / baseline:** redesign the footer to match the accepted homepage direction, remove the yellow global "Preview build — not for publication" banner, and remove the decorative double blue strokes beneath heading words. Baseline `c895927`. The later explicit text-decoration request supersedes the previous accent treatment; approved wording is unchanged.
- **Source authority / task:** brief Part 3 audience routes and Part 4 footer/repeated copy, plus `content/site/en/strings.yml`. Help visitors find product, educational, professional, partner, contact and legal destinations after reading any page. Preserve all five link groups, the fixed general disclaimer, market line, exact last line and official artwork. Do not invent contact details or turn pending actions into active destinations.
- **Direction:** open ice navigation area followed by a solid navy information base. The official Memowell wordmark and the unchanged slogan form the signature row; the slogan uses solid display typography in two phrases rather than the previous oversized outline. Ruled groups echo the new audience and evidence sections. The maker logo and full general disclaimer sit together below navigation, followed by the exact registration/company line. No added card grid, aurora, generated asset or animation.
- **Foundation:** existing colour, type, spacing and container tokens are retained. Footer navigation is 17px with 44px minimum primary link height; the fixed disclaimer is 17px/1.75 on navy. Brand images retain their proportions. Footer styles now live in the component instead of the shared global block, with visible dark/light focus colours inherited from the existing system.
- **Responsive contract:** five columns become three below 75rem, then two below 48rem; below 24rem the main groups use one column. The signature and maker/disclaimer relationships stack below 48rem. The company group spans the mobile grid: an observed 390px defect broke the last letter of the company domain onto its own line, so the domain now gets a full-width line while the short company links share two columns. Contact and legal retain their complete text and order.
- **Banner / text decoration:** delete the global banner markup, its body flag and header offset. Preserve preview content gates, local pending messages and `noindex`. Remove the shared double-stroke `.accent` paint; heading words remain ordinary complete text. Homepage/formulation source and motion are otherwise unchanged.
- **Verification:** preview build passed; approved-copy checker passed 232 sentences/labels and 3,655 internal links across 79 pages. A footer-local check confirms every page retains the full footer copy, has no preview banner and keeps preview indexing behaviour. Browser comparison preserved all 21 existing footer links and added only the locale-aware home-logo link. Actual wide desktop, 1280px, 1200px/1199px, 768px/767px, 390px and 320px layouts were inspected; no footer/page horizontal overflow was found. The Arabic preview mirrors groups and artwork while preserving its English fallback semantics. Enter on "General disclaimer" reaches and visibly focuses the full text on navy; Enter on "Privacy policy" opens `/ar/privacy`. No browser errors were observed. The footer is static HTML/CSS, with no new motion or JavaScript dependency; a full accessibility conformance assessment and interactive text-enlargement emulation were not performed.
- **Scope audit / release:** exact source comparison confirms unchanged homepage, chapter animation and 3D renderer; shared CSS changes are limited to the old footer, removed preview-banner rules and the requested accent paint. Publish on the existing preview branch and verify the live footer, banner absence and computed heading decoration before delivery.

## Homepage visual refinement and audience story (2026-10-20)

- **Request / scope:** after asking for a wider review, the client limited implementation to the homepage. Remove the pictured internal PDF note and make "Who it was studied in" more visual, with a longer reading pause. Baseline `706104b`; the formulation section remains frozen. Other page layouts and copy are unchanged.
- **Source / method:** retain approved homepage YAML, original film, official bottle and existing illustrative photographs. Kondor Studio brand sources guide the calm, human, scientific tone; its current bundle has no website execution adapter, so Bex Web Design supplies the web implementation method. No new medical claim, generated asset or paid production is involved.
- **Hero / facts:** calmer navy film composition, bounded display scale, readable lead and plain cyan eyebrow. The fact band uses solid text and small separators. On narrow phones the home header keeps its logo and menu on one row. The English root retains its left-hand logo; Arabic follows its existing RTL layout.
- **Audience composition:** a four-image contact sheet becomes a featured image plus three thumbnails as visitors read the four complete numbered groups. On wide screens at least 48rem tall, the introduction/gallery stays beside the native vertical reading stages; GSAP Flip re-composes the frames at each stage. No text is hidden or replaced. Four real anchor links support keyboard/direct navigation and mark the current context. Reverse scrolling restores the matching frame.
- **Photography / interpretation:** reuse the planner appointment, waterfront walk, calendar interaction and shared lunch as illustrative contexts. Preserve source assets, readable faces and the explicit diagnostic caveat. The images do not represent trial participants or evidence of an outcome. An illustrative-image label stays visible.
- **Fallbacks:** below 64rem each group carries its own full-aspect photograph in ordinary flow. Short desktop screens and reduced motion use a static contact sheet with the complete list. No JavaScript still leaves every heading, description, photo and destination available.
- **Closing action:** Contact us becomes the first, active action; the PDF remains unavailable with its truthful status. The homepage hides only its internal approval-workflow note via an opt-out property whose default preserves other pages. Retire the duplicate decorative document on Home; keep the official bottle and complete approved text.
- **Verification:** preview build passed. The section-local copy audit preserved 35 approved headings, sentences, group descriptions and action labels; the existing checker passed 232 sentences/labels and 3,655 internal links across 79 pages. Desktop rendering at 1280px confirms featured frames 01–04, matching current markers, direct anchor selection and reverse navigation; no browser errors were observed. At 390px all four group photographs load, the gallery is hidden and the page has no horizontal overflow. The 320px home header, hero and closing actions were also inspected. Reduced-motion behaviour is implemented through the media condition and static HTML; the preference was not interactively emulated. This is scoped QA, not a full accessibility conformance assessment.
- **Protection / release:** exact guard confirms unchanged formulation markup, chapter animation and all 51 relevant CSS rules; the renderer and shared global stylesheet have no changes. Publish through the existing branch workflow and verify the final live homepage before delivery.

## Audience alignment and conversation banner refinement (2026-10-20)

- **Requests / baseline:** starting from `6080097`, remove the small number tags on the audience photos and the numbered navigation beneath them; enlarge the featured image and align the left/right containers at both edges. Then remove the entire unavailable-PDF button/status from the homepage closing banner and redesign that banner. The large numbers beside the four text groups remain; the formulation and inner pages remain protected.
- **Audience geometry:** use one viewport-bounded stage-height token for the sticky left composition and each desktop reading stage. The gallery fills the remaining left-column height after the heading, caveat/action and illustrative-image note. At 1280 × 1000, both containers measured 880px tall with matching top/bottom edges within 0.2px; the featured image measured 537px tall, compared with the previous 240px. Scroll-driven image changes and complete native text remain. Remove the retired number markup, styles and marker state code rather than hiding it.
- **Closing direction:** the approved conversation heading and full paragraph occupy a navy reading panel. Cyan emphasis on the existing word "conversation" connects to two overlapping speech shapes on an ice field, with the unchanged official bottle artwork in front. These shapes express the next step, not a medical mechanism or outcome. Contact us is the sole action. No new public wording or generated imagery is introduced; other pages retain their unavailable-PDF states.
- **Responsive / verification:** desktop and 390px/320px banner renders inspected; narrow screens stack copy, action and product illustration without horizontal overflow. Preview build and content checks passed: 232 sentences/labels, 3,655 internal links across 79 pages, and 34 current homepage copy/action checks after the requested PDF removal. The formulation source guard still confirms its unchanged markup, chapter animation and 51 CSS rules. Verify the same state on the stable Vercel URL after publication.

## Open product banner, Appear and quieter annotations (2026-10-20)

- **Client feedback / scope:** the client rejected the white frame and then the full closing-banner design from `a213d2c`, requested Appear motion, asked to remove "Illustrative image" tags if not legally prescribed, and asked for a quieter treatment of the yellow placeholder boxes. Preserve the approved copy, product artwork, audience story and frozen formulation.
- **Direction choice:** considered a type-only invitation, a full-bleed human scene, and the product in an open field. Choose the open field to retain the supplied bottle while removing the rejected nested-card and speech-bubble grammar. One navy stage places the upright, larger bottle on the left over a restrained label-derived stripe field. The right column gives the existing word "conversation" its own display line. A full-width contact row with a cyan arrow replaces the small pill button. There is no white image backing, bubble, new copy, new image generation or outcome metaphor.
- **Responsive layout:** two columns remain useful down to 48rem; below that threshold the text/action precede the product in ordinary flow. At 1280px the bottle keeps its source proportions at 272 × 521px. Actual 1280px, 768px/767px and 320px states were inspected; the narrow heading and page have no horizontal overflow. Enter on the contact action reaches `/contact`.
- **Appear:** one ScrollTrigger entrance at top 85%, once. Heading, paragraph and action rise 28px while fading over 0.85s, staggered 0.12s; the bottle rises 48px over 1.1s after a 0.15s delay. No ongoing motion or replay on reverse scroll. Observed the initial opacity/translation and resolved state. Keyboard focus completes the timeline immediately. The existing reduced-motion media condition omits the animation and no-JavaScript HTML stays fully composed; reduced-motion preference was not interactively emulated.
- **Photo labels:** remove eight CMS photo-note values plus the separate audience-gallery note. Retain the original images, provenance comments and internal asset record. The source review did not identify a requirement for the literal badge wording in the reviewed [Canadian advertising guidance](https://competition-bureau.canada.ca/en/deceptive-marketing-practices/types-deceptive-marketing-practices/false-or-misleading-representations) and [UAE media content standards](https://uaemc.gov.ae/en/media-content-standards/). Those sources still require truthful, non-misleading presentation; this scoped review is not a jurisdiction-wide legal clearance. No photo is described as a trial participant or a testimonial.
- **Pending notes:** retain the missing-information text and disabled destinations; replace the yellow fill and dashed 2px border with a neutral grey-blue fill, solid 1px edge and readable 15px text. Dark sections use a low-contrast translucent surface with light text. The frozen homepage formulation contains no pending-note element, so its presentation is unaffected.
- **Verification / release:** preview build passed; copy check preserved 232 sentences/labels, 3,655 internal links across 79 pages and 34 homepage headings/sentences/actions. No browser errors were observed. The protected formulation guard passed. Publish through the existing branch workflow and inspect the live banner, photo-label absence and neutral footer placeholder before delivery.

## Stronger closing-banner Appear (2026-10-20)

- **Feedback / baseline:** the client could not perceive the entrance from `0b8495c`. The previous trigger began when the panel top reached 85% of the viewport, before much of its centred copy was visible. The user's browser reports reduced motion off.
- **Correction:** use the untransformed closing section as the trigger at viewport 60%. The whole panel now fades and rises 64px from 97% scale over 1.2s. Text groups rise 70px over 1.05s, beginning at 0.2s with 0.22s staggering. The bottle enters at 0.35s, rising 120px from 86% scale over 1.45s. The sequence resolves in 1.8s, without bounce or a continuous loop.
- **Preservation / checks:** keep the once-per-page behaviour, reduced-motion/static counterpart and focus-to-complete handler. Layout, copy, original artwork, annotations and other scenes are unchanged. Preview build and the protected formulation guard passed; initial opacity/scale/translation and the complete resolved composition were inspected in the browser. Verify the published bundle and final visible state on the stable URL.

## Repeated banner entrance and unnumbered audience titles (2026-10-20)

- **Requests / baseline:** from `39566fa`, replay the closing-banner entrance whenever scrolling back into the section, and remove the large 01–04 numbers above the four audience-context titles shown in the client's screenshot.
- **Audience:** remove the decorative number elements and their desktop/mobile styles. Preserve the full titles, descriptions, photos, section anchors and gallery transitions; the existing grid centres each remaining text group in its reading stage.
- **Banner:** retain the stronger 1.8s sequence and 60% downward-entry trigger. A paused timeline restarts on downward entry and on reverse entry after the section has passed above the viewport. Reset only after the section is completely outside the viewport in either direction, so a still-visible banner does not abruptly disappear. Keyboard focus completes and pauses the entrance and prevents resets of the focused panel. The existing reduced-motion condition and static HTML remain.
- **Scope:** preserve the banner design/copy, other homepage sections, inner pages and protected formulation markup, styles and animation.
- **Verification:** preview build passed (79 pages); all 34 approved homepage headings/sentences/actions remain, and the formulation guard confirms unchanged markup, chapter JavaScript and 51 CSS rules. Actual 1280px desktop and 390px mobile renders show all four titles without decorative numbers and no horizontal overflow. Without reloading, observed first entrance, completed state, unchanged opacity while still partly visible on reverse scroll, full-exit reset, a second downward entrance and upward re-entry. Keyboard focus changed the hidden panel, all three copy groups and bottle to full opacity. Reduced-motion/static logic is preserved; its media preference was not emulated. Verify deployment and the live rendered titles before delivery.

## Audience text aligned to the featured photograph (2026-10-20)

- **Request / baseline:** from `1b07898`, vertically centre each right-hand title and description against the featured photograph rather than the entire left column, and remove the dividers between text groups.
- **Geometry:** measure the focused gallery's actual photo frame before ScrollTrigger refresh, excluding the heading, introduction and thumbnail strip. Give each text group a sticky top and initial inset derived from that photo centre and its own measured height. Remove the repeated introductory inset between stages to shorten the surplus scroll gap; the last text group follows the photograph as the whole stage leaves. Text remains in its native list stage and hands off to the next group while scrolling; photograph selection follows that group's arrival at the aligned reading position. Refreshes remeasure the geometry before downstream trigger measurements, and cleanup removes the inline alignment values.
- **Scope / fallbacks:** remove the audience entry borders at all widths. Keep complete copy, photographs, existing mobile single-column flow, reduced-motion/static content, closing-banner motion and the frozen formulation unchanged.
- **Verification:** the 79-page preview build, all 34 homepage copy checks and protected-formulation guard passed. Inspected the four featured contexts, reverse navigation and the last context leaving the section. Settled text/photo centre differences measured within 0.4px at 1280px and 2151px widths, and within 0.2px at the 1024px desktop threshold. At 390px the desktop alignment variables and sticky stage clean up correctly; all copy remains in the single-column flow without dividers or horizontal overflow. No browser errors were observed. Reduced-motion/static conditions remain in source; the media preference was not emulated. Verify the published layout and bundle before delivery.

## Remove the fact marquee below the hero (2026-10-21)

- **Request / baseline:** from `1117337`, remove the moving strip below the homepage hero.
- **Change:** remove the marquee markup, unused view variable, four dedicated CSS rules and its scroll-triggered animation. The next section follows the hero directly with its existing section padding; no replacement spacer is added. Keep historical CMS values without rendering them, and update the implementation notes to mark the strip retired.
- **Scope:** preserve the hero film/copy, audience alignment, closing entrance, other pages and frozen formulation source.
- **Verification:** the 79-page preview build and protected formulation guard passed. Inspected the rendered desktop hero-to-Why transition. At 1280px and 390px, DOM geometry confirms no marquee, `#why` directly after the hero, zero intervening gap and no horizontal overflow. Existing section padding remains. No browser errors were observed. Verify the published page before delivery.

## Hero copy, hierarchy and text motion (2026-10-26)

- **Request / baseline:** from `75acf80`, make the hero answer its own question in the voice of the film ("the wall of names"), redesign the text hierarchy and add text motion; align the home meta description. Client-directed copy change; Part 4 of the build brief now holds the new hero text.
- **Hierarchy:** the question stays the display headline with "names" in cyan. The answer follows as one large display-face statement ("Behind every name is someone you love.", the loved-one phrase underlined in cyan), then a quieter supporting line. Product information sits apart below a hairline: one smaller sentence, the two actions, and the Health Canada licence as a small trust line. Type and spacing scale with viewport height on laptops so the hero stays one screen.
- **Text motion (GSAP SplitText, existing engine):** masked line rise for the question; "names" arrives a beat after its line with a faint cyan slot under it, echoing the film's pause before the name is found; the statement rises word by word and the underline draws under "someone you love"; the supporting line, product sentence, actions and licence follow. About 3.4 s in total. No blur or fog-to-clarity effect, nothing loops. Re-splits during the entrance rebuild it at the same moment; focusing anything in the hero completes it; the actions animate opacity only, so they stay focusable. Reduced motion and no-JS show the settled HTML.
- **Verification:** production and preview builds and both content checks passed. Inspected entrance frames at 0.45, 1.25, 1.7, 2.25, 2.9 and 4.2 s, the settled state at 1440×900 and 1280×720, 390px and 320px phones (no horizontal overflow) and reduced motion. The accessibility tree exposes the complete heading and paragraphs. In the headless test browser the 3D formulation scene's shader compile blocks the main thread for several seconds right after load, which makes the entrance jump to its end there; frames were therefore inspected with that module blocked. On real devices a long compile at load would shorten the entrance in the same way; the formulation loader was left unchanged because that section is frozen.

## Hero entrance fixes (2026-10-26)

- **Observed (load frames from navigation, 1280×800):** the settled hero text flashed before the entrance hid it; the product block's hairline stood alone while everything around it was hidden; the missing "names" lasted over a second and read as an error; and the 3D formulation renderer, which loaded on page load, compiled its shaders while the hero text sat in its hidden start state, so the hero stayed empty and then jumped to the end.
- **Fixes:** with motion allowed and scripts on, the hero copy is pre-hidden in CSS until the entrance has rendered its start state (4 s failsafe shows it if the script never runs); the hairline is drawn in with the product block; the entrance is tightened to about 2.6 s ("names" pause about 0.45 s); the 3D scene starts loading after the hero entrance settles or at the visitor's first scroll, whichever comes first (5 s failsafe). Reduced motion loads it as before. The formulation section's markup, chapters, renderer and design are unchanged; only its load timing moved.
- **Verification:** load frames with the real 3D scene show no flash and a continuous entrance; the module is requested at about 3.3 s without scrolling and within about 0.2 s of an early scroll; the scene still reaches its 3D state. Focus completes the entrance, 320px has no overflow, the accessibility tree is complete, and both builds and content checks pass.

## "Why" section redesign: the thread (2026-10-26)

- **Request / baseline:** from `f0b93e2`, redesign the section after the hero (`#why`) with Bex Web Design. Approved heading, both paragraphs, link, DOI and the illustrative photograph stay verbatim; hero, formulation and later sections are protected.
- **Signature / reason:** the section's own copy names "losing the thread of a conversation", and the film's concept is connection. One cyan thread is scroll-drawn through the section: it enters at the top margin, underlines "inflammation in the nervous system", turns down the gutter between photograph and reading column, and becomes the rule of "This is an area of active research, not a settled answer." The three moments families notice first are set in ink and underline as the reader reaches them. No anatomy, neuron, fog or mechanism imagery (brief Part 5).
- **Composition:** the research subject becomes a full-width display headline (lead-in above it, "inflammation" in royal blue); the portrait photograph sits left (5 of 12 columns) and the reading column right (6 of 12); the research caveat becomes a display-face pull statement; link and DOI follow directly below. Below 64rem it stacks heading → photo → text → caveat → link/source, with the thread in the left margin passing behind the photograph.
- **Implementation:** an SVG path is built from measured anchors (heading text rects with entrance transforms neutralised, note box, gutter centre) and rebuilt on resize, font load and ScrollTrigger refresh; one scrubbed ScrollTrigger owns its stroke. RTL mirrors the route. Reduced motion draws the finished thread; without JavaScript the caveat keeps its CSS rule and the moments keep their underline.
- **Verification:** production and preview builds and both content checks passed. Inspected scroll states at 1440×900, 1280×800 (reduced motion), 1024×768, 390×844 and 320×640, plus Arabic preview at 1440; no horizontal overflow and no browser errors. Fixed during the build: the underline first measured the split line boxes and a pre-split wrap, the thread crossed the paragraph start, an empty grid gap above the link, and phone routing through the text.

## "Why" section: blue lines removed, copy rewritten (2026-10-26)

- **Client feedback:** the client does not like the blue lines. Removed the scroll-drawn thread (SVG and its script), the underlines on the three family moments and the caveat's side rule. The moments keep their ink/semibold emphasis; the caveat stays a display-face pull statement; the layout is unchanged.
- **Copy (client-directed; Part 4 updated):** heading lead-in "One factor researchers study is" → "One thing researchers are looking at:" (plainer, less causal). The paragraph is split into three shorter sentences with the same claim scope and hedges ("linked", "associated", Alzheimer's context, same source); "symptoms families notice first" → "changes families often notice first" (calmer, less clinical, more cautious). The caveat sentence, link label and DOI are unchanged.
- **Verification:** both builds and content checks passed; desktop 1440 and phone 390 rendered without overflow or browser errors.
- **Accent colour (follow-up):** "inflammation" changes from royal blue to a dark tone of the hero cyan. `--cyan-ink` (#00707f) read as green, so a new token `--cyan-deep` (#0c78a8, hue 198°) is used: blue-cyan, continuous with the hero, 4.56:1 on the ice background (hero cyan would be 1.7:1 there).

## Typeface change: IBM Plex Sans (2026-10-26)

- **Client feedback:** the headline typeface read as "fantasy". It was Bricolage Grotesque (all headings); body/UI was Plus Jakarta Sans.
- **Candidates compared on the real hero and "Why" headings, on dark and light grounds:** IBM Plex Sans; Plus Jakarta Sans for everything; Source Serif 4 headings; Inter Tight. Client chose IBM Plex Sans.
- **Why IBM Plex Sans:**
  1. **Serious, scientific character without coldness.** Plex was drawn for technical and research contexts. Its plain, engineered shapes suit a pharmaceutical brand presenting published research, and it has none of the decorative swing that read as "fantasy".
  2. **Readable for older readers and people with memory difficulties.** Easily confused characters (I, l, 1; 0 and O) are clearly distinct, counters are open and spacing is generous. This serves the brief's first priority: readability for older people and their caregivers.
  3. **One visual voice across EN, FR and AR.** The Arabic version already uses IBM Plex Sans Arabic, the sister of this family. Latin and Arabic pages now share proportions and tone instead of mixing three unrelated families.
  4. **One family for every role.** Headings, body and interface use the same family at different weights, which keeps hierarchy consistent and removes one font download.
  5. **Open licence, self-hosted.** OFL, installed from npm (`@fontsource-variable/ibm-plex-sans` 5.3.0, variable weight 100–700 with italics) like the previous fonts; no third-party font requests.
- **Implementation:** `--font-display` and `--font-body` both point to IBM Plex Sans; headings move from 700 to 600; negative tracking tuned for the tighter Bricolage is eased everywhere (for example −0.04em → −0.025em, −0.045em → −0.028em). The Bricolage and Jakarta packages stay installed only because `scripts/build-summary-pdf.mjs` (the draft doctor summary PDF) still embeds them; the site no longer loads them.
- **Verification:** production and preview builds and both content checks passed. Inspected the home page full-length at 1440 and 390, the hero at 1280×720, `/memowell` at 1440 and `/science` at 390. No page among the ten main routes scrolls horizontally at 320 or 390 (the overflow script lists only the decorative header rings, which are clipped and do not make the page scroll).

## Formulation story v6: K-Vie™ → AKBA → capsule (2026-10-26)

- **Client direction:** remove the first step ("Resin of Boswellia trees — frankincense"); the manufacturing story starts at the K-Vie™ step, so that step needs a new opening motion; after K-Vie™ comes AKBA (acetyl-11-keto-β-boswellic acid), shown by its molecular structure; the steps then lead from K-Vie™ to the capsule. The client supplied a skeletal-formula image of the boswellic acid scaffold (R–O at C3, 11-keto, COOH at C4).
- **Molecule source:** PubChem CID 11168203, "Acetyl-11-Keto-Beta-Boswellic Acid" (C32H48O5; all 11 stereocentres defined; InChIKey HMMGKOVEOFBCAU-BCDBGHSCSA-N, which matches the NCATS record). Its 3D conformer's 37 heavy atoms and 41 bonds (4 double: 11-C=O, C12=C13, ester C=O, acid C=O) are stored in `src/scripts/akba.js`; hydrogens omitted. CID 6918115 carries the same formula with incomplete stereochemistry and was not used. PubChem data is public domain.
- **Chapters and stages** (one scrubbed value; each chapter plays its stage in ~70% of its scroll range, then holds):

| # | Chapter | Scene (state.p) |
|---|---|---|
| 1 | Micronized (+ the K-Vie™ sentence) | New opening: a loose cluster of coarse, faceted golden granules; they break up from the base into fine dust that joins a slow vortex (0–0.2) |
| 2 | Microcrystalline | The dust snaps into the rotating crystal lattice with unit-cell lines (0.2–0.4) |
| 3 | K-Vie™ · standardised to 40% boswellic acids | Exactly 40% of the 64 crystals (26) and two in five dust grains turn gold; the rest dim; the glow warms (0.4–0.56) |
| 4 | AKBA · acetyl-11-keto-β-boswellic acid ("AKBA is one of the boswellic acids.") | The lattice clears; the dust gathers into a halo on the molecule's atoms and bonds; atoms appear along the chain from the E-ring and each bond grows from its first atom; carbon ice-white, oxygen gold; the molecule turns slowly (0.56–0.78) |
| 5 | Vegetarian and gluten-free | The molecule recedes; its dust condenses into the capsule volume; the halves close with a rim pulse and the capsule turns under a sweeping glint (0.78–1) |

- **Claims:** the only new public text is the AKBA label and the sentence "AKBA is one of the boswellic acids." (a chemistry fact carried by the compound's name). AKBA is not named in the supplied product documents; its inclusion is the client's direction. The 40% highlight visualises the approved "standardised to 40% boswellic acids"; no mechanism, absorption or body imagery is drawn. The resin sentence is removed from Part 4 §3; `/memowell` still explains the resin origin.
- **Unchanged:** section heading, rail, chapter/keyboard logic, pin lengths, the static SVG capsule poster and reduced-motion composition (closed capsule beside the listed chapters), deferred 3D loading.
- **Verification:** production and preview builds and both content checks passed. Inspected all five chapters and their transitions at 1440×900 (stops 0, 0.07, 0.14, 0.34, 0.5, 0.62, 0.66, 0.69, 0.74, 0.9, 0.99 of the pin) and at 390×844 with real WebGL (SwiftShader), with no browser errors. Direct jumps and reverse scroll settle text and scene on the same chapter. In software WebGL the first frame after a long jump can show the previous chapter's text for a moment while the renderer blocks; it settles on the next frame.

## Chapter 4 reframed: a look inside K-Vie™ (2026-10-27)

- **Why:** AKBA is not made from K-Vie™. It is one of the boswellic acids that occur naturally in *Boswellia* resin (raw *B. serrata* gum resin ≈ 0.7% AKBA by dry weight in one HPLC study, PMC6273064); K-Vie™ concentrates the boswellic acids to 40%. A sequence "K-Vie™ → AKBA → capsule" read as a manufacturing step, so the client chose to show AKBA as a look inside K-Vie™ instead.
- **Motion:** in chapter 4 the lattice scales up about one gold crystal near its centre (always among the 40% lit) and brings it to the middle of the frame, so the camera seems to fly into K-Vie™ while the other crystals stream past and fade; that crystal then shrinks as AKBA unfolds inside it (the molecule scales up from crystal size while its bonds build). Chapters 1–3 and 5 are unchanged.
- **Copy:** label "Inside K-Vie™ · AKBA"; body "AKBA (acetyl-11-keto-β-boswellic acid) is one of the boswellic acids." Part 4 §3 updated.
- **Open point:** the label implies that K-Vie™ contains AKBA. That, and its share, is not in the supplied product documents and no public specification was found; Kondor's specification or certificate of analysis should confirm it.
- **Verification:** production build and content check passed; inspected the transition at 1440×900 (stops 0.5–0.9) and 390×844 (0.6–0.74) with real WebGL, no browser errors.

## Chapter 4: AKBA comes out of an incoming crystal (2026-10-27)

- **Client feedback (screenshot at the chapter-4 midpoint):** the molecule should come out of one of the crystals while that crystal is entering the scene from somewhere in space; before, it appeared small and late inside a crystal that had been brought to the centre.
- **Motion:** the camera still flies through the lattice and its crystals stream past, now clearing sooner (0.58–0.64). A separate gold crystal with a warm glow travels from deep space (behind and above the lattice, right) along a curved path to the centre, turning and slowing as it arrives (0.59–0.75). From 0.64 it opens with a brief flare and shrinks away while AKBA grows out of it, riding the same path from 4% to full size and building bond by bond; the dust gathers onto it. The molecule is complete at the centre by 0.77 and holds there through the chapter.
- **Verification:** production build passed; inspected 0.62–0.8 at 1440×900 and 0.64–0.72 at 390×844 with real WebGL, no browser errors.

## Chapter 5: AKBA goes into the capsule; halves telescope (2026-10-27)

- **Client feedback (screenshot mid-chapter 5):** the continuity of AKBA entering the capsule, or the shells coming to take the molecule inside, was missing; and the two halves faded into each other instead of one sliding into the other.
- **Cause:** the molecule shrank away (0.79–0.87) before the halves arrived, and the halves flew in from opposite diagonals while rotating, so their shells crossed.
- **Motion now:** the finished molecule stays; it turns to the capsule's long axis and shrinks to 0.52 so it fits inside the 0.5 shell radius (measured: 0.42 radial, 0.67 half-length) (0.78–0.84). Both halves move only along that axis: the body slides in from one side with its open end towards the molecule and takes it in (0.79–0.88); the cap arrives from the other side and, being wider (0.52), slides over the body's open end until the seam sits at the centre (0.83–0.92). The dust travels in with the molecule; a rim pulse marks the seal; the molecule is hidden once closed; the capsule then turns under the sweeping glint as before.
- **Verification:** production build passed; inspected 0.8–0.99 at 1440×900 and 0.83–0.95 at 390×844 with real WebGL, no browser errors. Reduced-motion/static frame remains the closed capsule.
- **Follow-up (same day): a full turn before entering.** The client asked for AKBA to turn a little more with the scroll before going into the capsule. In chapter 4 the molecule now eases round while it builds and rests broadside for reading (a first try with a full turn there ended end-on at the reading pause and was rejected during review). Chapter 5 opens with one full scroll-driven turn of the finished molecule (0.78–0.87), with a slight tilt so its depth reads; the capsule beats move later to make room: line up and shrink 0.86–0.9, body 0.87–0.93, cap 0.9–0.96, sealed 0.96–0.97, glint 0.96–1. Inspected 0.77–0.9 at 1440×900 and 0.83–0.95 at 390×844.

## "Why" photograph: the doctor character in the lab (2026-10-27)

- **Client direction:** use the client's doctor character (Higgsfield element `dr`, "Dr- 01") on the site, starting with the `#why` photograph; the picture must carry the meaning of the section's copy.
- **Meaning:** the copy says researchers are looking at inflammation in the nervous system and closes on "This is an area of active research, not a settled answer." The photograph shows that moment: the doctor talks a colleague through a hand-drawn result and a printed paper at a daylight research bench; he weighs it. Researchers, plural, at an open question. No brain, neuron, scan, screen or mechanism imagery (FIND-03); no readable text.
- **Production:** Nano Banana Pro (served as Nano Banana 2 by Higgsfield), 4:5, element bound by id; three concepts compared (pipetting alone; pausing over notes alone; discussion with a colleague). The discussion was chosen; the bottom 7% was cropped to remove an off-palette green box. Files `public/img/photos/researcher-lab-{640,1024,1600}.webp`; `caregiver-planner` is kept but no longer used. AI-generated people still need Kondor sign-off.
- **Verification:** production build and content check passed; inspected the section at 1440×900 and 390×844.

## Professional band: Kondor's frosted glass panel (2026-10-27)

- **Client direction:** rebuild the homepage professional band (`#professionals`) with the doctor character and introduce Kondor's frosted, freeform translucent panel carrying text, with motion (reference: the client's Kondor landing hero; that deployment and its repository were not reachable from this session, so the panel follows the Kondor Brain panel grammar and its eight canonical panel images).
- **Photograph:** the doctor (`dr` element) reads a printed paper with a results table and chart in a daylight consulting room, in the right third; the left half stays quiet for the panel. It answers the band's copy ("study designs, full results tables…"). `pro-reading-{640…2400}.webp`, 16:9.
- **Panel:** one flat, neutral, softly frosted, asymmetric open shape (SVG clip path in bounding-box units, `backdrop-filter` blur 22px, 40% white), no rim, outline or colour fill, over the quiet window side; lead, body and link sit fully inside it with generous padding. Copy unchanged. Phones: square photo cropped to the doctor, the panel rising over its lower edge (the desk, never the face). RTL mirrors the photograph so the panel stays on the quiet side.
- **Motion (GSAP, existing engine):** as the band arrives the panel opens from a small seed into its shape while blur and milkiness come up, then the three lines rise inside it (~1.5 s, replays after leaving the viewport, focus completes it); while the band scrolls the outline drifts slowly between two shapes of the same family and the photograph settles from 1.08 to 1. One writer owns the clip path. Reduced motion and no-JS show the resting shape and settled text.
- **Verification:** both builds and content checks passed; inspected entrance and settled frames at 1440×900 and 390×844, reduced motion, and Arabic preview at 1440; no horizontal overflow.

## Every doctor is the doctor character (2026-10-27)

- **Client instruction:** wherever the site shows a doctor, it is the client's doctor character (Higgsfield element `dr`).
- **Remade with the same compositions and briefs:** `patient-routine` (`/who-its-for` head and the homepage audience gallery: follow-up appointment, he explains his own planner while she listens) and `hcp-evidence` (`/science/professionals` band: she and a younger colleague review a printed paper in a Dubai clinic office). Follow-up (client): the pharmacists are the same character too — `where-pharmacy` (Home, Where to find) and `partners-counter` (`/about/partners`) remade with the same compositions; scenes generated without the bottle, the official cutout composited at about 5% of frame height on the counter (`BOTTLE=990,1505,115` and `900,1850,120` on the 1792×2400 sources).
- **Fix:** the homepage "Who it was studied in" gallery took its third photo from the Why section, so the new research photograph appeared twice. The gallery now has its own picture again (`caregiver-planner`, "Brain fog and delirium"); no photograph repeats on the homepage.
- **Verification:** both builds and content checks passed; inspected both pages at 1440 and 390.

## Site-wide text motion (2026-10-27)

- **Client direction:** text motion across the whole site.
- **System (one place, `src/scripts/motion.js`, GSAP SplitText already in the stack):**
  1. Every `h1`/`h2` in `main` (and anything `data-split`): masked line rise; `.accent` strokes then draw in under the key word. Page heads play on load, the rest once on entering.
  2. `h3` titles (cards, lists): quicker word rise.
  3. Page-head introductions (and `data-text-lines`): line-by-line fade-rise; paragraphs with links stay whole and fade.
  4. Display statements (`data-text-emphasis`, e.g. the Why caveat; blog blockquotes): words brighten from 30% as they are read (scrubbed).
  5. Buttons: rolling label on hover/focus; the second line is a text-shadow, so nothing is announced twice.
- **Rules:** lines and words only, never letters (Arabic shaping and joins kept); text with links or controls is never split; headings keep their full accessible name; scenes with their own text performance opt out with `data-text-motion="off"` (hero, 3D story chapters, Who story list, professional band, closing). Headings with `data-reveal` are animated only by the split. Reduced motion and no-JS show the settled text.
- **Verification:** both builds and content checks passed. Scrolled all ten main routes at 1440×900: no browser errors, no horizontal overflow, no text left hidden after its entrance (only the 3D story's inactive chapters, by design), heading names complete. Inspected mid and settled frames on `/science`, the Arabic home and the button hover.

## Homepage Evidence → Closing: Kondor glass system, day scene, new copy (2026-10-27)

- **Client direction:** redesign the homepage from "What the research found" onward with Bex Web Design, using the Kondor frosted panel for a more stylish look; rewrite the copy as a senior UX writer; redesign "How to take it" with better motion; make the glass clearer and its entrance slower and smoother.
- **Copy (Part 4, HOME §5–9 updated, client-directed):** the point first, short sentences, labels that name the destination ("Check your country", "Open the professional section"). Facts, numbers with population and source, past tense, claim scope and the closing doctor/pharmacist conversation are unchanged; nothing new is claimed. Evidence gains a fact list (85 people · 6 months · Randomised · Published) so the large "3.11" keeps its population, duration, comparison and source in the same panel. "How to take it" is now headed by the dose and labelled by meal.
- **Glass system:** `components/Glass.astro` + `lib/glass-shapes.js` (three silhouettes of the Kondor panel family, each with a resting and a drift outline). Flat, neutral, no rim or fill colour: a light-to-clear white veil plus backdrop blur over photographs; over the soft Memowell colour fields (indigo / blue / cyan gradients, no filter) the veil alone, because Chromium shows a clipped backdrop blur's rectangular box inside clipped, rounded sections. One controller in `motion.js` opens every panel from a small seed (~2.6 s, power3.inOut), brings the frost up (`--m`), raises its parts, and drifts the outline with scroll; it replays after leaving the viewport, focus completes it, reduced motion shows the settled panel.
- **Sections:** Evidence — dark ground, colour fields, result panel (kicker, 3.11 figure, result sentence, MMSE explainer, facts, DOI). How to take it — one day: a sun crosses the arc from morning to evening (RTL right to left), each capsule lands on its plate as the sun reaches that meal and the label comes up; desktop pins the scene below the header (+=140%), phones scrub in place; then the "Give it eight weeks" panel opens and its eight segments fill with scroll. Professional band — moved onto the shared component; a soft cool shade on the window side makes the clear glass readable. Where to find it — the panel rests over the photograph's shelf edge with two colour fields behind it. Closing — the bottle stands in front of a dark glass panel and rises as it opens.
- **Fixes found while building:** text-motion triggers were recreated on every re-split, which broke ScrollTrigger when a re-split landed during a pinned scene's refresh ("reading 'end'"); each text element now has one trigger created once, and a re-split only rebuilds its paused animation. Colour fields made filter-free (a blur filter was clipped into a visible edge). Sections with fields clip horizontally (no page overflow).
- **Verification:** production and preview builds and both content checks passed (250 copy sentences). Desktop 1440×900 and phone 390×844: every glass panel fully open while in view, including those after the two pinned scenes; no browser errors on full scroll or direct jumps (EN and AR); no horizontal overflow; settled (reduced-motion) states of all five sections; day-scene frames across the pin; closing entrance frames; Arabic RTL at 1440.

## How to take it in one view; glass panels open sooner (2026-10-27)

- **Client feedback:** the "Give it eight weeks" panel appeared late; it and the day motion should share one section and one viewport, side by side. Glass panels in every section should appear with less delay.
- **Layout:** desktop puts the day (heading, dose line, arc and three smaller plates, food sentence; 7 of 12 columns) beside the eight-week panel (5 columns) in one pinned view (+=170%). The day plays over the first 60% of the pin, then the eight weeks fill. Phones stack them and scrub in place; the weeks fill as the panel scrolls up.
- **Glass timing:** every panel now starts to open as soon as it enters the view (top at 92%), unfolds over ~2 s with a soft ease-out, the frost comes up at once and the text follows after 0.25 s; it opens once and stays open (no replay on re-entry, which had also reset the panel inside the pinned view). The closing bottle rises with it.
- **Verification:** production build and content check passed; every panel fully open while in view at 1440×900 and 390×844; no hidden text after a full scroll; no browser errors on full scroll or direct jumps; no horizontal overflow; frames across the pinned view show the day, then the weeks filling.

## Glass motion seen on screen; evidence intro entrance; closing padding (2026-10-27)

- **Client feedback:** the glass panels looked static; the evidence text on the left needs an entrance; the closing panel's inline padding was uneven.
- **Cause (measured at reading pace):** panels started opening with their top at 92% of the view, and with a fast ease-out most of the growth happened below the fold; they also played only once.
- **Glass now:** opens once its top is at 80% of the view, outline over ~1.8 s with an even ease-out (power1.out), frost over 1.4 s, text after 0.3 s; replays after leaving the view (the panel inside the pinned How-to-take-it view opens once and stays); while scrolling, the outline keeps morphing (drift amplified 1.6×) and the panel drifts ±40px against the page.
- **Evidence intro (`[data-intro]` in motion.js):** when the block's top reaches 75% of the view, the heading rises line by line from a mask, the lead follows line by line, the divider draws in, the further-studies sentence and actions rise; replays after leaving the view; focus completes it; reduced motion shows it settled.
- **Fix found while building:** re-splitting text rebuilt timelines with `kill()`, which left elements frozen in their hidden from-state, so a new `from()` took the hidden state as its end; timelines are now `revert()`ed before rebuilding (intro and the shared text-motion helper).
- **Closing:** even inline padding; the start side adds the width of the bottle's overlap, so the text sits as far from the bottle as from the panel's end (checked at 1440 and 1920).
- **Verification:** production build and content check passed; entrance frames at reading pace; every panel fully open in view; no hidden text on inner pages; no browser errors on full scroll or direct jumps.

## Last three sections differentiated (2026-10-27)

- **Client feedback:** the last three sections (professional band, where to find it, closing) looked alike: each was a glass panel opening.
- **Now one signature per section:** the glass panel stays only where it began, over the professional photograph. Where to find it has no panel: the copy enters line by line (heading from a mask, text, then the action), and the pharmacy photograph sits in an arched frame revealed from the bottom like a curtain while the image settles from a slight zoom. The closing is a typographic invitation on a dark stage: a large heading with two cyan strokes under "Talk it through", and the bottle on a soft light inside four concentric rings that open outward as it rises; the two dashed rings turn slowly in opposite directions as the section scrolls. Copy is unchanged.
- **Behaviour:** both entrances replay when the section comes back into view; reduced motion shows them settled (no clip, no offset). Arabic mirrors the columns.
- **Verification:** production and preview builds and both content checks passed. Screenshots at 1440×900 (EN, AR) and 390×844; rings concentric after the entrance; no browser errors on full scroll or direct jumps (EN, AR); no horizontal overflow; nothing left hidden under reduced motion.

## Formulation scene: steps flow into each other (2026-10-27)

- **Client feedback:** the 3D formulation steps (01–05) did not join smoothly.
- **Cause (frames sampled across the pin):** each chapter played its stage over 70% of its scroll, eased to a full stop, and held still for the rest; the idle life also stopped because it only ran while the stage moved. So every step ended in a frozen frame, the text cut over while nothing moved, and the next stage started from rest. The two chapter cards also cross-faded in the same place with blur, and the fly-through into the lattice had only ~170px of scroll.
- **Now:** one smooth monotone curve (`lib/monotone.js`) turns scroll into scene progress. Each chapter plays its stage, then keeps drifting slowly through the stage's quiet tail while it is read (never below ~17% of the playing speed), so the next text arrives on a moving scene that gathers speed into its stage. The fly-through and the capsule closing get more scroll. The camera path uses the same curve, so it no longer changes speed at its keys. Idle life runs whenever the visitor scrolls through the pin. Text handoff: the outgoing card lifts away in ~0.26s (down when scrolling back), the incoming one follows with number, title, text and actions rising in turn (~0.9s in all); the two never overlap, no blur. Scrub smoothing 1.1s.
- **Verification:** production and preview builds and both content checks passed. 41 frames across the pin at 1440×900 (no frozen frames at any step boundary); per-frame text opacity/offset forwards and backwards; phone 390×844 frames; no browser errors (EN, AR, direct jumps); reduced motion unchanged (no pin, settled scene).
- **Slower (client follow-up, same day):** about a third more scroll per step (desktop pin 420% → 560% of the view, phones 400% → 520%), softer scrub (1.4s), and a calmer text handoff (out ~0.36s, in ~1.2s with number, title, text and actions in turn). Checked: pin lengths, per-frame text handoff (no overlap), no browser errors (EN, AR, direct jumps), both content checks.
- **Capsule chapter slower (client follow-up):** the chapter where the capsule closes around the molecule felt fast. Chapters now have their own scroll lengths: steps 1–4 keep 112% of the view each (phones 104%), the capsule chapter gets 172% (phones 160%), so the pin is 620% (576%). Inside it the molecule's turn ends at 0.86 and the closing runs 0.86–0.99 (body 0.86–0.95, cap 0.9–0.98), about twice the scroll it had; both halves now start and settle gently (smoothstep instead of a fast-start ease) and still enter from outside the frame. The progress rail fills per chapter length; focusing the last chapter's link still lands on it. Checked: chapter 5 frames on desktop and phone, pin lengths, no browser errors (EN, AR, direct jumps), both content checks.
- **Lattice chapters livelier (client follow-up):** the crystal-lattice part felt slow, and the Microcrystalline dust should turn more. The two lattice chapters are shorter (84% of the view each, phones 80%; pin now 564% / 528%). The dust vortex now turns with the scroll as it settles into the lattice (inner rings faster, from the end of Micronized to the lattice forming), and the lattice turns further across Microcrystalline and K-Vie™ (1.9 rad instead of 1.25, idle drift 0.05). Checked: lattice frames (no still stretch), pin lengths, no browser errors (EN, AR, direct jumps), keyboard focus to the last chapter, both content checks.

## First scroll from the hero no longer stalls (2026-10-27)

- **Client feedback:** on first load, scrolling from the hero into the second section caught for a moment.
- **Cause (measured):** the 3D formulation scene started building on the visitor's first scroll. Loading three.js, building the geometry and compiling the shaders ran as one main-thread task (4.8 s with software rendering in the test browser), so the page froze in the middle of that first scroll.
- **Now:** the scene is built in a quiet moment (after the hero entrance, once scrolling has paused for 0.6 s, in idle time), or when the visitor comes within reach of the section if they never pause; the build runs in stages with a painted frame between them; shaders compile in parallel (`compileAsync`, KHR_parallel_shader_compile in Chrome, Edge and Safari), and nothing is drawn until they are ready, so no draw forces a compile on the main thread. Until it is ready the capsule poster shows, as before.
- **Verification:** first-scroll test: no long task while scrolling from the hero (before: one 4.8 s task); the build follows in idle time. The scene is ready and correct after a direct jump to the section, on a phone, with reduced motion (static frame) and without scrolling; frames across the pin unchanged; no browser errors (EN, AR); both content checks. Limit: the test browser renders without a GPU, so stage durations on real hardware were not measured; the remaining heaviest stage (renderer and environment lighting) now only runs while the visitor is not scrolling.

## "Who it was studied in" → "Who it's for" (2026-11-03, client direction, claim accuracy)

- **Client feedback:** the section's claim was wrong. Memowell itself was studied in two populations (85 patients with Alzheimer's disease; 80 patients with post-TBI cognitive impairment). The four groups (MCI, first-degree relative, brain fog and delirium, approaching 65) are where the research may be relevant, not study populations, so "Who it was studied in" and "Each of these has been studied" overclaimed.
- **Copy (Part 4, HOME §4 and WHO IT'S FOR updated):** heading "Who it's for" (matches the nav label, hero action, footer and URL); lead names the two study populations, then "Recognising your situation here is not a diagnosis. It tells you whether that research is relevant to you. What it means for you is a conversation with your doctor."; link "Read about all four" (names its destination). `/who-its-for`: title and heading "Who Memowell® is for", first sentence "Four situations come up repeatedly in research on memory.", meta description rewritten without "studied". Home meta description and the five articles' related-page label updated. No collective claim is made about the four groups (the family-history card has no inflammation source). The heading's accent word is now "for".
- **Verification:** both builds and both content checks passed (copy fidelity against the updated Part 4); no "was studied in" left in content; section at 1440 and 390 and the `/who-its-for` page inspected.
- **Lead rewritten through the Kondor copywriter skill (same day, option 2 chosen):** the first lead read as a disclaimer. New lead: "Four situations come up again and again in research on memory. Find the one closest to yours and read what has been studied in it, in plain language, with sources." The two study populations moved to a small fact line beneath the link ("Clinical studies of Memowell: people with Alzheimer's disease · people with memory problems after a brain injury"), styled like the hero's NPN line. Claim gate: "research on memory" (category), no "studied" attached to the four groups, no disease fear, CTA names its destination. Flags noted for a later pass: "Approaching 65" card ("brain atrophy can begin in mid-life") leans on disease fear; the family-history card's only source is the catalogue.
- **Two cards rewritten (Kondor copywriter pass, client direction, same day):** "Approaching 65" → "Risk rises with age, and the changes behind it can begin in mid-life." (source fact kept, the brain-atrophy image dropped from the home page). "A first-degree relative with Alzheimer's" → "Family history raises the risk. That is not a forecast, just a reason to pay attention earlier." (the unsourced "roughly doubles" figure left the home page; it stays on `/who-its-for` with its catalogue source until a published source is recorded). Both builds and content checks passed; rendered cards verified.

## Home page in plain language for a general audience (2026-11-08)

- **Client direction:** the home page's audience is not medical experts. Everything aimed at healthcare professionals goes to their own page; what is not for a general reader leaves the home page (example given: the Why section's "Read more about memory health" link and DOI line).
- **Removed from home:** the Why section's reading link and DOI; the evidence panel's DOI line and "For healthcare professionals" button; the professional band (doctor photograph and frosted panel). Professionals keep the Science menu entry and the band at the end of the other content pages; the DOIs stay on `/science`, `/science/professionals` and the memory-health article.
- **Rewritten in plain words (claims unchanged):** formulation heading and chapters ("What's inside each capsule"; ground extremely fine, formed into tiny crystals, 40% active compounds, a closer look at AKBA, vegetarian and gluten-free) over the unchanged 3D scenes; Who-it's-for lead and fact line; evidence lead, result, explanation and fact grid ("dummy capsule" for placebo, "a fair test: chance decided…" for randomised, the MMSE explained as a 30-point memory test; the source stays in words: journal and year).
- **Verification:** both builds and copy checks pass (272 sentences); rendered home text scanned for remaining jargon (only the navigation's "For healthcare professionals" and the MCI group name remain, by design); Why, formulation, evidence (desktop and 390px) and the Directions → Where transition inspected.

## The product in the hero (2026-11-08)

- **Client feedback:** the product is introduced too late; it should be seen in the first section.
- **Change:** the official front-view bottle cutout (unaltered, `bottle-360/560.webp`) stands in the hero's product block, below the divider, beside the line "Memowell® is a dietary supplement…", the two actions and the licence line. It sits with the product identification, not beside the question or the answer, so the hero still does not read as question → product as answer (the v5 concern, Kondor rule 7). Desktop: the bottle spans the block's height (10–14rem, capped to 24svh on short laptops); phones: 7.5rem beside the product line, actions and licence full width below. It enters with the rest of the product block; reduced motion and no-JS show it in place. Alt text reuses the approved `/memowell` bottle description.
- **Verification:** both builds and copy checks pass; inspected 1440×900, 1280×720 (whole hero in one screen, licence line ends at 640px) and 390px; entrance plays and settles. A 5px horizontal overflow at 320px comes from a lower section's glass fields and photo and predates this change. Fixed the same day: the Where photo's entrance starts at scale 1.18 inside a clip-path frame, and clip-path does not stop a transform widening the page; `.h-where` now clips horizontally (`overflow-x: clip`). Scrolling the whole home page at 320, 360 and 390px shows no horizontal overflow at any point; the other nine main routes were already clear.

## "How to take it" redesigned: a day in three doses (2026-11-08)

- **Client feedback:** the plate animation (capsules dropping onto plates under a travelling sun) is not liked; remove it, and use neither capsules nor plates in this section. Update the section's content from the November product document.
- **Content (Part 4, HOME §6; mirrored on `/memowell` directions and `/science/professionals` administration):** "One capsule **after** each of your three main meals" with the document's three times of day — Morning · Noon · Evening, "One capsule, after breakfast / lunch / dinner"; the food sentence stays; the eight-week panel adds "Kondor Pharma recommends a course of at least 24 weeks." (document, mechanism section). Eight weeks as the judgement period stays by the client's ruling; the document's "two to three weeks", "continue to prevent progression" and "longer use is never harmful" are not published (Part 5).
- **Design:** the sun, arc, plates and capsules are retired, and so is the desktop pin. The dose row is typographic: one line across the day with the three times of day (Morning · Noon · Evening) standing on it in the display face, a royal tick on the line under each, and the dose note beneath. A first pass with three capsule cells was rejected during review (no capsule imagery either). Desktop keeps the one-view layout: the day left (7 of 12 columns), the eight-week panel right (5). Phones stack them.
- **Motion (scrubbed in place, GSAP):** the line draws across the day (right to left in RTL) and as it passes each dose the time, tick and note rise; the eight week segments fill as the panel scrolls up at every width. Nothing is pinned, so the section reads immediately and scroll friction is gone. Reduced motion and no-JS show the complete row and filled weeks.
- **Verification:** production and preview builds and both copy checks pass (276 sentences). Inspected 1440×900 mid-scroll and settled, reduced motion (complete row), 390px (three times across, notes on two lines, panel below) and the Arabic preview for line direction; no overflow at 320/390/1280 and no console errors. The former `data-pin-scene` hook is removed with the pin; the glass controller falls back to its unpinned behaviour.


## Why memory changes: rebalanced (2026-11-09)

Feedback: the copy under the photo's side left a large empty space (a tall portrait photo beside short text).

- **Layout:** the heading stays across the top; below it the copy takes the start half and is centred against a landscape (4:3) photograph in the end half, so the two columns end together. Phones: heading, copy, photo as before.
- **Motion (scrubbed):** the photograph opens like a curtain from the copy's side toward the far edge (RTL mirrored) while it settles from 1.15; the three moments families notice first (forgetting names, losing the thread of a conversation, repeating a question) get a light cyan highlight drawn under them one after another as the paragraph is read. Reduced motion and no-JS: open photo, full highlights. Copy unchanged.
- **Text motion (same day):** the context line and the two heading lines rise from a mask (motion.js); the paragraph now arrives line by line from a mask (was one fade) and replays when it is reached again; the three moments are highlighted in turn; the closing sentence brightens word by word as it is read. Lines and words only.

## Footer: text motion (2026-11-09)

Request: give the footer's text motion. On every page, once the footer scrolls in: the slogan's two lines rise word by word from a mask (LIVE WELL, then STAY WELL a beat later); the Memowell logo slides in; each column's label, links and product line step up in turn, column after column; in the base, the Kondor logo rises, the disclaimer arrives line by line and the last line follows. Words and lines only (never letters); links move whole and only fade, so they stay focusable. It is one quick sequence (about 1.2 s) that starts as soon as the footer’s top is in view (88%) and resets when the footer is left upward, so it plays again next time. (Two earlier versions: played once at the footer’s edge, so a fast scroll showed it settled; then waited for the scroll to rest, which with smooth scrolling left the footer empty for too long — both client reports.); reduced motion and no-JS show the footer as is. Implemented in `motion.js` (site-wide).

## Closing: the label rises — the pinned finale (2026-11-10)

Request: when the bottle comes up it should come fully out, whole; the section should have far stronger, more professional motion and a better design — a wow moment.

- **Scene contract.** *Reason:* the last section is the product's moment and the invitation to talk to a doctor; the label's own blue rising to meet the bottle makes the identity the stage, not a card. *Before:* the white stage with the label's blue low at the foot (a wide dome, parallel to the arch on Where's foot), the bottle hidden behind its crest. *Transformation (pinned ≈1.8 screens, 1.6 on phones, scrubbed):* sunrise — the dome rises and the bottle climbs out from behind the crest, clipped at the crest, until it stands whole on the white; a beat; flood — the dome swells until the blue fills the screen while the bottle glides to its place and grows, the white label shape blooms behind it, the cyan shape swings over that, the stripe field sweeps in, a soft cyan light appears under it; the invitation — heading lines from a mask, the two strokes under "Talk it through", text line by line, the button; a short hold, then the pin releases into the footer. *Resolved:* full blue stage; desktop — bottle (up to 19rem wide, capped at 30svh) over the two shapes on the start half, the invitation on the end half; phones — bottle above, invitation centred beneath. Reverse scroll undoes it; direct entry lands at the start of the scene. *Adaptations:* reduced motion and no-JS show the resolved frame (the CSS) and drop the arch on Where's foot (the closing is then all blue). Copy unchanged; the bottle is the unaltered cutout.
- **Geometry:** the dome is `ellipse(rx ry at 50% cy)` in pixels — rx 92% W (150% on phones) → 150% W, ry 70% H → 160% H, crest 82% H → a stop where the whole bottle at its sunrise size clears the header (50–74% H) → off the top; the bottle's clip is `inset` at the crest in its own unscaled pixels; one render writes dome, bottle transform and clip from p. The timeline's other parts (shapes, stripes, light, reflection, text) sit on the same scrubbed timeline. Text in lines only.
- **Pattern moved into the layers behind the bottle (2026-11-10, client: the corner stripe field was loud and pointless; then: put the pattern behind the product, in the shape layers, creatively).** The corner field is gone. Behind the bottle, back to front: the white shape; a cyan stripe blob (brand cyan, 85%, fine stripes 3 on 8 units) over its upper far side and rising out above it — in front of the white, because the white bottle on the white shape had no contrast (client report, same day); a navy stripe blob (40%) low on the near side, printed on the white and slipping out from under the cyan; the cyan shape; the bottle. In the flood the layers build up in that order. RTL mirrors the offsets.
- **White shape as glass (2026-11-10, client; recipe from the Bextudio Figma card, node 22877:10373):** a pane clipped to the label blob with backdrop blur 9.879px and a white wash at 122.79° from 40% (at 8.95%) to 1% (at 114%), and a solid white hairline rim (1.2px; 0.395px on the 178px card) blended with overlay. The blue and the cyan light behind read through it; the stripes and the cyan shape stay in front.
- **Retired:** the dome-with-copy composition and the bottle standing half on the white. The bottle's mirrored reflection was removed the same day because its faded tail showed at the foot of the section as a ghost of the product when the footer was in view; restored at the client's request as it was (fading over 55% of the bottle's height, 36% on phones); it now fades out (scrubbed) as the footer comes up after the pin, so the cut-off tail no longer shows above the footer while the closing frame keeps the full reflection.
- **Second pass (same day, client report: a screen of white before the scene, and a rectangular shadow frame round the bottle):** the sunrise moved out of the pin into the approach. As the section comes in from below (scrubbed, no pin), the dome stands in the lower half of the stage and lifts a little, and the bottle climbs out from behind the crest as soon as the crest is on screen, standing whole when the section fills the screen; the pin (≈1.4 screens, 1.2 on phones) then holds beat → flood → invitation. No empty screen on the way in. The bottle's drop shadow is light and close on the white (a heavy one read as a grey box there) and deepens as the blue floods in. The climb bottle is 60% of its final size (80% on phones). Third pass (client: the white above is too tall): once the bottle is out and standing (80% of the approach), the blue keeps rising behind it to a cap at 30% of the height, so the pin starts with the bottle whole in front of the blue and only a short white cap above; the crest no longer has a half-height floor.

## Closing full screen, larger bottle; cyan shape lower (2026-11-09)

- **Closing:** at least one full screen tall (min-height 100svh), so nothing of the section above shows once the visitor is on it; the dome fills whatever the bottle leaves and centres the invitation. The bottle is larger: up to 20rem wide (was 14), capped at 27% of the screen height so the invitation still fits. The arch on Where's foot follows the taller dome automatically (measured).
- **How to take it:** the cyan shape sits lower behind the bottle: offset −30% (was −36%, where its edge ran along the navy shape's edge; −20% was tried and stood out below the bottle). At −30% it ends above the bottle's base and keeps clear of the navy edge (checked at 2000, 1280, 390).

## Where: taller, and its foot follows the closing arch (2026-11-09)

- **Height:** min-height clamp(44rem, max(100svh, 50vw), 70rem) — on wide screens the section grows with the width, so the photograph and the wave have room (it read short at 2000 px).
- **Parallel curves:** the white band holding the closing bottle had a curved foot (the dome) and a straight top. The foot of Where is now cut by the same ellipse as the dome (its width share 92% / 150% on phones and its height, measured by the script), so the band runs between two parallel arches, rising at the centre where the bottle stands; the opposite (mirrored) arch was rejected because it would pinch the band exactly at the bottle. The cut is a paper-coloured cap over the section's foot; the section's bottom padding grows by the arch's rise so the copy and button keep their room.

## Closing: the label rises (2026-11-09)

Request: change the closing composition (it repeated the How to take it stage: bottle in front of a blob, side by side with the copy). Also: the Kondor Pharma logo in the footer must not be green.

- **Composition:** no card and no blob. The closing is a wide dome in the brand gradient rising from the foot of the page (full width; an ellipse whose crown is the section's top centre). The bottle stands on the crown, centred: its lower fifth sits behind the dome, so it stands half on the white and half on the blue. The invitation (heading, text, Contact us) is centred beneath it on the blue; a faint stripe field of the label's pattern sits along the crown under the bottle.
- **Motion (scrubbed):** the dome comes up from below — its crown rises and widens (ellipse 55% → 100% wide, 70% → 100% tall) — and the bottle rises from behind its edge like a sunrise (70% → 0, −6° → 0), straightening as it stands; reverse scroll sets it again. The copy keeps its intro entrance. Reduced motion and no-JS: the resolved composition.
- **Phones:** a flatter dome (ellipse 150%) so the heading clears the curve; the bottle 8.5 rem wide.
- **Footer logo:** the Kondor Pharma logo in the footer is now one-colour white (`kondor-pharma-logo-mono-white.png`, the same artwork with its green leaf and "PHARMA" set to white); the full-colour files are untouched.

## Two overlapping blues; no small drops (2026-11-09)

Client: there are no small bubbles in the visual identity; use two of the label's shapes in the brand's light and dark blue, overlapping (catalogue product pages: the bottle in front of a cyan shape laid over the navy one).

- **How to take it stage:** the large navy shape (brand gradient, no stripes) behind; a cyan shape (new `cyan` tone of `Blob.astro`: #5ECFD9 → #06B2C8), about 83% of its size, turned −24° and set a little low behind the bottle so it shows on both sides of it; the bottle in front. Motion: the navy shape grows from behind, the cyan one swings in over it (0.3 → 1, 40° → 0), then the bottle rises onto them.
- **Drops removed site-wide:** `Blob.astro` no longer draws the satellite drops by default (page heads, closing, stage), and the hero's two drops are removed with their CSS. The stripe blob stays where it was (hero), since the stripes are the label's pattern.

## How to take it: the bottle at the moment of use (2026-11-09)

Request: the product appeared only at the start and end of the home page; show it in a middle section. Chosen with the user (option 1 of 2): How to take it. Second pass the same day: the product should draw more attention, take about half the section and appear with motion.

- **Strategy:** the product where it has its real role — the thing taken three times a day — and away from the research result (a bottle beside the Alzheimer's figure would read as "this product produces this result", the concern kept in the hero). Rhythm: hero (bottle), the moment of use (bottle, large), closing (bottle on the white label mark).
- **UI:** desktop — the start half of the section is the product stage: the official front-view cutout (unaltered, `bottle-560/820/895.webp`, up to 18 rem wide) stands in front of the label's blue blob (brand tone of `Blob.astro`: blue gradient, cyan stripe blob, drops), across the heading and the day row; the heading and Morning · Noon · Evening stand in the end half; the eight-week course follows below as before. Phones: heading, then the stage (about half a screen tall), then the day. Decorative (`alt=""`); the hero carries the bottle's description. No new copy; no capsule or plate imagery. The closing uses the white mark on the gradient; here it is the blue mark on white, the label's own colours.
- **Motion (scrubbed, scroll-triggered):** as the stage comes in, the blue blob grows from behind (0.45 → 1, a slight turn) and the bottle rises onto it from below, straightening as it lands (38% → 0, 0.82 → 1, −9° → 0, a small overshoot); it settles before the stage is centred; reverse scroll takes it back down. The day row keeps its own line-drawing scene. Reduced motion and no-JS: the resolved composition.

## Evidence: the brand pattern in the result (2026-11-09)

Request: use the brand pattern creatively in this section's UI.

- **The result in the label's pattern:** the gap between the Memowell line and the dummy-capsule line — the 3.11-point difference itself — is filled with the label's diagonal cyan stripes (-38°, 4 px bars on 11 px), fading in from the axis. It grows with the Memowell line as the chart scrolls in (the same `--rise` value), so the difference is literally drawn in Memowell's pattern. RTL mirrors the stripe angle and the fade. The dummy-capsule label, which sits inside the striped gap, gets a navy chip so it stays readable.
- **Stripe blob removed (client, same day):** the large stripe blob behind the chart did not work and is gone; the pattern now lives only in the result's gap.
- Copy, chart geometry and claims unchanged.

## Hero: the film gathers into the label (2026-11-08, replaces "The label opens into the film")

Request: before any scroll the film should fill the screen as in the earlier version; once it has played and the visitor scrolls, it should turn into the new label form.

- **Before (arrival):** the film fills the whole hero behind the copy; a navy shade from the copy's side (from below on phones) keeps the question, answer, bottle, actions and licence line readable over it. The text performance plays over the film as before. Nothing is hidden: the actions and product are reachable at once.
- **Transformation (scrubbed, hero pinned for ~0.95 screen, 0.8 on phones):** the film's box shrinks from the whole hero to the blob's box on the far side while its outline turns from the full rectangle into the label blob (the same ten cubics, segment for segment); the shade lifts with it; the stripe blob and the two drops arrive (scale 0.6 → 1, slight overshoot) in the second half; the scroll cue leaves. A beat of the settled label, then the pin releases into Why.
- **Resolved:** the v3 composition — the film inside the deep-blue blob, stripe blob behind, drops beside, copy on the gradient.
- **The film's end:** it plays once and holds its last frame; when it ends the scroll cue starts running (a cyan bar travelling down the cue), pointing to the next step. Scroll is never locked: scrolling during the film simply gathers it while it keeps playing in the blob.
- **Continuity:** reverse scroll opens the film back to full screen; direct entry below the hero lands past the pin with the label settled. Resize and font load re-measure both boxes.
- **Reduced motion and no-JS:** the label composition, unpinned (the film does not start under reduced motion; its poster is the last frame).
- The previous scene (the blob opening into a centred landscape frame while the copy left) is retired.
- **Verification:** both builds and both copy checks pass. Driven by wheel in a browser at 1280×800 (EN, AR) and 390×844: arrival frame full screen (1280×800; phone the whole hero) with the copy readable on the shade; the cue runs once the film ends; mid frames show the frame gathering with the shade still under the copy (shade lifts as the cube of progress); settled label 768×672; reverse scroll returns to full screen; reduced motion shows the label directly; no horizontal overflow; no console errors.

## The label opens into the film (2026-11-08)

Request: the hero's blob should open with motion and become a landscape video.

- **Reason:** the hero's first frame is the catalogue's photo-in-a-blob (identity); the film behind it is the brand's own story. Opening the label into the full film makes the identity mark the way in to the story, instead of a cut between a logo-shaped window and a video. It is the home page's signature scene; the sections after it hold the reading rhythm (Why, formulation, evidence).
- **Before:** desktop — question, answer and product block on the left seven columns; the deep-blue blob with the film (object-fit cover, 62% focus) on the right 60%, the cyan stripe blob behind it, two drops; the pause control bottom-right. Phone — the mark across the top 48vh, the copy below.
- **Transformation (scrubbed over ~1.1 screens, 0.9 on phones, hero pinned):** 0–42%: the copy column rises 40px and fades (autoAlpha, so its links leave the page); 0–30%: stripe blob, drops and the scroll cue fade. 6–92%: the film's box travels from the blob's box to a landscape 16:9 frame as wide as the content column and centred under the header, while the clip outline morphs segment for segment from the blob (split into ten cubics) to a rounded rectangle whose radii stay 22px (14px on phones) in pixel terms at every size; both from one progress value with power2.inOut. 92–100%: a beat of the open frame, then the pin releases into Why.
- **Resolved:** the whole film, landscape, no crop, the pause control over its lower right corner; the brand gradient around it.
- **Continuity:** scrub, so reverse scroll closes the label; direct anchor entry below the hero lands past the pin with the copy restored (ScrollTrigger resolves the progress). Fonts, resize and orientation re-measure both boxes (`onRefreshInit`). The generic blob morph no longer drives the hero clip (its `data-blob-main` is removed); the stripe blob keeps its slow morph/slide and fades in the scene.
- **Interaction:** the two actions and the licence line are readable and reachable at the top of the page before any scroll; the video toggle stays fixed in the stage throughout. Focusing hero content during the scene is not possible once it is hidden (visibility), which is the point: nothing invisible is focusable.
- **Adaptations:** reduced motion and no-JS — resting composition, unpinned; the ten-cubic blob is the same shape as before. Phones run the same scene with the shorter travel. The 3D section's own pin follows the hero's (refreshPriority 3 > 2).
- **Verification:** production and preview builds and both copy checks pass. Driven by wheel in a browser at 1280×800 (EN and AR), 390×844: resting frame identical to before (film box 768×672 at rest, no class applied at progress 0), mid-frames show the blob opening while the copy fades, resolved frame 1194×672 under the header (phone: 350×197 inside the gutters), release into Why, reverse scroll restores the hero exactly; no console errors. Not measured: frame rate on real hardware; the test browser has no GPU.

## Formulation: no capsule, the story ends on AKBA (2026-11-09)

Request (client): remove the capsule. Chosen with the user: the fifth chapter goes too.

- **Story:** four chapters — Ground extremely fine · Formed into tiny crystals · 40% active compounds · A closer look: AKBA. The scene ends on AKBA: the molecule builds out of the incoming crystal, then makes one full turn with the scroll and holds while the last chapter (with "More about what's inside") is read; the pin then releases. The 3D capsule, the dust condensing into it, the halves' telescoping close, the rim flash and the glint are gone; the glow stays blue.
- **Mechanics:** the scene's progress stops at `SCENE_END` (0.84): AKBA built by 0.78, one full turn by 0.84. The chapter scroll is [112, 84, 84, 160] % of the view on desktop and [104, 80, 80, 148] on phones (the AKBA chapter has the room the capsule chapter had). The static / reduced-motion frame is the turned molecule. The capsule builders stay in `formulation-3d.js`, unused.
- **Poster / no-WebGL fallback:** the closed-capsule SVG is replaced by a sketch of AKBA's five fused rings (white bonds, cyan oxygens) on the same halo. With JS the sketch no longer shows while the scene loads (it flashed before the dust on every visit, client report); only the halo holds the place, and the sketch appears only without JS or when the scene fails (`.no-3d`).
- **Copy:** chapter 5 ("Vegetarian and gluten-free — Each bottle holds 90 vegetarian capsules.") is removed from the home page and from Part 4 of the copy deck; the facts stay on `/memowell` and `/science/professionals`. The section heading is now "What's inside Memowell" (client, same day; was "What's inside each capsule"); the `/memowell` composition heading ("What is in it") and the summary card's first row follow it.
- **Verification:** both builds and both copy checks pass. Walked through the pin by wheel at 1280×800 and 390×844 (software WebGL): chapters advance 01 → 04 and the pin ends on the turned AKBA with the action; no capsule appears; reduced motion shows the four chapters beside the turned molecule; with WebGL disabled the ring sketch shows; no console errors.

## Formulation: the dust keeps turning (2026-11-09)

Question (client): when we stop scrolling the particles stand still — shouldn't they keep turning?

- **Before:** ambient life advanced only while the visitor scrolled and settled ~1.5 s after, a deliberate choice for WCAG 2.2.2 (content that moves on its own for more than five seconds needs a way to pause it).
- **Now:** the ambient motion (the dust's turn, drift, float) runs continuously while the scene is on screen; the scroll still drives the story on top of it. To keep 2.2.2, the scene has its own pause / play control (same look as the hero film's, bottom-end corner on desktop, top-end under the header on phones), shown only while the 3D scene runs with motion. Paused, the ambient motion settles and idle frames stop being redrawn; the scroll still moves the story. Off screen or in a hidden tab nothing is drawn. Reduced motion: unchanged (static frame, no control).
- **Verification:** both builds and copy checks pass. In a browser (software WebGL), with no scrolling, two frames 4 s apart: 52,762 pixels changed on desktop (the dust turns on its own); after Pause, 28 of 256,000 (noise); label and aria-pressed switch Pause animation ↔ Play animation; phone the same; reduced motion: still frame and no control; no console errors.
- **New interface strings** (not in the copy deck; for agency approval and translation, also editable in the CMS under interface text): "Pause animation", "Play animation".

- **Five-second motion (client decision, 2026-11-09, supersedes the two bullets around this one):** the ambient motion now runs while the visitor scrolls and for five seconds after — full speed for 4 s after the last scroll (or after the scene comes into view), then a smooth ease to rest over the fifth second; scrolling again starts it again. Nothing moves on its own for more than five seconds, so the scene meets WCAG 2.2.2 without a pause control, and the conformance gap noted below is closed. Verified in a browser at 1280×800 by sampling every 0.5 s after a small scroll: the dust moves while the page's smooth scroll settles (~1.5 s) and for the five seconds after, eases out, and shows zero change from then on; phone the same; at rest before the scroll, zero change.
- **Pause control removed (client decision, 2026-11-09):** the client does not want the button; it is removed with its two interface strings. The dust keeps turning continuously while the scene is on screen. Known consequence, recorded for the handoff: without a pause mechanism, this continuous motion (longer than five seconds, beside the reading text) does not meet WCAG 2.2.2 Pause, Stop, Hide. Mitigations kept: visitors with reduced motion set in their system get the still frame; nothing is drawn off screen or in a hidden tab.

## Formulation: open on the turning dust (2026-11-09)

Request (client): remove the coarse granules at the start of the formulation scene and start from the particles that turn.

- **Change:** chapter 1 ("Ground extremely fine") now opens on the fine dust already turning in its slow vortex; the low-poly granules and their break-up are gone. The dust is born from the first frame, keeps turning with time, and its turn builds with the scroll through chapters 1–2 as it settles into the lattice. The camera's first two keys now frame the whole vortex a little from above (pulled back from 7.4 to 10.2 units) instead of moving in on the granules, so the disc sits inside the frame and its turn reads.
- **Verification:** both builds and copy checks pass; rendered in a browser (software WebGL) at 1280×800 and 390×844: the chapter opens on the turning dust, no granules; chapters 2–3 (lattice, 40%) unchanged; no console errors. Chapters 2–5 and all copy are unchanged.
- **Reduced motion / no WebGL:** unchanged behaviour (static frame / SVG poster).

## Where to find it: the label's wave (2026-11-08, second pass)

Feedback on the first pass (photo in a blob opening from the bottle, thin outline, small drops): the thin line and the little circles have no tie to the Memowell identity; use the shapes more creatively, for example a shape-driven transition from the section above into this one.

- **Idea:** the section boundary is the label's shape. Scrolling down from "How to take it", a large wave in the label's blue (bright blue → navy → deep navy) with a cyan rim rises over the end of the white section above and floods the screen; then it draws back toward the copy and its curved edge uncovers the pharmacy photograph — the catalogue's person pages, where a photograph and a navy blob share one organic edge with the stripe blob riding the corner. Only identity shapes: the blue blob, the cyan second blob (rim) and the stripe pattern. The outline and the drops are retired.
- **Before / transformation / resolved:** before — white "How to take it" ends; the wave is below. Flood (first half of the scroll): the rim leads, the blue follows, the crest swells as it rises and stands up to ~24vh above the section top over the previous section's bottom padding (no content there). Part (second half, wide screens): the far edge draws back from beyond the page to a curve that runs from ~53% across at the top, bows out to ~63%, and sweeps back to 40% at the bottom; the cyan rim trails as a band along that edge; the stripe blob rides the corner where crest meets edge, tucked behind the blue. The photograph settles from 1.18 to 1. Resolved: copy in white on the blue (start side), the pharmacy on the end side behind the curved edge.
- **Phones:** the wave floods the section (no part beat); the photograph follows the copy under a curved top edge, rising into place with the stripe blob at its top corner.
- **Implementation:** one progress value draws both wave paths in pixels each frame (`home-scenes.js`), so the curves keep their proportions at any size; RTL draws x from the other edge. Scrubbed with scroll, reverse undoes it. Reduced motion, no-JS and first paint show the resting state (no-JS uses a stretched 1000-unit outline of it).
- **Copy:** unchanged; white on the blue, button reversed (light).
- **Copy clearance (fix, 2026-11-09):** the edge was laid out in shares of the full width while the copy sits in the centred content column, so on wide screens (≈1600 px and up) the text ran under the cyan band. The script now samples the resolved edge across the copy's height and pushes the whole edge toward the far side until it clears the copy by at least 3 rem (or 3.5% of the width).
- **Edge and photograph on wide screens (fix, 2026-11-09):** pushing the edge clear of the copy carried its bow over the client at 2000 px. The bow toward the photograph is now scaled down with the width (×1000/W, min 0.4) before the copy clearance is applied, and the photograph's box starts where the edge stands at head height (≈40% down), so the whole picture — client and pharmacist — sits beside the wave.
- **Photograph placement:** the photograph is anchored to the outer edge (80% of its layer) and fades into the pharmacy's own light toward the wave, so both people stay clear of the wave's edge in LTR and RTL; its top is a soft wave. It stays hidden under the wave until the wave covers the section, so it is first seen as the edge uncovers it.
- **Verification:** both builds and both copy checks pass. Scrolled by wheel at 1280, 1440, 390 and 320 and in Arabic: frames before the wave, rim leading, blue flooding over the previous section, edge drawing back, resolved; reverse scroll returns the wave below; reduced motion shows the resting state; no horizontal overflow; no console errors.
- **Note:** the photograph remains illustrative and still needs client approval (README).

- **Stripe blob removed (2026-11-10, client):** the cyan stripe blob that rode the corner where the wave's crest meets its edge is gone; the wave keeps its cyan rim.

## Evidence and How to take it, each with its own idea (2026-11-08)

Request: the two sections had been built from the same template (a coloured blob panel with a stripe field in its top corner) and read as copies of each other; make each one its own, more creative design.

- **Diagnosis (design diversity):** same premise (a framed card beside the copy), same surface (clip-path blob), same texture (corner stripes), same motion family (outline morph). Swapping colours would not fix it; each section needed its own figure, taken from what the section has to say.
- **Evidence — "the measured gap".** Source: the catalogue's results page draws the MMSE result as a chart with a "3.11-unit difference" between Memowell and placebo, on its navy divider ground. The home version makes that chart plain: the section is full-bleed navy (brand gradient; no panel, no frame), and on the right two lines stand for the two groups after six months — the dummy-capsule line dashed and quiet, the Memowell line white — with a cyan bracket between them and the figure 3.11 beside it. Only the difference is drawn: no axis values and no baseline scores (the published sentence is about the difference). Motion (scrubbed, GSAP): the Memowell line rises from the other line to its place, the bracket grows with it, and the figure counts 0.00 → 3.11; one value drives all three. The four study facts run as one row under a hairline across the full width; the source follows. The chart is decorative (`aria-hidden`); the result sentence carries it for screen readers. Labels "Memowell" and "Dummy capsule" use the approved wording. Reduced motion and no-JS show the resolved chart.
- **How to take it — "one day, then the course".** The day row (Morning · Noon · Evening on one line) moves to the right of the heading, and beneath it the same three doses appear at the scale of the course: a calendar of eight weeks × seven days in which every day is a row of three pips (the day's doses), 168 in all. As the calendar scrolls in it fills dose by dose, week after week; each week is a step along the identity's colours from cyan through bright blue to deep navy, so the brand gradient is the progress itself. "Give it eight weeks", its two sentences and the directions link sit to its left. No panel, no stripes, no capsule or plate imagery. One custom property paints all 168 pips. Reduced motion and no-JS: a full calendar.
- **Retired:** the blob panels (`.blob-panel`, `fitBlobPanels`) and the eight-segment week bar.
- **Rhythm:** hero (navy) → why (white) → formulation (navy) → who (white) → evidence (navy) → how to take it (white) → where → closing (navy).

## Formulation stage without the stripe field (2026-11-08)

- **Request:** remove the line pattern added to the motion (formulation) section in Version 3.
- **Change:** `.h-form__pin.aurora::before { content: none }` — the stripe field is off on the 3D stage only; the gradient and the scene stay. The field remains on the other `.aurora` surfaces (article head, product summary, professionals side, science honesty panel) until asked otherwise.

## Version 3: "the label, in motion" — visual and UI redesign from the catalogue (2026-11-08)

- **Client feedback:** the site's visual direction is not liked. Use only the colours and gradient of the product's visual identity, and use the blue organic shapes from the product and the catalogue creatively, including in motion. The Memowell catalogue (46 pp.) was supplied as the pattern.
- **Identity read from the catalogue (sampled):** one blue family — deep navy #282764, navy #243677, blue #1A428A, bright blue #124A95 — with cyan #06B2C8 and the pale stripe #5ECFD9; white / #F3F6FB paper for reading pages. The signature gradient runs bright blue → deep navy, left to right (every divider page, the cover blob). Recurring shapes: a large soft blob bleeding off one edge, often with a photograph cut out of it; one deep-blue blob with a cyan diagonal-stripe blob tucked behind and two small satellite drops; stripe fields as corner texture; navy icon discs on a cyan ring. Not in the identity, and retired: electric violet #4C63FF, ice #F4F6FF, cream/amber, the midnight aurora with grain, and the frosted glass panels.
- **Direction (design-diversity pass):** considered (A) a flat white editorial site with blue type only (loses the identity's shapes), (B) a full dark-gradient site in the catalogue's divider style (too heavy for 20px reading for older readers), (C) **chosen: the label's own vocabulary as the site's grammar** — blobs are the surfaces, stripe fields the texture, the brand gradient the dark ground, and the blobs move (morph between two outlines, the stripe blob slides against the main one, drops drift) as the scroll mechanism. Reading sections stay on white/paper with navy ink; dark stages carry the gradient. No glass, no violet, no warm tones.
- **Tokens (`global.css`):** `--paper/--paper-2/--sky/--sky-deep`, `--navy-deep/--navy/--blue/--blue-bright`, `--cyan/--cyan-stripe/--cyan-soft`, `--ink/--ink-soft`, `--brand-gradient` (90°) and `--brand-gradient-diag` (118°). Old names (`--royal`, `--midnight`, `--ice`, `--electric`, `--cream`…) stay as aliases inside the new family so nothing falls back to a wrong colour. Contrast: white on every blue ≥ 8.6:1; `--blue` on paper 8.9:1; cyan is decorative or large text on dark (4.4–5.3:1).
- **Primitives:** `components/Blob.astro` (brand / white / light tones) draws the label mark for the site; `Stripes.astro` stays as the stripe texture. `Glass.astro` and `glass-shapes.js` are retired (any remaining use renders as a plain surface); the glass controller in `motion.js` finds nothing and is inert.
- **Home:** hero = brand-gradient stage; the family film lives inside the deep-blue blob (clip-path) with the stripe blob behind and two cyan drops (the catalogue cover). Why: blue-bright accent word on white. Formulation: gradient stage; 3D scene re-tuned to the blue family (cool key, cyan rim, blue-white dust, cyan for the 40% crystals, cyan oxygens). Evidence: pale stage, the result inside the label blob. How to take it: eight-week card = sky blob with stripe edge. These two text panels are not a stretched unit blob — on a tall panel stretched curves reach into the copy (seen live at 1280 and on phones: the eyebrow and last lines were cut). Their outline is drawn in pixels by `fitBlobPanels` (home-scenes.js) from the panel's own size and inner padding: four unequal corners carry the organic weight, each corner's vertical reach capped so its curve clears the padding box, long edges bowed in ≤14px; a second variation feeds the morph; re-fits on resize/font load; no-JS keeps an uneven border-radius. Checked by testing every text box corner against the clip path at 320/390/900/1024/1280 and in Arabic: zero cuts. Closing: gradient stage, the white label mark opens behind the bottle. Section scrims and shadows moved to navy-based rgba.
- **Inner pages:** `PageHead` = gradient stage with the white mark at low opacity (hidden when a media slot is present); dark cards (`.step:first-child`, `.study:nth-child(2)`, `.market:first-child`, table heads, pro band) use the gradient; number gradients blue→cyan; tints `--sky`/`--cyan-soft`; the cautions highlight is cyan-tinted instead of amber. Footer base = gradient; slogan second line cyan.
- **Motion (GSAP, scrubbed):** every `[data-blob-main]/[data-blob-stripe]` morphs between `d` and `data-alt` across its section's travel; stripe blobs slide a few percent against the main blob; drops drift counter to scroll. Closing: the mark grows from behind the bottle as the bottle rises; replays on return. Reduced motion: resting shapes. Removed with the glass: field drift, panel open/drift/float, closing rings and light.
- **Verification:** production and preview builds and both copy checks pass (276 sentences). Inspected: hero 1440 / 390, product head, footer, full home contact sheet, evidence, how-to-take-it, closing (1440 and 390), science and who-it's-for pages, Arabic preview (hero and evidence, RTL). No horizontal overflow on nine routes at 320 / 390 / 1280; blob morph confirmed running; no console errors. Not verified: a person's reaction to the new look; FR/AR translated pages beyond the English-fallback layout.

## Home copy swap: with your doctor / where to find it (2026-11-11, client)

- **Section 8 now carries the client's "With your doctor" copy**, beside the pharmacy photograph that suits it (pharmacist and customer, bottle on the counter): eyebrow "With your doctor" (cyan, letter-spaced capitals on the blue), heading "Start the conversation with your doctor", the paragraph, three points marked with the label's slanted cyan stripe (not dots), the "Information for doctors" button (→ `/science/professionals`), and a white note card "Check in every 6 months · MMSE and CBC with your doctor" (a pulse icon in a cyan-tint disc) on the photograph's lower edge, just past the wave's rim; on phones it overlaps the photograph's foot. The wave, the photograph and their motion are unchanged; the points and button rise after the paragraph.
- **The closing now carries the former section 8 copy:** "Where to find Memowell" (accent strokes under "Where to find"), the availability sentence and "Check your country". The finale scene is unchanged. The former closing copy ("Talk it through with your doctor or pharmacist") is retired from the home page.

- **Who it's for — glass-card rail tried and withdrawn (2026-11-11, client):** a horizontal rail of glass-framed cards (pinned on desktop) was built and rejected; the section is back to the contact-sheet/focus story as it was.

## Science is the professional section (2026-11-21, client)

- The plain-language science page is retired: the general audience gets its evidence on the home page (What the research found) and the summary PDF. `/science` now serves the professional page (same copy, no breadcrumb), case reports move to `/science/case-reports`, and the old `/science/professionals` addresses redirect. The Science menu item has no dropdown. Home, footer and article links that pointed to the plain-language page now point to the home evidence section (`/#evidence`); links for doctors point to `/science`.

## Trial chart on the professional page (2026-11-22, client)

- DEC-05 (no chart of study results, because only between-group differences were supplied) is superseded: the client's product document carries two box plots (CDR-SOB and MMSE change from baseline, placebo vs K-Vie™, the trial of 85). They are redrawn in `src/components/TrialChart.astro` as inline SVG under "What the studies showed": two panels, one y-axis each, placebo `#2f5fc4` and K-Vie™ `#06b2c8` (validated: lightness band, CVD and normal-vision separation; the cyan's contrast is relieved by direct labels and a table view), native tooltips per group, a `<details>` table of the values and a note that they are read from the client's chart. Single column under 40rem.

## Why section photograph remade (2026-11-21, client)

- The client found the research-bench photo poor and asked for a branded image made with the Kondor studio tools and Higgsfield, with the product visible on the shelves behind. Generated on Seedream 5.0 Pro (2k, 4:3) per the Kondor image-model rule, the doctor bound through her element's training media (the `@dr` element placeholder is not confirmed for this model); a second researcher cast distinctly (K4.9: equal agency, calm, credible, no hero doctor). The product element's media was not reachable from this workspace, so the registry's fallback applied: the master bottle file was uploaded as a reference for the scene, and the official front cutout was then composited over the generated bottle with `scripts/prepare-photo.mjs` (`BOTTLE="1135,756,200"`, tone 0.98/0.95, new `BOTTLE_BLUR=2.4` to sit in the background's depth of field) — the site keeps its rule that the bottle is never generated. Landscape 4:3 (was a 4:5 crop), focus 50% 40%. Two generated variants kept in the scratch folder; the first chosen (bottle better placed on the shelf top).
- **Second pass (client: bottle too large and too sharp):** the generated bottle is painted out with a wall patch interpolated from the wall on either side, then the official cutout is composited at 172 px (~10% of frame height) with `BOTTLE_BLUR=4.5` and tone 0.97/0.9, so it sits in the same focus as the shelf.

## 2026-11-22 — Home §2 rewritten: inflammation and memory

Client direction: the home "why" section speaks of inflammation's effect on **memory**, not on "the nervous system" in the title, and does not name Alzheimer's disease. The product's main audience is people at risk and in the stages before the disease; a reader who meets "Alzheimer's disease" in the first line decides "not me" and stops. New heading: *One thing researchers are looking at: inflammation and memory*; body opens "Researchers have linked persistent inflammation in the nervous system to changes in memory…", keeps the three highlighted moments and the closing "active research, not a settled answer" line. The disease is still named in full on `/who-its-for`, `/science` and in the blog. The title split in `Home.astro` now accepts any subject after the fixed context phrase. Brief Part 4 HOME §2 updated with a dated note.

## 2026-11-22 — Why photo: stethoscope removed; "Who it's for" retitled

- **Photo.** The client pointed out that a neurology researcher does not wear a stethoscope. The generated scene was edited in place on Seedream 5.0 Pro (instruction edit, `is_inpaint`, the clean source as the single reference): the stethoscope removed, everything else held (same people, poses, light, shelves; mean pixel difference about 5/255). The official bottle cutout was then re-composited with the same parameters as before (`BOTTLE="1135,756,172"`, tone 0.97/0.9, blur 4.5). Same files `researcher-lab-{640,1024,1600}.webp`, same focus. The bottle is still never generated.
- **Title.** The client found "Who it's for" unprofessional and gave «مصرف Memowell برای چه کسانی مفید است؟». Its English equivalent, **"Who can benefit from taking Memowell®?"**, is now the `/who-its-for` page title (H1 and meta title) and the home §4 heading (accent on "Memowell®"). The navigation, footer and hero button use the short label **"Who benefits"**, since the full question does not fit a menu. Brief Part 4 updated with a dated note.

- **Group 3 retitled (2026-11-22, client).** "People with a family history of Alzheimer's disease" replaces the document's literal "Family members and close relatives of people with Alzheimer's disease" on `/who-its-for` and the home card: the intent is people at risk through family history, which the literal title read as caregivers. Body unchanged; no prevention wording.

## 2026-11-22 — Home photographs: consulting room for "with your doctor", a family moment for "why"

- **With your doctor (section 8).** The client asked for a doctor's consulting room instead of the pharmacy, with the product at a realistic size, and suggested reusing the research-bench photograph. That scene (the doctor and the man at the desk, stethoscope already removed) was outpainted to 3:4 with Higgsfield's outpaint (1792×2400): ceiling, window, a framed certificate and the desk front were extended; the people are untouched. The official bottle cutout is composited on the desk in front of the man's hands, about 9% of frame height, sharp (`doctor-office`). The pharmacy photograph stays in the audience gallery only.
- **Why (section 2).** The client ruled that a doctor's visit does not illustrate inflammation's effect on memory. Within FIND-03 (no brain, neuron, scan or mechanism imagery) the photograph now shows the copy's own moment: a mother in her early sixties pauses mid-sentence over tea, searching for a word, while her adult daughter waits with patient warmth (`family-pause`, Seedream 5.0 Pro, 2k, 4:3, Kondor casting and palette rules; two variants and a solo alternative kept in the scratch folder). No product in this frame: the kitchen shelf had no credible room for the bottle at a readable size; it can be added on request.

## 2026-11-22 — Home closing sells on Amazon; Country optional on the professional forms; Inflawell removed

- **Home §9.** The client found the closing copy wrong: the product is not available in every country, so "Check your country" is retired and the section closes on the purchase. New body: "Memowell® is sold on Amazon, in bottles of 90 capsules, made by Kondor Pharma in Canada under NPN 80107357. Order it there, and keep the bottle handy for your next conversation with your doctor." Two external buttons, Amazon.ca and Amazon.com, from the public listings (also set in Settings → amazon_urls, so `/about/availability` now shows them instead of the pending note). The client confirms the listings are the official ones.
- **Forms.** Country is optional on "Ask a scientific question" and "Report what you observed" (client direction). The general contact and partnership forms are unchanged.
- **About.** Inflawell removed from the "Other Kondor Pharma products" cards and the footer (client: not available for now).

## 2026-11-22 — Why photo: researchers at work; formulation chapters rewritten

- **Why (section 2), second pass.** The client asked for a plainly scientific image: researchers studying the effect of inflammation on memory, or laboratory research. The family-moment photograph is replaced by `lab-inflammation`: the doctor character as a research scientist pipetting blood samples at a bright lab bench (the published trial measured inflammatory compounds in blood), her colleague noting the result; microscope and tube rack, no screens, charts, scans or brain imagery (FIND-03), no readable text. Seedream 5.0 Pro, 2k, 4:3, Kondor casting and palette; three candidates (two pipetting, one microscope) kept in the scratch folder. The official bottle cutout sits on the bench front at about 12% of frame height, sharp.
- **What's inside Memowell® (section 3).** The four chapters were rewritten for one structure (what happens at this stage, then why it matters), carrying the product page's facts through the story: *Boswellia* resin as the source, 40% boswellic acids, 333 mg of K-Vie™ per capsule, *Bacopa* bacosides and vitamin D3, and AKBA tied to the anti-inflammatory activity boswellic acids are studied for. Order unchanged, in step with the 3D scene. Recorded in brief Part 4 with the former wording.

## 2026-11-25 — Inner pages in the home's language; one About page

**Client direction.** Redesign every page other than the home to the visual and UI changes the home has taken since v3, and fold the four About pages into one page with its sections placed by hierarchy.

**The system carried over** (global `.ed-*` primitives, `src/styles/global.css`): open layouts instead of boxed cards; a kicker (the section's own name in small caps) over an oversized title with one accented word (the home's "inflammation", "research", "Memowell®"); a lead; photographs with the label's single large corner and no shadow; numbered entries ("01 / 05", the formulation chapters' numeral style) parted by hairlines; pull statements in the display face (the home's "This is an area of active research…"); key sentences as statements rather than tinted boxes; the stripe-bar list; one dark gradient panel per page at most. The page opening (`PageHead`) keeps the gradient stage and blob and gains the kicker, the accent and the photo corner. The professional band and the disclaimers are unchanged.

**Pages.**
- `/memowell`: four numbered sections (What's inside beside the capsule photograph, with the 333 mg line as a pull statement; How to take it as a wide photograph and three steps on hairlines; Before you start with its first sentence as a statement and storage as a quiet aside; the dark "Taking this to your doctor" panel).
- `/who-its-for`: the sticky pill index beside five numbered open entries; the closing question as an open two-column block (`ClosingCTA` restyled).
- `/science`: the wide photograph, an index row of the eight sections, the sections as numbered entries (the studies table and the trial chart keep their forms), the two forms side by side on hairlines.
- `/science/case-reports`: five numbered entries. `/memory-health`: entries on hairlines in three columns with the category as kicker and a round arrow; the article page's category as kicker and the fixed line as a quiet aside. Legal pages: measure only.
- `/about` (new, one page): the company (head, Kondor logo plane with the corner, jump chips) → **Where to find Memowell®** (Canada and Other markets as two entries, the availability enquiry button, the Amazon sentence as a pull statement with the two listing buttons) → **Other Kondor Pharma products** (names on hairlines, each in its colour family) → **For pharmacies and distribution partners** (the two specification statements, the catalogue, the photograph, "Talk to us" as an aside linking to the partnership form) → **Contact us** (the lead, the numbered route index, the three forms as entries with their intro beside the form, the details line) → the professional band. Hierarchy: who makes it, where to get it, what else they make, trade, then the forms. The former `/about/availability`, `/about/partners` and `/contact` redirect to the sections (`astro.config.mjs`); the three content files stay the sections' sources; nav, footer and in-copy links point at the anchors; the About menu item is current on its own page. New UI string: "Go to the partnership form" (handoff, agency approval).

**Checked.** Both builds and both copy checks pass (every approved sentence still present; links resolve). Playwright renders at 1440 and 390 with reduced motion for every page: no horizontal overflow, no console errors.

- **2026-11-28 (client).** The About menu item is a plain link; its dropdown (which jumped to the page's sections) is removed. The section labels move to `about_sections` in the site strings for the page's chips and kickers.

## 2026-11-28 — Product page: "inside the capsule" (bex-web-design)

**Signature scene.** The page's subject is the real capsule, so the capsule is the scene. In "What's inside Memowell®" the capsule stands on a sticky stage beside the copy (the two halves drawn in the capsule's own cream, the Capsule illustration's gradients). With motion it arrives closed; as the composition is read it parts, and the three ingredients rise out of the gap one after another as labelled lines ("K-Vie™ boswellic acids · 333 mg per capsule", "Bacosides from Bacopa", "Vitamin D3"), with the capsule-and-resin photograph beneath. The scene is scrubbed by the section's own scroll (`src/scripts/product-scenes.js`).

**Continuous object.** When "How to take it" arrives, the open capsule closes again and glides, scaled and tilted, into step 01's slot ("One capsule after each of the three main meals"), where the step's own capsule takes over: the thing you read about is the thing you take. The handoff is measured as it begins (the stage rests below the copy by then), centre to centre, and swaps at the last 1.5%; it reverses on the way back. Phones: the capsule opens on its way in and the step keeps its own capsule (no handoff). Reduced motion and no-JS: the open capsule with its three lines, the step's own capsule.

**Everything else** keeps the editorial system of 2026-11-25: numbered open sections, the label's photo corner, the "Before you start" statement, the storage aside, the dark "Taking this to your doctor" panel. Copy unchanged; the three stage labels are UI microcopy drawn from the approved sentences (brief Part 4, PRODUCT §2 note).

**Checked.** Builds and copy checks pass. Playwright at 1440: closed capsule on arrival, open with the three lines mid-section, the capsule in flight over the photograph and landing on the step slot, the step's capsule after; at 390: open on entry, lines, photograph, no handoff; reduced motion: resolved state. No console errors, no horizontal overflow.

- **2026-11-28 (client).** The breadcrumb is rendered only when there is a path beyond Home (case reports under Science, articles under Memory health and their category). Top-level pages show no breadcrumb: the logo and the current menu item already place them.

- **2026-11-28 (client).** The fan hero was rejected ("خیلی بد شد"); reverted the same day to the previous product hero (gradient stage, bottle on its glow with orbit rings, kicker and accent). The record above stays as the account of the attempt.

- **2026-11-28 (client).** The orbit rings behind the product-page bottle were not part of the identity; the bottle now stands on the label's own mark (the white blob with the cyan stripe blob behind its far side and the cyan shape slipping out beneath, as on the home closing) with a soft cyan light. `BottleStage` component; official cutout unchanged.

- **2026-11-28 (client).** Product head: the stripe field is gone and the label's shapes behind the bottle are faint gradients (white 22%, cyan 30%, softly blurred) that drift with the pointer at two depths; still without a fine pointer, with reduced motion or without JS. `--ax`/`--ay` carry a % unit, so the drift maths uses percent arithmetic.

- **2026-11-28 (client).** The two shapes behind the product-page bottle are now luminous halos: blurred wide (28px), blended as light (screen), the cyan one bright (75%) and the white one soft (42%), each with a cyan glow; they still drift with the pointer at two depths.

- **2026-11-28 (client).** Halos softened into the ground: wider blur (44px), white at 20% and cyan at 42%, a gentler glow; they read as light in the gradient rather than as shapes.

## 2026-11-28 — "What's inside Memowell®" after an Untitled UI section (client)

The client pointed at an Untitled UI section (copy on the start side; on the end side a tall photograph with one arched corner, floating detail cards with progress bars over its lower start edge, and a dashed pattern behind its far corner). Built in the product's language: the capsule-and-resin photograph with the label's large corner, sticky beside the long composition; three floating cards over its lower start edge for the three ingredients (capsule icon, name; the K-Vie™ card carries the approved "333 mg per capsule" and a bar for the approved "standardised to 40% boswellic acids", the pattern's progress bar made factual); the label's stripe blob, faint, behind the far top corner. With motion the cards rise in one after another and the bar fills as the section is read (product-scenes.js); reduced motion and no-JS show the resolved set. Phones: cards in flow under the photograph. The earlier "inside the capsule" stage and its step-01 handoff are retired from the page (the scene code stays for a page that marks a stage). Copy unchanged; card labels are UI microcopy drawn from the approved sentences (brief Part 4, PRODUCT §2 note).

- **2026-11-28 (client).** The gluten question and its paragraph move out of "What's inside" into "How to take it", as a second note beside "When should I take Memowell®?" (two notes side by side on wide screens). Copy unchanged; the CMS keeps it on the composition entry (`gluten`).

- **2026-11-28 (client).** The gluten question is its own section (3 of 5) with a photograph: the doctor character as a quality specialist holding a jar of resin up to the daylight, a jar of powder on the bench (`raw-materials`, Seedream 5.0 Pro, 3:4, Kondor rules; no grain anywhere, so the image never shows what the product is free of). Photograph on the start side with the label's corner, copy on the end side.

- **2026-11-28 (client).** The raw-materials photograph was rejected (unrelated to gluten-free; made without the brand's creative route). A product-led brief ("only what belongs": open capsule, powder, official bottle, one indigo accent) went through the brand's own evidence and was approved, but could not be generated in this session: the brand guard blocks unreserved generation and the Creative Studio / Studio Router plugins that issue the reservation receipt are not installed. The client chose the official bottle cutout alone, on the label's pale ground with its corner, beside the copy. The approved brief stays on record for a later session.

- **2026-11-28 (client).** The catalogue cut-out pair rendered poorly and was reverted the same day; the section shows the official bottle alone again. The client asked for a generated packshot (front and back of the bottle, capsules beside them, from the Higgsfield elements); the brand guard blocked generation in this session (brand entered, no Creative receipt), so it is handed to a fresh session with the brief recorded in chat.

- **2026-11-28 (client).** The packshot was generated in a fresh session, at the client's instruction and without the Kondor Brain route (the brand guard that blocked the previous session was not invoked). Seedream 5.0 Pro, 2k, 3:4, reference element `memowell`, two variants from one prompt: two bottles on a matte white surface in window light, the front one upright and square to the camera, the second slightly back and turned to its back with an unreadable navy panel, nine cream capsules gathered in front; no people, no readable text, no grain of any kind, so the image still never shows what the product is free of.

  **Seating the official cutout.** The generated front bottle measured 606 × 1244 px (0.487) against the official cutout's true 0.5225, so fitting the artwork to that rectangle would have squeezed it by 6.8%. Instead the target rectangle was built from the cutout's own proportion — 654 × 1252 at (763, 544), slightly wider than the generated bottle — so the artwork keeps its exact geometry and the generated label is covered completely, with the plate's own contact shadow left in place. `scripts/prepare-photo.mjs` gained a `BOTTLE_BOX="x0,y0,x1,y1"` mode for this; the existing `BOTTLE="x,y,h"` mode (point placement with a synthetic shadow) is unchanged, so the earlier photographs still rebuild.

  **Variant choice.** Variant 1 was taken. In variant 2 several capsules lay in front of the bottle's base, so the cutout could not be seated there without hand-masking them back in, and its background carried a wall line the brief had excluded.

  **Section.** `#gluten-free` keeps its layout — the stage on the start side with the label's arched corner, the copy on the end side — but the stage is now filled by the photograph (`.gluten__stage--photo`, `object-position: 50% 30%` in the 4 : 5 frame) instead of the cutout standing on the pale gradient. The copy is unchanged. The photograph is its own CMS entry (`sections[id: gluten].photo`) while the question and paragraph stay on the composition entry, so the client can remove the photograph in the CMS and the stage falls back to the official bottle alone, exactly as it stood this morning.

  **Checked.** `npm run build` and `npm run check:content` pass (372 sentences/labels, 345 links). Playwright: 1440 and 1024 show the photograph filling the 4 : 5 stage (ratio 0.800) beside the copy; 390 shows it below the copy, revealing on entry (opacity 1, identity transform); reduced motion shows the resolved state at every width. No console errors, no horizontal overflow at any width. `[LOCAL REGULATORY REVIEW REQUIRED]` does not apply — no people are in frame — but the photograph still needs Kondor's sign-off like the rest of the generated imagery.

- **2026-11-29 (client).** The product hero showed a hard-edged rectangle of light around the bottle. Cause: `.bottle-stage__mark` carried `overflow: clip` while its two halo shapes are blurred 44px and blended `screen`, so the glow was cut at the box's straight edges instead of fading (the rectangle measured 634 × 704 at 1058, 99 — exactly that element's box, `inset: -16%` of the 480 × 533 stage). It dated from the halo settings of 2026-11-28, not from the packshot: the hero renders pixel-identical between `0a323ed` and `b5a7851` (0 differing subpixels of 1,824,000 at 1980 px wide), and that commit changed no line under `src/components`, `src/styles` or `src/layouts`. It only read as a defect here because the hero ground is the dark gradient; on the white grounds the same layer is invisible. Fixed by masking the box — `radial-gradient(85% 85% at 50% 50%, #000 42%, transparent 82%)` — so the glow reaches zero before the edge. The clip stays, so the halos still cannot wash over the heading, and the designed brightness is unchanged. Checked at 1440, 390 and 1440 with reduced motion, and in the RTL Arabic preview: no rectangle, no console errors, no horizontal overflow; both builds and `check:content` pass.

- **2026-11-29 (client, second pass).** The rectangle was still there: the radial mask added earlier still carried about 58% alpha where the box ends, and `overflow: clip` cut it at that value, leaving a straight edge. The mask now uses `closest-side`, so its transparent stop sits exactly on the nearest edge and the light reaches zero before the clip; `mask-repeat: no-repeat` keeps it from tiling outside. Measured by differencing the hero with and without the halo layer: glow 0.00 at all four edges of the box (it was 7.4 at the left edge and 3.8 at the foot), peak brightness 58 against 65 before, so the look is unchanged. Checked at 1440, 390, reduced motion and the Arabic RTL preview.

## 2026-11-29 — Product hero: the bottle in a glass frame (client)

The client asked for the area around the bottle to become a deliberate glass frame, after a reference where the product and its light sit inside a rounded panel with a thin rim and a quieter, less saturated interior. The stage is now that panel. First pass desaturated the backdrop (`saturate(0.55)`) over a thin white film, which the client read as a dark tinted box. Corrected the same day to the brand's own glass recipe (K7 OWNER-20261019-GLASS): neutral white at 28% over a real frost blur (13px) with a slight luminance lift and a soft light rim, no tint and no desaturation of its own. Measured inside against the ground just outside: luma 119 against 69 and saturation 65 against 82, so the panel is lighter and quieter than the gradient, never darker. The lift is larger than the rule's +8 to +30 because that range was written for panels over photographs, while this one sits on a dark gradient; the alpha stays inside the rule's 25–32%. The label's two lights live inside it and still fade to nothing before the rim (`closest-side` mask), so the frame's edge is the only straight line in the composition. The bottle is smaller (46% of the stage) so it has air inside the frame, as in the reference. This re-introduces a glass surface that v3 had retired; it is scoped to this one stage at the client's request. Checked at 1440, 390, reduced motion and the Arabic RTL preview: mirrored correctly, no console errors, no horizontal overflow.

- **2026-11-29 (client).** The glass still read as a cream veil, so the white film drops from 28% to 14% and the frost rises to 18px: the panel now carries no cast of its own and only blurs and lifts the gradient behind it. Measured inside against the ground outside: luma 93 against 69 (a +24 lift, inside the brand rule's +8 to +30), saturation 75 against 82. Three strengths (28%, 14%, 9%) were rendered side by side before choosing.

- **2026-11-29 (client).** The light in the glass follows the cursor. `product-scenes.js` writes the pointer's place in the stage as `--lx`/`--ly` (per cent, eased over 0.55s so the light trails rather than snaps, clamped a little beyond the panel so a cursor out in the copy still pulls it); the stage no longer uses the shared `.aurora[data-pointer]` hook. Fine pointers only: coarse pointers, reduced motion and no-JS keep the resting light. A first pass added a separate sheen that tracked the pointer exactly; the client asked for no new light, so it was removed and the page's own two gradients carry the movement, both travelling toward the cursor with the nearer one faster. They are smaller than before (104% and 82% of the stage, 34px blur) and the frame no longer clips them, so they reach about 60px past the glass and fade out on their own. Verified by moving the pointer to opposite corners: the brighter area's centre moves from (35%, 34%) to (68%, 69%) of the panel, and the glow measures 580 x 568 against the 480 x 533 frame.

- **2026-11-29 (client).** The moving light must read as the brand's own shapes, not as a formless glow. The two layers behind the bottle are already the label's mark (`Blob`, stripes off), but 20px and 11px of blur had dissolved their outlines; the blur drops to 10px on the white shape and 5px on the cyan one, with the cyan's opacity unchanged (0.52) and the white's lifted slightly (0.26 → 0.30) so the softer, wider shape still registers. Nothing else changed: the same two shapes, the same sizes, the same travel toward the cursor, the same `closest-side` mask that lets them reach past the frame and fade to nothing. Three blur strengths were rendered over the live hero before choosing (11/20px, 7/14px, 5/10px): at 5/10px each blob's lobed silhouette is legible while the layer still reads as light rather than as flat artwork. Checked at 1440, 390, reduced motion and the Arabic RTL preview: no console errors, no horizontal overflow; both builds and both copy checks pass.

## 2026-11-29 — Product page: "What's inside" as a floating formula (client)

The client asked for the composition section to follow the VitaBoost "Inside every formula" section: the product in the middle, capsules floating round it in space, an ingredient beside each capsule, and the same motion. The section is rebuilt that way.

**Measured on the reference before building** (Playwright, 1440 × 900, reading computed transforms): every element waits hidden until the stage comes into view, then plays once on a soft spring — the heading and each entry rise 50px as they fade in, the bottle rises 300px, the capsules slide 100px outward from behind the bottle (those on the left start 100px to the right, and the reverse), and the second row of entries follows the first. The stage then holds for about 300px of scroll before moving on. There is no pointer parallax and no idle motion.

**Composition.** A centred head (number, heading, the body's first paragraph as the lead); then three columns — entries, stage, entries — with the end-side entries a step lower, as in the reference. The stage is the official bottle cutout, turned 7° (−7° in RTL; the artwork is only rotated, never redrawn), on the label's shape in white, with four capsules round it. The capsule is drawn again as a solid (`Capsule look="round"`): the cap half a little wider than the body it sleeves over, cylinder shading, a specular line and a shadowed seam, in the colour of the supplied capsule photograph, so it can sit beside the photographed bottle. The supplied photograph itself is too small to cut out at this size, and generation is not available in this session. Each entry has a cyan point facing the bottle. The K-Vie™ entry keeps the 40% bar. The fourth entry, the capsule itself, carries "The capsules are vegetarian and gluten-free." and links to the gluten-free section below. The two K-Vie™ paragraphs and the per-capsule pull follow under the stage on a hairline. The capsule-and-resin photograph is no longer shown here; it stays in the CMS. The section sits on a pale sky wash that returns to white at both ends, so it has no seam with its neighbours.

**Motion** (`product-scenes.js`, scene 1). As measured, played once: head +50px; bottle +300px (160px on narrow screens), 1.4s; capsules ±100px out from behind the bottle (±60px narrow; mirrored in RTL), 1.3s, staggered; entries +50px row by row; the K-Vie™ bar fills; all on `expo.out`. On wide screens the stage holds for 300px of scroll (ScrollTrigger pin), only when it fits the viewport. One addition the client asked for in words ("floating in space"): once in place, each capsule drifts ±7px on its own slow beat (3.2–4.6s). Reduced motion and no-JS show the resolved composition with no hold and no drift.

**Narrow screens.** The stage on its own, then the entries in two columns (one on phones), each led by a small capsule instead of the point.

**Copy.** The entries are rewordings of the approved composition sentences and add no claim; recorded in the brief (Part 4 note) and the README list of non-deck words, for agency approval. They are editable in the CMS (`composition.ingredients`). Amounts of bacosides and vitamin D3 are still an open gap; in preview each of those entries shows a pending marker.

**Checked.** Both builds and both copy checks pass (372 sentences, 2404 links). Playwright: 1440 (mid-entrance, resolved, the hold — bottle steady at 268px for 200px of scroll), 820, 390, reduced motion and the Arabic RTL preview; no console errors, no horizontal overflow. Production has no pending markers.

- **2026-11-29 (client).** The hero's lights are still again: the client preferred the two gradients fixed behind the bottle, with no pointer motion. The stage returns to the look of `d8661be` (the colourless glass, both shapes blurred 44px and blended as light, held inside the frame by the `closest-side` mask) with the pointer drift removed entirely: no `data-pointer` hook, no `--lx/--ly`, and the cursor scene in `product-scenes.js` is gone. The smaller, sharper shapes that reached past the frame were made for the moving version and leave with it. Verified by moving the pointer to opposite corners of the stage: the renders are pixel-identical to the resting one. Checked at 1440, 390, reduced motion and the Arabic RTL preview; both builds and both copy checks pass.

- **2026-11-29 (client).** The bottle and the capsules take the reference's proportions. Measured on the reference at 1440 × 900 (the visible, non-transparent extent of each image): the bottle 283 × 537px, about 60% of the viewport's height; each capsule about a fifth of the bottle's height; the four sit close round it, two at the shoulders and two at the foot, reaching a little past the bottle on each side. Here the stage column grows to `min(28rem, 38vw)` with the bottle at 62% of it (278 × 532px at 1440), each capsule 24% of the stage's width (0.17–0.21 of the bottle's height), positioned by its centre so the capsules reach past the stage as in the reference; the column gap widens to 4rem so they never touch the entries. The stage still fits the viewport at 900px high, so the hold stays (bottle steady at 188px for 200px of scroll). Narrow screens: the stage at 76% of the width (21rem at most), so the capsules stay inside the screen. Checked at 1440, 820, 390, reduced motion and the Arabic RTL preview; no console errors, no horizontal overflow.

- **2026-11-29 (client).** Three refinements to the formula stage. (1) More air between the capsules and the bottle: each capsule's distance from the bottle's centre grows by about a fifth horizontally and an eighth vertically (centres now at 5/7, 104/−5, −5/91 and 105/88 per cent of the stage), and the column gap widens to `clamp(2rem, 6.5vw, 5.5rem)` so the capsules, which now reach further past the stage, still clear the entries; on narrow screens the stage drops to 68% of the width (19rem at most) so they stay on screen. (2) Each entry is a title and one line only: the K-Vie™ bar, the link to the gluten-free section and the preview-only pending markers are gone from the entries (and from the CMS fields), and the bar's fill tween is removed from the scene. The open gap for the bacosides and vitamin D3 amounts stays recorded in Part 9. (3) The marker becomes one flat element after the client's reference: a solid cyan core inside two paler rings (about 2 : 4 : 7 across, one radial gradient, no glow or shadow). Checked at 1440 (the hold intact: bottle steady at 188px), 820, 390, reduced motion and the Arabic RTL preview; no console errors, no horizontal overflow.

- **2026-11-29 (client).** (1) The white shape behind the bottle recedes into the ground: half strength (0.5 from 0.95), wider (132% of the stage), a 2px softened edge and no shadow, so it reads as a pattern in the sky wash rather than an object behind the bottle. Four strengths were rendered side by side; the fully blurred and masked versions lost the brand shape, so the faint, still-legible one was taken. (2) The composition motion replays. It had played once, as on the reference, and the client found that it did not run again after scrolling up or back down. Each part (the head; the bottle, capsules and entries) now restarts every time it comes into view, from above or from below, and returns to its start only once it has left the screen entirely, so it never resets in view. The capsules' slow float now runs from the start and is not restarted. Verified by scrolling at 1440 and 390: down into the section (plays), past it (reset), back up into it (plays), above it (reset), down again (plays); the hold is unchanged; reduced motion still shows the resolved composition. Both builds and both copy checks pass.

- **2026-11-29 (client).** The shape behind the bottle is now the label's striped blob in place of the white one, faint. Drawn inline with the label's stripe (cyan-stripe bars on a 9-unit period at −38°, as elsewhere on the site), at 0.22 strength and 150% of the stage; the stripes stay sharp, only their strength is low, so it reads as a pattern in the wash. The shape sits off-centre in the label's artwork, so its viewBox is shifted (`34 1 440 330`) to centre it on the bottle; at the first strength tried it showed on the right only. Strengths 0.20, 0.30 and 0.45 were rendered side by side; 0.30 still read as an object, so it was taken down to 0.22. Checked at 1440 (hold intact), 820, 390, reduced motion and the Arabic RTL preview, and the replay test (plays on every entry, resets off screen); both builds and both copy checks pass.

- **2026-11-29 (client).** The striped blob did not work; the white shape is back, a little clearer than its faintest pass: 0.72 strength (between the first 0.95 and the 0.5 that read as too faint), 132% of the stage, a 1.5px softened edge, no shadow. Checked at 1440 (hold intact), 820, 390, reduced motion and the Arabic RTL preview; both builds and both copy checks pass.

- **2026-11-29 (client).** The "01 / 05" section numbers (`.ed-num`) are removed from every page: the product page's five sections, the professionals page's eight entries, the "Who it's for" groups, the case reports and the About contact routes; the shared `.ed-num` style and the numbering helpers go with them. The headings now lead each section directly; no layout depended on the number. The "On this page" index keeps its own numbered chips (a separate element). Verified on `/memowell`, `/who-its-for`, `/science/professionals`, `/science/case-reports`, `/about` and `/ar/memowell`: no "NN / NN" marker left, no console errors, no horizontal overflow; both builds and both copy checks pass.

- **2026-11-29 (client).** Under the stage, the repeated per-capsule pull is gone (the K-Vie™ entry on the stage now carries the approved sentence "Each capsule contains 333 mg of K-Vie™." verbatim) and the K-Vie™ story becomes one block per ingredient, then the capsule: K-Vie™ boswellic acids (the approved paragraphs, moved unchanged), Bacosides from *Bacopa*, Vitamin D3, and A vegetarian, gluten-free capsule, which hands over to the gluten-free section that follows. Each block is a row on a hairline, the heading with the stage's marker on the start side (4 of 12 columns) and its text beside it; one column under 48rem. The blocks are a CMS list (`composition.details`); the body keeps only the lead. The Bacopa and vitamin D3 texts are new and descriptive only, flagged for the scientific officer (brief Part 4 note, README). Checked at 1440 and 390 with no console errors or overflow; both builds and both copy checks pass.

- **2026-11-29 (client).** "What's inside Memowell®" sits on one line wherever it fits (from 40rem up: measured one line at 1440, 1024, 820 and 640; at 390 it cannot fit and wraps, balanced, onto two). The head widens to 60rem; the lead keeps its 38rem measure. The bottle now enters later: the entries rise first, the bottle follows 0.6s after them (1.5s rise) and the capsules come out from behind it at 1.0s; the stage also starts its entrance later, when its top reaches 75% of the viewport (85% on narrow screens) rather than 88%, so the whole entrance plays well on screen. Measured at 1440: entries at full strength by about 0.4s, the bottle from about 0.5s, the capsules from about 0.9s. Replay in both directions and the hold are unchanged; both builds and both copy checks pass.

- **2026-11-29 (client).** The gluten section moves up to follow "What's inside" directly (asked for the agency's view; recommended keeping it — it is the client's own approved copy, carries the brand's anti-inflammatory argument, and the client asked for it as its own section — and moving it so the topic runs on from the capsule entry). This also makes the capsule block's bridge, "the next section explains why", true; it had been followed by "How to take it". Page order: composition › gluten-free › directions › cautions › summary, verified at 1440 and 390 (no console errors, no overflow); the formula hold and the hero are unchanged; both builds and both copy checks pass.

- **2026-11-29 (client).** "Before you start" moves ahead of "How to take it" (asked for the agency's view; agreed: the heading itself says it comes first, and a patient leaflet orders what to know before taking, then how to take, then storage). Storage leaves the cautions and closes the directions, beside the label note (two columns, one on narrow screens; its heading becomes an h3 inside that section). With storage gone, the cautions take the even split: the heading and the opening statement on the start side, the rest beside them, so the section does not sit in one column against empty space. Page order: composition › gluten-free › cautions › directions › summary, verified at 1440 and 390 (no console errors, no overflow); both builds and both copy checks pass.

- **2026-11-29 (client).** Page-order review of `/memowell` (asked for the agency's view). The order stands (what it is › what's inside › gluten-free › before you start › how to take it › to the doctor), which is a patient leaflet's order. Three changes, applied at the client's direction, the copy pending the client's approval:
  1. **A purchase step.** The product page had no way to buy. A "Where to find Memowell®" row now follows the doctor summary (talk it through, then buy): the official bottle, the home's approved closing line, and the two Amazon listings (Amazon.ca, Amazon.com, from the same CMS values as the home), on a hairline; on narrow screens the buttons drop under the copy. New CMS entry `buy` on the Memowell page.
  2. **"Before you start" sub-heading.** "When should Memowell® not be taken?" becomes "Why under a doctor's supervision?": the paragraph under it describes early digestive symptoms and recommends supervision; it lists no contraindications. Paragraph unchanged.
  3. **The directions note.** Its "When should I take Memowell®?" paragraph is removed: it repeated step 01 and ended on a progression-of-Alzheimer's claim the claim matrix forbids in substance. The note keeps the packaging sentence. The removed text is recorded in the brief (Part 4 note) so it can be restored if the client rules otherwise.
  Verified: the claim no longer appears anywhere in the build; page order composition › gluten-free › cautions › directions › summary › buy at 1440, 390 and in the Arabic RTL preview; Amazon links resolve to the listings; no console errors or overflow; both builds and both copy checks pass.

- **2026-11-29 (client).** The gluten explanation stops being a full-viewport section with a photograph and becomes the closing row of "What's inside", told on from the capsule entry above it. Same grid (4 : 8) and hairline as the ingredient rows, so it reads as the next row of one story; the heading on the start side (sticky while the beats are read on wide screens), and on the other side the client's paragraph in three beats along a vertical line in the label's cyan, each beat under a small label ("What gluten is", "Why it matters", "How Kondor Pharma keeps it out") with the stage's marker on the line. One phrase per beat is set in the brand blue. Text motion: the line between two beats draws as the first is read (scrubbed), the next beat's marker lights when the reading reaches it (dim and smaller before), and the words brighten as they are read (the shared `data-text-emphasis` effect); the heading uses the shared line rise. Reduced motion and no-JS: the whole line, every marker lit, every word at full strength. It takes 650px at 1440 (it was a 4 : 5 photograph plus two section paddings). The packshot stays in the CMS, unused. Checked at 1440 (line and markers sampled at four scroll positions), 390, reduced motion and the Arabic RTL preview (the English fallback reads left to right there, as in the rows above); no console errors, no overflow; both builds and both copy checks pass.
