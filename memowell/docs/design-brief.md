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

- **2026-11-29 (client).** The ingredient rows under the stage now come in with the scroll, in order, as the gluten beats do: each row's marker waits dim and small until the reading reaches the row (when its top reaches 85% of the viewport, the same moment its text starts), its title's words rise (shared h3 motion), and its text brightens word by word as it is read (shared `data-text-emphasis`, scrubbed). The rows' former fade-in (`data-reveal`) is dropped so there is one entrance per row. Sampled at 1440 and 390 while scrolling: rows light and fill one after another (e.g. at 1440, 300px before the list: row 1 complete, row 2 at 95%, row 3 at 58%, row 4 at 30%); reduced motion shows every marker lit and every word at full strength. Both builds and both copy checks pass.

## 2026-11-29 — Product page: "Before you start" redesigned (client, bex-web-design)

**Visitor question.** "Is there anything I should check before I take the first capsule?" The answer the copy gives is one instruction (take it under a doctor's supervision, with particular care in pregnancy and breastfeeding), three things to check, and why supervision is advised. The section was a heading and a column of paragraphs; it now has a scene, an order of importance and a picture of the action it asks for.

**Composition.** Top: on the start side the heading, the opening statement set as display text (the one sentence a reader must take away), and under it the supervision note ("Why under a doctor's supervision?") on the cyan rule used for asides; on the end side a consultation photograph — the doctor character going through a printed page with a patient, the official bottle on the shelf behind — cut with the label's arched corner (top start). Below: the three things to check as three pale sky cards with the label's arched corner, each with a stroke icon in a white disc on a cyan ring (a speech bubble for "talk to your doctor", a checked calendar for "the first days", a prescription sheet for "prescribed medicine"; drawn for the site's 24-grid, 2px icon set), a short label and the approved sentence. Narrow screens stack copy, photograph and cards. 990px tall at 1440.

**Image.** `researcher-lab`, the existing consultation photograph (illustrative, generated earlier under the Kondor brand rules with the official bottle cutout composited; unused since 2026-11-22). It shows exactly what the section asks for — a conversation with a doctor before starting — and it is not shown elsewhere on the site now (its outpainted portrait `doctor-office` is on the home page, a different crop). A new image could not be generated in this session (the brand guard blocks generation here); the CMS field takes a replacement.

**Motion.** The photograph opens from its arched corner (an inset clip from the top start, 1.4s `expo.inOut`) while the image settles from 112% to 100% inside; the three cards rise 48px in turn and each icon disc pops in (`back.out`); the statement arrives line by line and the supervision note brightens word by word as it is read (shared text motion). Like the composition, the photograph and cards replay on every entry and reset once fully off screen; mirrored in RTL (the clip opens from the top right). Reduced motion and no-JS: the resolved section.

**Checked.** 1440 (before / mid-open / resolved / cards / scrolled past and back — the clip resets and replays), 1024, 390, reduced motion and the Arabic RTL preview; no console errors, no horizontal overflow. Both builds and both copy checks pass; every approved sentence of the section is unchanged.

- **2026-11-29 (client).** A quiet trace of the Memowell identity in "Before you start": the label's striped shape (cyan-stripe bars, 9-unit period at −38°, as elsewhere) sits behind the photograph's arched corner, at 0.42 strength, so the arch reveals it (the client asked for it there after a first pass at the far lower corner); mirrored in RTL, where the arch is top right. Each card carries a patch of the same stripes in its far top corner at 0.35, fading out toward the text on a radial mask. The section clips horizontally so the shape can never cause sideways scrolling. Checked at 1440, 1024, 390, reduced motion and the Arabic RTL preview; no console errors, no overflow; both builds and both copy checks pass.

- **2026-11-29 (client).** The stripe patches in the cards are removed (they did not work). The striped shape behind the photograph's arched corner becomes wider and fainter: 72% of the photograph's width (from 44%) at 0.24 strength (from 0.42), reaching further along the top edge and past the arch (64% on narrow screens). Checked at 1440, 1024, 390, reduced motion and the Arabic RTL preview; no console errors, no overflow; both builds and both copy checks pass.

- **2026-11-29 (client).** The striped shape behind the arched corner moves further to the start side (left in LTR): `inset-inline-start` from −16% to −30% of the photograph's width (−14% on narrow screens), so it wraps the arch along its top and its side and stays clear of the copy column. Mirrored in RTL. Checked at 1440, 1024, 390, reduced motion and the Arabic RTL preview; no console errors, no overflow; both builds and both copy checks pass.

## 2026-11-29 — Product page: "How to take it" redesigned (client, bex-web-design)

**Visitor question.** "How do I take it, and for how long?" The three approved steps answer two different things — a daily rhythm (one capsule after each main meal) and a course (effects generally after about eight weeks; at least 24 weeks, under supervision) — and the section had set them as three equal columns under big step numbers. It now gives each its own form, in the language the page has built: the arched photo corner with the label's stripe shape, the white disc on a cyan ring, the cyan markers that light as the reading reaches them, the pale sky panel.

**1 · Every day.** The meal photograph (`wellness-lunch`, now a 3 : 2 crop at 30% 40% so both people and the bottle on the table stay in frame) on the start side with the label's arched corner on its inner top edge and the striped shape behind it, faint (0.24), as in "Before you start", mirrored. Beside it the heading, the label "Every day", the first step's title as the display statement, its sentence, and the rhythm: the real capsule (`Capsule look="round"`) in a white disc on a cyan ring at morning, noon and evening, joined by a dotted line in the label's cyan.

**2 · Over the weeks.** A timeline from the first capsule to week 32, its end fading out (the approved copy: "not a short course"). Week 8 and week 24 sit at their true positions (25%, 75%); under each, its label in display type, the step's title and sentence, centred on the mark. It shows time only — no curve, no measure of effect (Part 5: visuals count as claims). Narrow screens (under 48rem): a vertical line on the start side, the marks' dots on it, as the gluten beats.

**3 · The close.** The packaging note on the start side (info icon, cyan rule); storage on a pale sky panel with the label's arched corner, its heading and its four sentences as four facts, each with a stroke icon in a white disc (thermometer, light, lock, calendar; the first two drawn for the site's set).

**Motion.** The photograph opens from its arched corner (inset clip, 1.4s `expo.inOut`, the image settling from 112%); the dotted line draws and a capsule drops into each disc in turn (`back.out` / `expo.out`); the timeline fills with the scroll (scrubbed) and each mark lights — dot and week label — when the fill reaches it, both ways; the sentences brighten as read; the storage facts rise in turn. Entrances replay on every entry and reset off screen. Reduced motion and no-JS: the resolved section, the timeline full and both marks lit.

**Checked.** 1440 (timeline sampled at four scroll positions: 0 → 0.39 with week 8 lit → 0.72 → 1.0 with both lit), 1024, 390 (vertical line, sampled), reduced motion and the Arabic RTL preview (mirrored: photo on the right, timeline filling from the right); no console errors, no horizontal overflow. Both builds and both copy checks pass; every approved sentence is unchanged.

- **2026-11-30 (client).** "How to take it" did not read as a new section: it followed "Before you start" on the same white ground with the same grammar (copy beside a photograph with the arched corner, the stripe shape, white discs, pale panels). Reworked so the change of chapter is seen at once and the section has its own form:
  - **A sheet of its own.** The whole section sits on a full-width pale sky sheet (sky to paper-2) with large rounded corners at top and bottom (`clamp(2.5rem, 7vw, 6rem)`), between the white "Before you start" and the dark summary panel.
  - **Its own grammar.** No arched photo corner and no stripe shape here. The heading alone on top; the meal photograph as a wide 21 : 9 band (focus 40% 12%, so faces and the bottle on the table stay in frame); a white "Every day" card overlapping the band's lower start edge with the first step, its sentence and the capsules at morning, noon and evening in sky discs; the packaging note beside the card under the band. On narrow screens the band is 4 : 3 and the card overlaps it by 3.5rem.
  - **Its own motion.** The photograph opens as a curtain from its centre (not from a corner), the image settling from 118%, and the card rises over it; then the dotted line draws and the capsules drop in. The course timeline and its lit marks are unchanged.
  - **The close.** Storage becomes a white card across the full width, its four facts in one row (two on tablets, one on phones), icons in sky discs.
  Checked at 1440 (the seam with "Before you start", the curtain mid-way, the resolved band and card, the timeline sampled, the close), 1024, 390, reduced motion and the Arabic RTL preview; no console errors, no overflow; both builds and both copy checks pass.

- **2026-11-30 (client).** The "Every day" card in "How to take it" becomes frosted glass, per brand rule OWNER-20261019-GLASS: neutral white at 30% (inside the rule's 25–32%) over a real frost (`backdrop-filter: blur(22px) saturate(1.15) brightness(1.08)`), a soft light rim (inset top highlight and a 1px white edge) and the existing drop shadow; no tint of its own. Where it overlaps the photograph the meal reads through, blurred; below it lifts the sky sheet. The capsule discs inside become white at 70% so they stay distinct on the glass. Navy text stays legible over the blurred photograph at 1440 and 390. Checked at 1440, 1024, 390, reduced motion and the Arabic RTL preview; no console errors, no overflow; both builds and both copy checks pass.

- **2026-11-30 (client).** The "Every day" card loses its three discs, capsules and dotted line (and their "Morning / Noon / Evening" labels, removed from the CMS) and becomes a plain modern glass card: one icon (a plate with a fork, drawn for the site's stroke set) in a translucent white disc with a light rim, the "Every day" label, the first step as the statement and its sentence. The disc-and-capsule motion is removed from the scene; the curtain, the card's rise and the course timeline are unchanged. Checked at 1440, 1024, 390, reduced motion and the Arabic RTL preview; no console errors, no overflow; both builds and both copy checks pass.

- **2026-11-30 (client).** The "Every day" card takes the brand's glass-panel silhouette, as in the brand graphic designer's Higgsfield panels of today (`5755caf5`, `21fde17f`, `ad9df5b3`, `960bae99`: a freeform organic shape — never a rectangle, circle or rounded card — in white frost at about 28%, a thin soft white rim brightest along the upper-left edge, no drop shadow). Here: one organic silhouette (a fuller lobe at the top left, a gentle inward dip on the right, a rounded base) as an SVG mask stretched to the card; the same path drawn on top as the rim with a non-scaling stroke whose white fades from the upper-left; white frost at 30% over the real blur; no drop shadow. The inner padding grows so the icon and text stay clear of the curves (4.25 / 4.5 / 4.75rem at 1440; 3 / 2.25 / 3.5rem on phones). Checked at 1440, 1024, 390, reduced motion and the Arabic RTL preview; no console errors, no overflow; both builds and both copy checks pass.

- **2026-11-30 (client).** The organic silhouette read as too wavy: the "Every day" card returns to a plain rectangle of frosted glass (white 30% over the real frost, a soft light rim, the drop shadow back) and its icon is removed. It now carries only the "Every day" label, the statement and its sentence. Checked at 1440, 1024, 390, reduced motion and the Arabic RTL preview; no console errors, no overflow; both builds and both copy checks pass.

- **2026-11-30 (client).** The packaging note under the "Every day" card is removed ("Follow the directions on the packaging approved in the country where you bought it. Where they differ from this page, the packaging is correct."): out of the content, the view, its styles and the copy deck (Part 4 note records the removal and suggests restoring it, or an equivalent line in the disclaimer, if labels differ between markets). The band and the glass card now stand alone. Checked at 1440, 1024, 390, reduced motion and the Arabic RTL preview; no console errors, no overflow; both builds and both copy checks pass; the sentence no longer appears in the build.

- **2026-11-30 (client).** The hairline above "Over the weeks" is removed: the course belongs to the same section as the daily card, so nothing should part them. The gap above it tightens to `clamp(3.5rem, 6vw, 5.5rem)`. Checked at 1440, 1024, 390, reduced motion and the Arabic RTL preview; no console errors, no overflow; both builds and both copy checks pass.

- **2026-11-30 (client).** "How to take it" is laid out side by side in one frame rather than stacked: on the start side every day (the meal photograph, now 4 : 3, with the frosted-glass card overlapping its foot, inset from both sides), on the end side over the weeks (its label, then week 8 and week 24 along a vertical line on the start side of the column, each with its step and sentence). The line fills with the scroll from its first dot to its end (scrubbed, `top 70%` → `bottom 55%` of the line) and each mark lights — dot and week label — when the fill reaches its dot, measured from the dot's offset so it holds at every width; both ways. The horizontal track to week 32 is retired. Storage still closes the frame below on a white card. Under 64rem the halves stack (every day, then over the weeks); the timeline dots stay visible on narrow screens (they had been hidden by the composition stage's narrow rule for `.formula__dot`). Sampled at 1440: line 0 → 0.31 (week 8 lit) → 0.65 (week 24 lit) → 1.0; at 1024 and 390 likewise; RTL mirrored. Section 1224px tall at 1440 (was 1741). No console errors, no overflow; both builds and both copy checks pass.

- **2026-11-30 (client).** Storage is secondary information, so it steps down from a white card with a large bold heading to a quiet footnote that closes the frame: a faint hairline, the heading in small semibold body text (0.875rem, soft ink), and the four facts in one line of small text, each with a 1rem icon in the cyan ink; they wrap onto separate lines on phones. Checked at 1440, 390 and the Arabic RTL preview; no console errors, no overflow; both builds and both copy checks pass.

- **2026-11-30 (client).** The glass card takes an irregular outline again, this time calm, after the brand's glass panels: each side a single smooth curve, one gentle dip on the far side, corners of different radii, no small waves (the earlier outline, rejected as too wavy, had several bumps). SVG mask stretched to the card, the same path as a thin white rim brightest at the upper left, white frost at 30%, no drop shadow (the brand panels carry none). Inner padding 2.75rem at 1440 (1.9 / 1.6rem on phones) keeps the text clear of the curves. Checked at 1440, 1024, 390, reduced motion and the Arabic RTL preview; no console errors, no overflow; both builds and both copy checks pass.

- **2026-11-30 (client).** The glass card takes the exact silhouette of the brand glass panel the client picked (Higgsfield `21fde17f`, brand graphic designer, today: "wider than tall, gently tilted, one soft lobe on one side and a long calm curve on the other"). Traced from the 2336 × 3504 image: the panel was segmented from the flat brand blue (colour distance from the corner median), sampled radially at 72 points from its centroid and fitted with a closed Catmull-Rom curve as cubic Béziers in a 100 × 100 box; its true proportion is 1.64 : 1. On wide screens the card keeps that proportion (`aspect-ratio: 1.64`) so the shape is not distorted, and the text sits in the body of the shape, clear of the tail (padding 6% / 24% / 7% / 10%); the statement is a step smaller inside it. On phones the proportion is released so the text fits (the shape stretches taller). RTL uses the mirrored path (mask and rim), so the lobe stays on the reading start. White frost at 30%, the same path as a thin white rim brightest at the upper left, no drop shadow. Checked at 1440, 1024, 390, reduced motion and the Arabic RTL preview; no console errors, no overflow; both builds and both copy checks pass.

- **2026-11-30 (client).** "How to take it" fills the viewport, the photograph grows against the glass card, and the two halves align.
  - **One screen.** The sheet is `min-height: 100svh` with its content centred; paddings, the heading's gap and the footnote's gap tighten and scale with the viewport height; the photograph's height follows the viewport (`clamp(17rem, 100svh − 27rem, 34rem)`). Measured: 900 / 900 at 1440 × 900, 980 / 980 at 2000 × 980.
  - **Photograph over card.** The photograph now fills its half's width at that height (597 × 468 at 1440) and the card narrows to 80% of the half (477 × 291), still in the brand silhouette and proportion; its statement steps down one size so it sits in the body of the shape.
  - **Alignment.** The halves stretch to the same height: "Over the weeks" sits level with the photograph's top and the last line of week 24 level with the card's foot (both 148 / 734 at 1440 × 900; 154 / 810 at 2000 × 980), the two marks spread between them. Under 64rem the halves stack and the viewport fill is released.
  Checked at 1440, 2000, 1024, 390, reduced motion and the Arabic RTL preview; the timeline still fills and lights both marks; no console errors, no overflow; both builds and both copy checks pass.

- **2026-11-30 (client).** The part labels "Every day" and "Over the weeks" are removed together (asked for the agency's view: they paired the two halves, but the week marks and the first step's own wording already say it; removing only one would have left the other unpaired), from the page, the content and the CMS. Week 8 now sits level with the photograph's top and the last line of week 24 level with the glass card's foot (148 / 734 at 1440 × 900); the section still fills the viewport. Checked at 1440, 2000, 1024, 390, reduced motion and the Arabic RTL preview; no console errors, no overflow; both builds and both copy checks pass.

- **2026-11-30 (client).** The text in the glass card was set against the shape's curved edge. It is now inset into the body of the silhouette (padding 11% / 27% / 12% / 14% of the card, mirrored in RTL) and a step smaller to fit: the statement `clamp(1.0625rem, …, 1.4375rem)`, the sentence `clamp(0.875rem, …, 0.9375rem)`. Checked by close-up renders of the card at 1440, 2000, 1024, 390 and in the Arabic RTL preview: every line clears the outline. Both builds and both copy checks pass.

- **2026-11-30 (client).** The glass card now rises over the photograph after a pause: it waits until the curtain has fully opened (1.25s into the entrance) and then rises 120px (from 70px) as it fades in, over 1.3s on `expo.out`. Sampled at 1440: curtain open by ~1.2s, card from 0 to 0.58 opacity between 1.2 and 1.37s, settled by ~2s. Replays on every entry as before; reduced motion shows the resolved card. Both builds and both copy checks pass.

## 2026-11-30 — Product page: "Taking this to your doctor" redesigned (client, bex-web-design)

**Visitor question.** "What do I bring to my doctor?" The section offered a download beside a decorative card; the answer itself — what the page is and what to ask — stayed inside the PDF. It now shows it.

**Composition.** The page's one dark chapter stays (the brand gradient panel, its contrast marks the turn from reading to acting), with the label's striped shape faint in the far top corner. Start side: the heading, the approved sentence and the download; below a faint hairline, "Five questions worth asking" (the summary card's own row label) and the five questions printed in the PDF, large in the display face with small cyan numerals. End side, spanning both: the one-page summary as a paper (the existing card, enlarged to 26rem, turned 3°, mirrored in RTL). Narrow screens stack copy, paper and questions.

**Motion.** As the panel arrives the paper rises into place and its four parts tick one after another (0.7s, then every 0.32s) — the summary being prepared; replayed on each entry. Each question waits dim (32%, nudged back half a rem) and brightens when the reading reaches it, both ways. Reduced motion and no-JS: every part ticked, every question at full strength.

**Copy.** Heading, sentence and action unchanged. The five questions are the approved PDF questions (brief Part 4 note), now also on the page and in the CMS (`summary.questions`); keep them in step with the PDF.

**Checked.** 1440 (before / paper ticking / ticked / questions lighting), 1024, 390, reduced motion and the Arabic RTL preview; no console errors, no horizontal overflow; both builds and both copy checks pass.

- **2026-11-30 (client).** The summary card is redesigned as a very plain, modern rectangle (it read as a tilted, boxed card with heavy rows and an outer ring). Upright (no tilt); white with a 20px radius, a fine light edge and a long soft shadow; one accent — a thin blue-to-cyan bar tucked under the top edge. Header: the logo and a small outlined "PDF" tag with a file icon. Title in the display face. The four parts as a clean list on hairlines (no boxed rows): a cyan numeral, the label, and on the end side a small check circle that fills in the cyan ink when the part is ticked. A thin progress bar at the foot fills a quarter per ticked part (full when complete; mirrored in RTL). The motion is unchanged in kind: as the panel arrives the card rises and the parts tick one after another, now with the bar filling with them. Close-up renders at 1440 (complete and mid-tick), 390 and the Arabic RTL preview; no console errors, no overflow; both builds and both copy checks pass.

- **2026-11-30 (client).** The summary card becomes frosted glass on the dark panel (OWNER-20261019-GLASS): white at 28% easing to 14% across the card over a real frost (`blur(24px) saturate(1.2) brightness(1.12)`), a soft light rim (inset top highlight, 1px white edge), the long shadow kept. Everything on it turns to the dark-ground palette: the white Memowell logo, white title and labels (unticked labels at 60%), hairlines in white at 20%, cyan-stripe numerals, checks that fill in cyan-stripe with a navy tick, an outlined PDF tag in white, and the progress bar in cyan on a faint white track. The top accent bar is dropped (the rim carries the edge). Close-up renders at 1440 (complete and mid-tick) and 390; no console errors, no overflow; both builds and both copy checks pass.

- **2026-11-30 (client).** The glass summary card turns portrait, like the page it mirrors: 22rem wide at a 0.72 ratio (352 × 489 at 1440), the four parts spread down its height (each row flexes, at least 3.5rem). Colours and checks are re-tuned to the glass: numerals and the PDF tag in white (numerals at 50%, 80% once ticked; the tag a frosted pill with a light rim), labels white (55% until ticked), hairlines white at 16%. The checks become small glass discs — a faint frosted ring when open; when ticked a bright frosted disc with a light rim, a soft cyan glow and the tick in the label's deep cyan. The progress bar is a 3px white line with a faint cyan glow. Close-up renders at 1440 (complete and mid-tick) and 390; no console errors, no overflow; both builds and both copy checks pass.

- **2026-11-30 (client).** In the summary card the logo and PDF tag move up (top padding 2rem → 1.25rem) and a wider gap parts them from the title and list below (2.75rem, from 1.75rem). Card size unchanged. Both builds and both copy checks pass.

- **2026-11-30 (client).** The label's striped shape in the doctor panel grows and moves so part of it runs behind the glass card: 68% of the panel's width (from 46%), set lower and further toward the end side, at 0.2 strength; the card's frost blurs the part behind it and the rest stays sharp around it. On narrow screens it sits behind the card's column at 110% of the panel. Checked at 1440, 1024, 390, reduced motion and the Arabic RTL preview; no console errors, no overflow; both builds and both copy checks pass.

- **2026-11-30 (client).** The summary card's frost is lightened so the striped shape behind it reads through as a soft haze: blur 24px → 3.5px, the white film 28–14% → 17–8%, a slighter lift (`saturate(1.15) brightness(1.06)`). A middle step (7px, 20–10%) was rendered first and still hid the stripes. The film stays below the brand glass rule's 25–32% on purpose here, over the dark panel, so the pattern shows; the light rim and shadow are unchanged and the white text keeps its contrast. Checked at 1440 and 390; no console errors, no overflow; both builds and both copy checks pass.

- **2026-11-30 (client).** The 3.5px frost read as too clear; the client chose the middle step: blur 7px, the white film 20% easing to 10%, `saturate(1.15) brightness(1.08)`. The stripes behind show as a faint haze. Both builds and both copy checks pass.

- **2026-11-30 (client).** Doctor panel: the pattern's outline is now exactly the label's main shape (the bottle's large blob, the same outline as `Blob.astro` MAIN; it had been the smaller stripe shape), still filled with the label's stripes. It is set larger (74% of the panel) and higher (top −26%, end −16%) so it wraps the panel's top end corner completely and runs down behind the glass card; mirrored in RTL (top left). The card's frost is heavier again — blur 14px, film 22% → 12% — so the pattern behind it reads only as a haze of darker stripes. Checked at 1440, 390 and the Arabic RTL preview, no console errors or overflow; both builds and both copy checks pass.

- **2026-11-30 (client report: the card loads clear and frosts a second later).** Cause: the entrance faded the card's wrapper (`opacity` from 0). An ancestor with opacity below 1 becomes the backdrop root, so the card's `backdrop-filter` had nothing behind it to blur and the glass read clear until the fade ended. Fix: the wrapper now only rises (transform, which does not cut the backdrop), and the card's own contents fade in instead (staggered 0.05s). Verified by sampling the entrance at 100, 300, 600 and 1500ms: the ancestor opacity stays 1.00 and the stripes behind are blurred from the first frame. The ticking and replay are unchanged. Both builds and both copy checks pass.

- **2026-11-30 (client report: with the panel fully on screen the last question stayed dim).** Each question lit when its own top reached 78% of the viewport, so on a tall screen the fifth sat below that line with the panel already in full view. The questions are now lit by one reading of the whole list: they light in order as the list comes on screen (`top bottom` → `bottom bottom`), and all five are lit by the time the list's bottom is on screen; scrolling back up dims them again. Verified at 2000 × 805, 1440 × 900, 1024 × 768, 390 × 844 (partly lit 120px before, all five lit with the list's bottom on screen, none after scrolling back) and at 1440 × 1250 with the whole panel in view (all five lit). Both builds and both copy checks pass.

## 2026-11-30 — Product page: "Where to find Memowell®" redesigned (client, bex-web-design)

**Visitor question.** "Where do I buy it, and is this the right product?" It was one thin row (a small bottle, the line, two buttons) on a hairline, easy to miss as the page's last step.

**Composition.** A shelf and a counter. Start side (5 of 12 columns): the official bottle standing on the label's main shape in its pale tint, turned −4° (mirrored in RTL), with a soft floor shadow. End side: the heading with its accent, the approved line, three facts a buyer checks against a listing, each on the page's cyan marker (from the approved intro sentence: 90 vegetarian capsules · made by Kondor Pharma in Canada · NPN 80107357), and the two Amazon listings as large white store tiles — the approved action label, the store's address under it, an external-link disc in the brand blue; on hover the tile lifts and its edge turns blue. Narrow screens stack the shelf, then the copy; the tiles stack on phones.

**Motion.** The bottle rises onto its shelf (90px, 1.2s `expo.out`), then the facts and the tiles come in one after another; replayed on every entry, reset off screen. Reduced motion and no-JS: the resolved row.

**Checked.** 1440, 1024, 390, reduced motion and the Arabic RTL preview; both tiles resolve to the Amazon listings; no console errors, no horizontal overflow; both builds and both copy checks pass. In the Arabic preview the untranslated English lines align by their own direction (the shared fallback rule `unicode-bidi: plaintext`), as on every page, until the Arabic copy is in.

- **2026-11-30 (client).** The doctor panel is tighter: the five questions a size down (`clamp(1.0625rem, …, 1.25rem)`, from up to 1.625rem) on a smaller gap, the panel's vertical padding and row gap reduced, the glass card 20rem wide (from 22rem). The section measures 858px at 1440 (from 1098), 907 at 1024 (from 1075), 1348 at 390 (from 1474); each question fits on one line at 1440. No console errors or overflow; both builds and both copy checks pass.

- **2026-11-30 (client: the questions seemed to have no motion).** Once the panel was tightened the list was about 180px tall, so lighting the questions across its own scroll lit all five almost at once. They now light on time, not scroll: once the list's top is on screen (92% of the viewport) they come in one after another, 0.35s apart (from 0.15s), each sliding 1.25rem into place from 18% opacity over 0.8s; all five are lit about 1.9s later, while the list is still in view (so the earlier bug, the last question dim with the panel on screen, stays fixed: checked at 1440 × 1250 with the whole panel in view). They dim again once the list is fully off screen and replay on the next entry. Sampled every 150ms at 1440 × 900, 2000 × 805 and 390 × 844. Both builds and both copy checks pass.

- **2026-11-30 (client).** The striped shape in the doctor panel moves up so only a small part of it shows: top −50% of the panel (from −26%; −14% on phones), same size and side. At 1440 only its lower arc shows in the top end corner, reaching just past the glass card's top. Checked at 1440, 1024, 390 and the Arabic RTL preview; both builds and both copy checks pass.

- **2026-11-30 (client sketch).** The striped shape in the doctor panel is placed to the line the client drew: only the shape's start side and lower-start corner show, in the top end corner — the edge enters from the panel's top about four fifths across, curves to about three quarters across near the top, runs down behind the glass card and turns into the end edge a little below mid-height (≈ 0.53 of the panel's height at 1440). Sized and placed in container-query units on the panel (`container-type: inline-size`; width 92cqw, top −25.5cqw, end −54.5cqw) so the curve keeps that line as the panel resizes; phones keep their own placement. Mirrored in RTL (top start corner). Checked at 1440, 1024, 390, reduced motion and the Arabic RTL preview; no console errors or overflow; both builds and both copy checks pass.

- **2026-11-30 (client).** The striped shape in the doctor panel is fainter: opacity 0.12 (from 0.2). Placement unchanged. Both builds and both copy checks pass.

- **2026-11-30 (client).** Fainter still: the doctor panel's striped shape at opacity 0.07 (from 0.12), a trace of the stripes in the corner. Both builds and both copy checks pass.

- **2026-11-30 (client).** The doctor panel's striped shape settles at opacity 0.09, the client's chosen value. Both builds and both copy checks pass.

## 2026-11-30 — The professional band redesigned (client, bex-web-design)

**Visitor question.** "I'm a doctor, pharmacist or dietitian — where is the material for me?" The band closes every content page (product, who it's for, about, memory health, articles). It was a second dark gradient card; on the product page it followed the dark doctor panel directly and read as more of the same.

**Composition.** A door to a different room rather than another panel: a pale sky band (sky easing to paper-2) with the label's arched corner and a hairline edge. Start side: a square portrait of the doctor character reading a results table (`pro-reading`, the home page's professional photograph, cropped to her and the page), framed with the arched corner, the label's main shape in stripes faint behind its corner (clipped to the band). Middle: the approved question as the heading and the approved sentence. End side: the action as the solid primary button. Phones: portrait and question side by side, the sentence and the button full width under them. Mirrored in RTL. Copy, action and destination unchanged ("Go there" → /science, locale-prefixed). Styles moved from global.css into the component.

**Checked.** /memowell, /who-its-for, /about (1024), /memory-health, /memowell at 390 and /ar/memowell: the band is present, the action resolves, no console errors, no overflow; both builds and both copy checks pass (the band's sentences are in the copy deck verbatim).

- **2026-11-30 (client, after a reference banner).** The professional band becomes a full-bleed photograph with the copy and action on it: the image fills the band (label's arched corner kept), a brand-navy shade from the start edge (86% → 62% → clear at two thirds) carries the white question, sentence and the light button on the photograph's calm side; on phones the photograph sits above and fades into navy under the copy, so no text crosses a face. The copy stays on the photograph's left in RTL too (the subject sits right). The image is a CMS-ready field (`pro_band.photo`); until the new band image is approved it is the existing `pro-reading` photograph (the doctor character reading a results table). A new image for this band is to be proposed by the brand creative route and generated in Higgsfield after the client approves the idea. Checked on /memowell, /who-its-for, /about, /memory-health, 390 and /ar/memowell; no console errors, no overflow; both builds and both copy checks pass.

## 2026-11-30 — The client's answers to the open questions applied (Memowell-questions answers, items 1–20)

**Copy (scientific).** Who it's for: the age statistic is the client's sourced wording ("Age is a major risk factor for Alzheimer's dementia… roughly doubles with every five years of age", source PMC10363282); the prevention sentence becomes "Clinical findings suggesting that Memowell® may help slow cognitive decline in early Alzheimer's disease raise the possibility…"; the closing neuron figures are the client's (86 billion neurons; about 85,000 a day between 18 and 93, source PMID 19226510, shown under the closing). Professionals: the frankincense "regions" sentence is deleted; "guards against" → "protects against the return of inflammation". Gluten: "about 1% of people… inflammatory reaction to it" → "About 1 in 10 people worldwide report symptoms they associate with eating gluten or wheat." with its source (DOI 10.1136/gutjnl-2025-336304; since removed from the page at the client's request, kept on record); the "Why it matters" beat now holds three sentences. Items confirmed as published: MCI sentence, Alzheimer's list and "without side effects", CRP/ESR, use with Alzheimer's medicines, 85 patients, TTR and the evidence summary. Reference links now accept PMC and PMID as well as DOI (`refUrl`/`refLabel`).

**Removed.** The five case reports (client: "this section to be removed entirely"): page, view, CMS entry, professional index entry; `/science/case-reports` and its FR/AR addresses redirect to `/science`.

**Product and brand.** ® is correct everywhere: the site copy already used ®; the logo PNGs (colour and white) now show ® in place of ™ (redrawn in the logo's own cyan/white at the same size and place), pending the client's master file. Per capsule: 100 mg *Bacopa* and 8.32 mcg vitamin D3 (composition entries, the per-capsule line on the doctor PDF, home formulation chapter, professional composition). Time to effect (eight weeks) and use with medication are now approved rows in the claim matrix. The FDA / "no interactions" sentence stays unpublished: the client asked that the document it relies on be linked, and no such document was supplied (see the report).

**Contact (new block on /about#contact).** The two offices side by side on a hairline, as the routes above them: Canada (Kondor Pharma Inc., Markham; info@kondorpharma.com, +1-800-892-6981) and the UAE (Kondor Medical, Rigga Al Bateen, Dubai; info@kondor.ae, sales@kondor.ae, office +971 4 252 6101, WhatsApp +971 50 132 1380), transcribed from kondorpharma.com and kondor.ae; a social row (Instagram, Facebook, LinkedIn, X) beneath. Small uppercase country label, company in the display face, address in lead size, then a label/value list; one column below 64rem. Footer: info@kondor.ae and the four profiles. Phone numbers and emails are links (`tel:`, `mailto:`, wa.me) and stay LTR in RTL.

**Forms.** All four forms go to info@kondor.ae. No third-party service: Send checks the required fields, then opens the visitor's email app with the subject ("Memowell® website: …") and the fields composed; a line under the button says so, and a status line appears after Send. Without JavaScript the form falls back to a plain `mailto:` action. A form-service endpoint in Settings → forms still takes precedence when one is set.

**Where to find.** Amazon.ae added (home closing, product page, About availability). The store tiles flow as many as fit (min 12.5rem each; three across at 1440, 2 + 1 at 1024, one column on phones); the copy column is now `minmax(0, 1fr)` so three tiles cannot widen it (this had caused a horizontal overflow at 1024).

**How to take it.** The terrace lunch is replaced (client: the bottle was at the wrong scale and the image was weak) by the packshot — the official bottle at true size, capsules at their real proportion — framed on the bottle (focus 50% 44%), with the "Every day" glass card unchanged over its foot. Interim, until a new photograph is approved: image generation is on hold (brand plugin integrity hold), and ideas go to the client first.

**Repair.** The gluten row's styles had been dropped by mistake in the How to take it redesign (commit df4a637), so the three beats rendered as a plain list; restored, with the source line aligned to the beat text.

**Checked.** 1440, 1024, 390, reduced motion and the Arabic RTL preview of /memowell and /about; form Send with all fields filled shows the status line; no console errors; no horizontal overflow at 1024/768/390; both builds and both copy checks pass.

## 2026-11-30 — Product page: the ingredient rows appear in order; "Why gluten-free" redesigned with a narrative handoff (client, bex-web-design)

**Rows.** The four ingredient rows under the stage now rise in as each reaches the screen (opacity and 56px, `expo.out`), the body's paragraphs a beat after the title; rows arriving together come in order (0.18 s apart, `ScrollTrigger.batch`). Scrolling back above a row resets it. Marker lighting, the shared h3 word rise and the reading brightness are unchanged.

**Visitor question.** The last row ends "gluten among them; the next section explains why." — the section has to feel like the answer to that sentence, not a new topic.

**Signature transition — the travelling word.** As that row moves up, its word "gluten" lifts out of the sentence and, scrubbed with the scroll (from the word's centre at 62% of the viewport to the heading's top at 34%), flies on a slight arc and grows into the "gluten" of the heading, cross-fading from the row's blue body type to the heading's cyan display type. A slow start (cubic in-out) and a lift proportional to the distance keep it rising out of its line first. Both ends are measured live every frame while in flight, so it follows any layout or a row still settling. The heading's other words sit at 15% until the word arrives, then fade up. The flying copies are `aria-hidden`; the real words stay in the DOM.

**The section.** A deep-navy sheet (brand diagonal gradient, a cyan glow in the top end corner) with the label's arched corner; the question set large (up to 4.75rem, white, "gluten" in the label's stripe cyan; it no longer uses the shared heading line rise). The three beats run across on wide screens: one cyan line with a marker per beat; the line draws with the reading and each marker fills when the line reaches it; labels in stripe cyan, text in soft white with the key phrases in white. Below 56.25rem the beats run down with a segment between markers. The source sits under a hairline. The sheet opens from its centre (scrubbed clip-path; nothing inside is transformed, so the word's target never moves). Reduced motion and no-JS: the resolved sheet, no flight.

**How to take it.** The glass "Every day" card rises at 0.5 s (was 1.25 s), as the photograph opens.

## 2026-11-30 — Who can benefit: redesigned as a path (client, bex-web-design)

**Visitor question.** "Is any of this about me, or about my parent?" The five groups are, in the client's order, a progression: valuing memory → past mid-life → family history → mild cognitive impairment → Alzheimer's disease. The old page was one long column beside a numbered index (numbers the client removed elsewhere).

**Premise.** The page is the path itself. A rail with five stops (structural stage labels: Memory health, Past mid-life, Family history, Mild cognitive impairment, Alzheimer's disease — CMS field `eyebrow`) sits after the hero and sticks under the header while the chapters are read: the stop being read is lit and named, earlier stops fill, and the line (cyan to deep navy) fills toward the reading with the scroll. Each stop is a link to its chapter. On phones the rail shows the five dots and only the current stop by name.

**Chapters.** Each chapter: a small path of five pips with "you are here" enlarged in that stop's colour, the stage label, the heading large (sticky beside the text on wide screens), then the text with its opening paragraph set as a lead, and its sources. The ground deepens from chapter to chapter — white → the label's pale cyan → pale blues → deep navy for Alzheimer's disease, which opens with the label's arched corner; there the six listed difficulties become glass tiles, two across. Transformation: the page darkens as the reader moves along the path.

**Closing.** "Does Memowell® strengthen memory in healthy people?" returns to the light, beside its own figure set large: "86 billion" with "neurons" (decorative, `aria-hidden`; the body carries the fact). The source now sits under the text (it had been squeezed into a 30px column).

**Motion.** Each chapter arrives as a step: pips pop in, the "here" marker swells, the label and paragraphs rise, the tiles come in one by one; the figure counts up to 86. Replayed on entry, reset off screen. Reduced motion and no-JS: resolved; the rail still follows the reading when JS runs.

**Checked.** 1440, 1024, 390, reduced motion and the Arabic RTL preview (rail and fill mirrored); rail stops jump to their chapters and the active stop follows; no console errors; no horizontal overflow; both builds and both copy checks pass.

- **2026-11-30 (client).** "Before you start": the striped shape behind the photograph is now exactly the bottle label's main shape (Blob.astro MAIN, as in the doctor panel), larger (112% of the photograph's width, 108% on narrow screens), and set almost wholly behind the photograph, so only an edge shows past its top and start sides and through the arched corner; stripes kept at the same on-screen density, opacity 0.3. Mirrored in RTL. Checked at 1440, 1024, 390 and the Arabic preview; no overflow; both builds and both copy checks pass.

- **2026-11-30 (client).** "Before you start" on phones: the shape shows a little more past the photograph (top −20%, start −26% of the frame, from −11% / −16%). "What's inside": the white shape behind the bottle a very little clearer (opacity 0.84, from 0.72; blur unchanged). Both builds and both copy checks pass.

- **2026-11-30 (client).** The source line under "Why are Kondor Pharma's products gluten-free?" is removed from the page; the DOI (10.1136/gutjnl-2025-336304) stays on record in the CMS comment and the brief. Both builds and both copy checks pass.

- **2026-11-30 (client: the glass card's outline looked finely wavy and uneven).** The card's shape had not changed (CSS identical since c10453b); the brighter packshot behind it made small irregularities of the traced outline visible. The outline (both the LTR and RTL masks) is smoothed: the traced path sampled evenly in the card's true 1.64 proportion, a gentle circular Gaussian low-pass, rescaled to its original bounds and refitted as 28 even curves (from about 100). Same silhouette, no ripples. Checked at 1440 (2×); both builds and both copy checks pass.

- **2026-11-30 (client: the product note box was too big).** The product disclaimer (/memowell, /who-its-for) becomes a quiet note across the page's frame: full content width (aligned with the sections and the professional band), small text like the storage line (0.875rem, ink-soft), a small cyan-ink info icon, a hairline frame with a smaller radius and tighter padding. Copy unchanged.

- **2026-11-30 (client: the "Where to find" buttons were not good).** The three store tiles become one "choose your store" list in a white card (max 30rem): a row per listing parted by hairlines — the market code in a pale sky disc (CA, US, AE; derived from the listing's domain, decorative), the approved label ("Buy on Amazon.ca" …) in the display face, an external-link arrow. Hover and keyboard focus fill the row with the brand navy, the code disc turns translucent white and the arrow steps out in cyan. The store-host line is dropped (the label names it). Mirrored in RTL. Checked at 1440 (with hover), 1024, 390 and the Arabic preview; no overflow; both builds and both copy checks pass.

- **2026-12-01 (client: "the visitor should see the Amazon of their own region, not three buttons").** New shared `StorePicker` on the product page's "Where to find" and the home closing: one main button for the visitor's market, chosen in the browser from the device's time zone first and its language region second — Canada → "Buy on Amazon.ca", the UAE (Asia/Dubai, or an -AE language region) → "Buy on Amazon.ae", anywhere else → "Buy on Amazon.com". Nothing is stored, no location is requested and nothing is sent (no change to the privacy policy). The other listings stay one tap away under "Other Amazon stores" (a native disclosure, new UI string `other_stores`). Without JavaScript the main button is Amazon.com. Main button: a navy pill (white on the home closing's dark stage) with the market code in a disc, the approved label and an external-link arrow. All three approved labels stay in the page. The About page's availability block still lists every listing (it is the "where it is sold" reference). Tested as visitors in Toronto (CA), Dubai (AE), London (US), with an ar-AE browser in Paris (AE) and without JavaScript (US); 1440 and 390; both builds and both copy checks pass.

- **2026-12-01 (client: "for now the site launches for the UAE — use the UAE button").** New setting `launch_market` (Settings → site, CMS field "Launch market"), set to `AE`: the main "Buy" button on the product page and the home closing is "Buy on Amazon.ae" for every visitor, with or without JavaScript; the regional choice is switched off while the setting is filled. Amazon.ca and Amazon.com stay under "Other Amazon stores". Emptying the setting restores the choice by visitor region. Tested as visitors in Toronto, Dubai, London, with an ar-AE browser and without JavaScript: all show Amazon.ae; both builds and both copy checks pass.

- **2026-12-01 (client: the same site also serves Canada and other countries — "you decide what is right").** Decision and build: the main "Buy" button follows the visitor's own market — Canada → Amazon.ca, the UAE → Amazon.ae, the United States → Amazon.com — from the device's time zone first and its language region second; visitors from any other region, and visitors without JavaScript, get the default market (Settings → `default_market`: AE, the launch market; replaces `launch_market`). Because a guess can be wrong (expats, travellers, VPNs), the fallback under the button is now the conventional "Buying from another country?" (was "Other Amazon stores"): each other market by country name (new UI strings `market_names`) with its approved label under it, linking straight to that listing. Nothing stored or sent. Tested: Toronto → .ca, New York → .com, Dubai → .ae, London / Paris with ar-AE / no JavaScript → .ae; 1440 and 390; both builds and both copy checks pass. Later, on the final host, the market can be read from the request's IP country on the server for more accuracy.

- **2026-12-01 (client: the opened list of other countries looked like a dropdown form).** Under "Buying from another country?" the other markets are now small outlined pills in the same family as the main button, side by side (stacked on narrow screens): the market code in a pale disc, the approved label, an arrow; they fade in as the disclosure opens (no animation with reduced motion). Hover and focus fill a pill with ink (white on the home closing's dark stage). The white card, hairlines and country-name rows are gone; the country name is kept as the link's title. Both builds and both copy checks pass.

- **2026-12-01 (client: "why doesn't the button's hover match the site's other buttons?").** The store buttons had their own styling. They now use the site's shared buttons, so hover and focus are identical everywhere (lift, light sweep, rolling label, arrow): the visitor's store as the primary `.btn` (`.btn--light` on the home closing's dark stage), the other countries as small secondary buttons (`.btn--secondary .btn--small`, light variant on dark). The market-code discs are dropped for the same reason. Detection, default market and the disclosure are unchanged. Both builds and both copy checks pass.

- **2026-12-01 (client).** About → Availability: the Amazon buttons use the same `StorePicker` as the product page and the home closing — one main button for the visitor's market (Canada → "Memowell® on Amazon.ca", the UAE → ".ae", the United States → ".com", anywhere else and without JavaScript → the default market, AE), the others under "Buying from another country?" as small secondary buttons; the site's shared button styles and hover. Labels are the Settings → amazon_urls labels, unchanged. Tested as visitors in Toronto, Dubai (390) and London; both builds and both copy checks pass.

- **2026-12-01 (client: one wording everywhere).** The About page's Amazon labels follow the product page and the home: "Buy on Amazon.ca / .com / .ae" (Settings → amazon_urls labels; were "Memowell® on Amazon.…"). Both builds and both copy checks pass.

- **2026-12-01 (client: "it did not work — bring back the previous footer").** The footer redesign of 2026-12-01 (b9f1844: navy sheet, contact lead, display slogan) is reverted; the footer is exactly the previous one (pale panel with the wordmark and slogan, five columns, the navy base), and the shared footer motion is back to its previous form. Both builds and both copy checks pass.

- **2026-12-01 (client: "make the /memowell head like the Who benefits head — the pattern on the right that fades").** The product head shows the shared stripe field again (`.aurora::before`: the label's cyan stripes in the top end corner, fading out through a radial mask), as on every other inner-page head; it had been switched off on 2026-11-28. Bottle stage, copy and motion unchanged. Checked at 1440 and 390; both builds and both copy checks pass.

- **2026-12-01 (client: "remove the gradients behind the product").** The two soft lights inside the /memowell head's glass frame (the label's white and cyan shapes, blurred and blended as light) are removed; the clear glass frame and the official bottle with its shadow stay. Checked at 1440; both builds and both copy checks pass.

- **2026-12-01 (client, after reviewing a trial).** /memowell head: the glass frame behind the bottle is removed (the bottle stands on the head's gradient with its own shadow, a little larger: 52% of the stage, from 46%), and the stripe field is quieter on this head — opacity 0.2 (shared value 0.32) and desaturated (`saturate(0.35)`), so the stripes read as a pale blue-grey rather than cyan. Other heads unchanged. Both builds and both copy checks pass.

- **2026-12-01 (client).** "What's inside": the bottle rises a little sooner after the stage enters (0.3 s, was 0.6 s); the capsules slide out 0.4 s later as before (0.7 s, was 1.0 s). Both builds and both copy checks pass.

- **2026-12-01 (client: "the other pages' heads like this one").** The quieter stripe field of the /memowell head is now the shared value for every page head (Who benefits, Science, Memory health, About, legal pages and article heads): `.aurora::before` at opacity 0.2 (was 0.32) with `saturate(0.35)`. The product-only override is removed. The home hero keeps no stripe field, as before. Both builds and both copy checks pass.

- **2026-12-01 (client: "why does the Science head have a bubble? remove it").** The faint white label shape that the shared page head drew on its far side when there was no photograph (Science, Privacy, Terms) is removed from `PageHead`; those heads now carry only the stripe field, like the others. Both builds and both copy checks pass.

## 2026-12-01 — Who can benefit: rebuilt calm and orderly (client: "why is this page so broken and messy?", bex-web-design)

**What read as broken (observed on the live page).** A sticky "path" rail floated as a second bar under the header, so text slid visibly under two stacked bars; sticky chapter titles stayed pinned while text scrolled past, so the previous title poked out under the header; reading sizes changed inside each section (a large opening paragraph, then small grey text); the ground changed colour every section and the dark Alzheimer's section overlapped the one above with an arched corner; decorative pips and a large "you are here" dot meant little.

**Now.** Nothing is sticky. (1) The page head with its photograph, unchanged. (2) "On this page": the five groups in the client's order as five quiet tiles (stage label, the group's heading, a down arrow), each a link to its section; three across on tablets, a list on phones. (3) The five sections in one layout: a small cyan dot and stage label, the title (up to 2.75rem) on the start side; the approved text on the end side in one reading size (1.0625rem / 1.7), the six difficulties as small white tiles, sources under a hairline; sections alternate white and pale grounds. (4) The closing question in a pale sky panel with the label's arched corner, "86 billion / neurons" beside it. Copy unchanged; stage labels structural. Motion: each block rises in once as it reaches the screen; the tiles step in. Reduced motion and no-JS: the page as is.

**Site-wide fix found here.** Anchor links landed too low with motion: Lenis was given `offset: -110` on top of html's `scroll-padding-top`, so the offset counted twice. Lenis now uses the page's scroll padding alone; with or without motion an anchor lands just under the header (checked: all five tiles at 1440 and 390, reduced motion).

**Checked.** 1440, 1024, 390, reduced motion and the Arabic RTL preview: no console errors, no overflow; both builds and both copy checks pass.

- **2026-12-01 (client: "no need for On this page; give each group of people a picture in its frame, and lay the frames out so they appear one by one on screen as you scroll; Framer Motion / Framer Marketplace patterns are fine").** "On this page" is removed. Each of the five groups is now a framed card: a white frame with the label's arched corner (on the start-top corner, the end-top corner when flipped), its photograph on one side and the stage label, title, approved text and sources on the other; photograph and text swap sides card to card; on tablets and phones the photograph sits above the text. Photographs are reused from the site's library (generation is on hold): Memory health — terrace lunch (`wellness-lunch`); Past mid-life — seaside walk (`caregiver-walk`); Family history — mother and daughter over tea (`family-pause`); MCI — consultation (`doctor-office`); Alzheimer's — father and son at the wall calendar (`caregiver-planner`). The closing panel stays. **Motion** (a Framer-style scroll reveal, built with GSAP since the site is Astro, not React): each frame rises 160px (90px on phones), grows from 92% and fades in as its top travels from the bottom of the screen to 60% up, scrubbed so it follows the scroll both ways; inside, the photograph opens from a narrower rounded window and settles from 1.22× zoom, and the text follows a beat behind. Shared heading motion is switched off inside the cards (it collided with the reveal). Reduced motion and no-JS: the cards stand in place. Checked at 1440, 390, mid-reveal, reduced motion and the Arabic preview; no console errors, no overflow; both builds and both copy checks pass.

- **2026-12-01 (client: the closing "86 billion" should differ from the cards above, and the figure should move).** The closing is now a full-width deep-navy band (rounded top corners, a cyan glow behind the figure), not a framed card. A canvas field of small points — the neurons — fills it; with motion they drift very slowly, and now and then one dims out while another lights (the text's subject: cells lost over time); it only runs while the band is on screen. "86 billion" sits large on the start side ("86" cyan, "billion" white, up to 10.5rem): on entry "86" counts up from 0 (2.2 s, `expo.out`), "billion" rises from a mask, "neurons" and the text follow; it resets once the band is back below the screen. Figure and field are decorative (aria-hidden); the approved text carries the fact. Reduced motion and no-JS: the resolved figure over a still field. Checked at 1440 (mid-count and resolved), 1024, 390, reduced motion and the Arabic preview; no console errors, no overflow; both builds and both copy checks pass.

- **2026-12-01 (client: "this part isn't needed on this page any more").** /who-its-for no longer ends with the professional band ("Are you a doctor, pharmacist or dietitian?"); the page closes with the navy "86 billion" band, then the product disclaimer (kept: fixed client text required at the end of this page, brief Part 4). The band stays on the other pages. Both builds and both copy checks pass.

- **2026-12-01 (client: "remove the warning box too").** The product disclaimer is removed from /who-its-for at the client's request (it was fixed client text required there by the brief; the brief and the copy checker are updated to record the decision). It stays at the end of /memowell; the general disclaimer stays in the footer of every page. /who-its-for now ends with the "86 billion" band. Both builds and both copy checks pass.

## 2026-12-01 — Every inner-page hero text-only (client)

The client asked for every page hero without an image, sized and laid out like the text-only heads (Science, legal pages). Removed from the heads: the product bottle in its stage (/memowell), the consultation photograph (/who-its-for), the seaside walk (/memory-health), Kondor Pharma's logo plate (/about). The photographs stay in the CMS. `PageHead` is now one stacked, text-only hero: optional breadcrumb and note, the kicker, the title (up to 5.5rem, max 16ch; `wide` 20ch), then the intro (lead size, max 44rem) and any actions or links passed in (About's button and jump links, Memory health's categories), on the brand gradient with the quiet stripe field in the end corner. A two-column split was tried first and rejected on review: with long intros the title sank to the bottom with a large empty space above it, and on tablets the intro column was too narrow. Science's wide photograph under its head is a content photograph and is unchanged. Checked /memowell, /who-its-for, /science, /memory-health, /about, /privacy at 1440 and the product, About and Memory health heads at 1024 and 390; no console errors, no overflow; both builds and both copy checks pass.

- **2026-12-01 (client).** Science (/science): the photograph under the head (`hcp-evidence`) and the italic notice above the title ("This section is written for healthcare professionals…") are removed; the head is now the same text-only hero as every other page. The notice is kept on record in the CMS comment and the brief; the photograph stays in the CMS. Both builds and both copy checks pass.

- **2026-12-01 (client: "shouldn't the hero text be centred?").** Every inner-page hero is now centred on the page's axis: kicker, title, intro (max 40rem) and any actions or links (About's button and jump links, Memory health's categories). Checked /memowell, /who-its-for, /science, /memory-health, /about, /privacy at 1440 and the product, About and Memory health heads at 1024 and 390; no console errors, no overflow; both builds and both copy checks pass.

## 2026-12-01 — Three defects reported by the client, fixed

1. **Home "Who can benefit" gallery showed a thin sliver and an empty frame.** Each group change runs a GSAP Flip (frames set `position: absolute` while they resize). When the reader scrolled on before a flip finished, `Flip.killFlipsOf(frames)` stopped it mid-way and left the frames absolute at in-between sizes. It now completes the interrupted flip (`killFlipsOf(frames, true)`), so the gallery always settles into its grid (stress-tested with fast back-and-forth scrolling). Also: the first group's frame borrowed the product page's "How to take it" photo, which became the packshot on 2026-11-30, so a bottle stood in for "people who value memory"; it now names the terrace lunch photograph directly.
2. **Home closing: a dark rectangle behind "Buy on Amazon.ae".** The store picker added the shared `.is-dark` class for its dark variant, and `.is-dark` paints the brand gradient as a background. The class is removed; the dark variant styles its secondary buttons directly.
3. **/memowell "What's inside": the motion did not seem to run on the first visit.** The bottle image loaded lazily, so on a first, uncached visit it arrived after its rise had already played. The bottle now loads eagerly and the entrance waits until the image is decoded (checked on a cold cache with a throttled connection: the bottle fades and rises visibly).

Both builds and both copy checks pass.

- **2026-12-01 (client: the home "What's inside Memowell®" 3D scene did not run on a first visit).** The scene's renderer was built only once the visitor paused scrolling (or when the section came within 60% of a screen). A reader who kept scrolling on a first, uncached visit reached the section before it was built, so the opening chapter (the dust arriving) played on the poster and the 3D appeared late. The build now starts as soon as the hero entrance has settled (in idle time, at most 400 ms later) and in any case once the section is within one and a half screens. Checked on a cold cache with a throttled connection and continuous scrolling: the scene is ready while the section is still below the screen (it was 650px into view before). Both builds and both copy checks pass.

- **2026-12-01 (client: the home "Who can benefit" gallery still showed a sliver).** The real cause was CSS, not the motion: in the focused state (one featured photograph over four thumbnails) the contact sheet's rule that makes photographs 4 and 5 three columns wide still won (Astro's scoping attribute gave it higher specificity), so thumbnails took uneven widths, the grid grew implicit columns and the featured photograph could collapse to a sliver — most visibly on wide screens (reproduced at 3440×1300). The focused-state rules now carry `:nth-child(n)` to outrank it: the featured photograph fills its row and the four thumbnails are equal (checked at 3440 and 1440, every group). The earlier fix (completing interrupted flips) stays. Both builds and both copy checks pass.

- **2026-12-01 (client: the /memowell hero intro is too long).** The intro keeps two approved sentences: "Memowell® is a dietary supplement for memory and cognitive health." and "It is a supplement, not a medicine, and it is not a substitute for anything your doctor has prescribed." The bottle and licence sentences are dropped from the hero, since "Where to find Memowell®" gives both (90 vegetarian capsules, NPN 80107357). The "not a medicine" sentence stays: it appears nowhere else on the page. Client to confirm. Both builds and both copy checks pass.

- **2026-12-01 (client: shorten the other heroes too).** Hero intros cut to their first approved sentence(s), no new wording: Who it's for keeps "Five situations… — that conversation belongs with a doctor." (drops "But it will tell you whether the research is relevant to you at all."); About keeps "Kondor Pharma is a Canadian company working on boswellic acid formulations." (K-Vie™ and NPN are given lower on the page); Science keeps the composition sentence (drops "Licensed in Canada under NPN 80107357.", given in the composition and summary); Memory health keeps "Articles on memory, cognition and the research behind them." (drops the review and sourcing sentence; each article shows its review and sources). Recorded in the brief; client to confirm. Both builds and both copy checks pass.

## 2026-12-01 — Hero descriptions rewritten (client: review as a UX copywriter)

Each hero now answers the visitor's first question — what this page is, for whom, and what they will find — in one or two sentences, from facts already approved on the site; safety messages are kept; no banned words. Needs client / scientific-officer approval (recorded in the brief).

- **/memowell:** "Memowell® is a dietary supplement for memory and cognitive health, not a medicine. See what is inside each capsule, how to take it and what to check before you start." (keeps the "not a medicine" message; names the page's three sections)
- **/who-its-for:** "Five groups of people for whom the research on Memowell® is relevant, from those who simply value their memory to people living with Alzheimer's disease. Find yours, then talk it over with your doctor." (the range of the five groups; the doctor step replaces "not a diagnosis")
- **/science:** "Study designs, results, composition and administration of Memowell®, with their published sources. Written for doctors, pharmacists and dietitians." (says who it is for, now that the notice is gone)
- **/memory-health:** "Plain-language articles on memory, Alzheimer's disease, inflammation and caring for someone with memory loss, each with its sources." (the four categories)
- **/about:** "Kondor Pharma is the Canadian company that developed K-Vie™ and makes Memowell®. Find where Memowell® is sold, how to become a partner and how to get in touch." (the page's three sections)

Both builds and both copy checks pass.

- **2026-12-01 (client: the Alzheimer's card on /who-its-for was much bigger than the others).** Measured at 1440: 1263px against 569–782px; its approved text is about twice as long (three paragraphs and the list of six). Moving the list into a full-width strip was tried and did not reduce the height, so each card now shows its first paragraph and the rest of its approved text opens in place under a "Read more" pill (native disclosure; "Show less" moves below the opened text; the opened text fades in, not with reduced motion; ScrollTrigger re-measures on toggle). Cards with a single paragraph (family history, MCI) are unchanged. Card heights at 1440 are now 521–767px. All text stays in the page, in order. New UI strings `read_more`, `read_less`. Both builds and both copy checks pass.

- **2026-12-01 (client).** /who-its-for: the five cards take the header bar's width (`calc(100% - 2 × gutter)`, max `--max + 2 × gutter − 2rem`) instead of the narrower content column, so their edges line up with the navigation bar (checked at 1440, 1024, 390 and 3440: identical edges). Both builds and both copy checks pass.

- **2026-12-01 (client: apply the header-bar width to the other framed panels).** New shared utility `.to-bar` (global.css): a framed panel inside `.wrap` steps out to the header bar's width (`margin-inline: −max(0, min(gutter − 1rem, (100vw − 2·gutter − max)/2))`, equal to the content column where the viewport is narrow). Applied to the gluten sheet and the doctor panel on /memowell, the product disclaimer box (its fixed `width: 100%` removed so it can widen) and the professional band on every page that shows it. The /who-its-for cards use the same width. Not applied to the Science data table (content, not a panel) or the home page (its sections are full-bleed). Measured at 3440, 1920, 1440, 1360, 1280, 1024 and 390: edges identical to the header bar, no horizontal overflow. Both builds and both copy checks pass.

- **2026-12-01 (client).** The page-name eyebrow above the hero title (e.g. "WHO BENEFITS", "MEMORY HEALTH") is removed from every inner-page hero (`PageHead` no longer renders `kicker`): the navigation already marks the current page and the title names it; on Memory health it repeated the title word for word. Article heads keep their category label (real information). Both builds and both copy checks pass.

## 2026-12-01 — Science (/science) redesigned in line with Who it's for (client, bex-web-design)

**Before.** A numbered "On this page" index of seven pills (numbering the client has removed elsewhere), then long open entries on hairlines in one narrow column (up to 410 words each), a 1360px-wide table, and two forms on hairlines; the page read as one undifferentiated wall of text.

**Now.** The shared text-only centred hero (no eyebrow). The numbered index is removed. Each section is a framed white card at the header bar's width with the label's arched corner (alternating corner), rising in with the scroll as on Who it's for (scrubbed: up from 140px, 94% → 100%, fading in; 80px on phones): the title on the start side, the text on the end side in one reading size (1.0625rem / 1.7); sections over about 180 words show their first paragraph and open the rest under "Read more" (What the studies showed, mechanism, assessment); the studies table and the trial chart span the card; sources under a hairline at the card's foot. The two forms close the page in a deep-navy band (rounded top corners, cyan glow) as two white cards side by side (stacked below 64rem), each with its arched corner; they step in once. Copy, table data and form fields unchanged. Shared heading motion is switched off inside the cards and forms (it collided with the reveal). Reduced motion and no-JS: everything in place.

**Checked.** 1440, 1024, 390, reduced motion and the Arabic RTL preview (mirrored); "Read more" open and closed; no console errors, no overflow; both builds and both copy checks pass.

## 2026-12-01 — Science rebuilt as a clinical dossier (client: "the combined direction"; replaces the same-day card version)

**Why.** The client rejected the card version: it copied Who it's for (cards, Read more) onto a page with a different audience and job. Who it's for is about people; Science is evidence for doctors, pharmacists and dietitians. Three directions were proposed (dossier, mechanism pathway, combined); the client chose the combined one.

**Grammar.** The page reads like a clinical paper. Each section opens on a heavy ink rule that draws across as it arrives; a narrow start rail carries its dossier label (Background, Evidence, Results, Composition, Mechanism, Monitoring, With standard care, Scientific affairs) and, where useful, margin notes; the main column holds the heading, one sentence of the section's own approved text set large on a cyan rule (the key line, aria-hidden — the full text keeps it), and the full approved text, in two columns on wide screens. No cards, no Read more: the whole text stays open, with form carrying the argument.

**Three signature moments.**
1. **Results:** the headline figures from the studies table — "+3.11 MMSE points vs placebo at six months" (largest, blue → cyan), "1.65 CDR-SOB difference", "85 patients" — count up from zero when they reach the screen, with the design line (randomised, placebo-controlled, 6 months · p < 0.0001); then the trial chart and the text.
2. **Mechanism:** a pathway built from the approved text — inflammatory molecules → inflammatory enzymes (lipoxygenase · cyclooxygenase · beta-secretase · kinase enzymes) → amyloid-beta and tau protein aggregates → forgetfulness and decline of memory. With the scroll the steps light one by one; then "Compounds in the Memowell® capsule — inhibit the activity of inflammatory enzymes" arrives above the enzymes step with a T-bar onto it, the enzymes step turns cyan, the arrows after it turn to dashes and the later steps fade. Vertical on phones; a hidden caption gives the chain in text.
3. **Monitoring:** a follow-up timeline (before starting: blood test (CBC) · every 6 months: MMSE, compared period to period · after about six months: repeat the blood test) that fills and lights stop by stop, beside a navy CBC panel where CRP, ESR, neutrophils and the neutrophil : lymphocyte ratio move down and lymphocytes up, in turn.

**Also.** Studies as a journal table (heavy rules top and bottom, no fills). Composition as a product-information sheet (label | value rows between heavy rules, the label caveat as a note; rail notes 333 mg K-Vie™ per capsule · 40% boswellic acids · 90 vegetarian capsules). The forms close on a quiet "desk" (pale ground), side by side. Reduced motion and no-JS: the resolved dossier (figures final, pathway blocked, markers in place).

**Content.** New structural fields in professionals.yml (eyebrow, key_line, rail, figures, figure_note, pathway, timeline, markers, markers_label). Key lines are verbatim sentences of each section; figures, pathway, timeline and marker labels are taken from the approved text and the studies table. No claim added; still for client / scientific-officer review.

**Checked.** 1440, 390 and the Arabic RTL preview: figures mid-count and final (+3.11, 1.65, 85), pathway stages (steps light 1→4, then blocked), monitoring resolved; reduced-motion full page; no console errors, no overflow; both builds and both copy checks pass.

- **2026-12-01 (client: the heavy rule above the first section is a divider with nothing above it).** The first dossier section (Background) has no rule; it follows the hero directly, with less top space. The rule now only divides sections. Both builds and both copy checks pass.

- **2026-12-01 (client: open "Chart as a table" by default; engaging motion for the charts and tables).** The trial chart's table view is open by default (`<details open>`). **Chart motion:** when it reaches the screen the zero line draws across and the grid fades in; then each group builds — placebo of both panels first, then K-Vie™ — the box grows out of the zero line to its quartiles, the whiskers extend from the box, their caps, the median and the mean appear, the outliers drop into place with a small bounce; last the significance stars pop above K-Vie™. Box and whiskers are animated through their SVG attributes (not transforms), so every mark ends exactly on its drawn value (checked against the table). The table view then wipes in row by row. **Studies table:** the column heads drop in, then each row wipes in from the reading start (cell by cell), its DOI links settling last. All replay on re-entry from below; reduced motion and no-JS show the finished chart and tables. Also fixed: with the table open, its minimum width widened the dossier's main column on phones (horizontal overflow); the column is now `minmax(0, 1fr)` and the table scrolls in its own box. Checked at 1440 (mid and end), 390 and reduced motion; no console errors, no overflow; both builds and both copy checks pass.

## 2026-12-01 — About redesigned (client: "the combined direction", bex-web-design)

**Before.** Three full forms stacked (about half the page), the company's real material (two offices, the Canadian licence, the UAE launch, three products) without any form of its own.

**Now, four chapters, each in its own form.**
1. **The route ("Where to find Memowell®").** The company's two offices as the two ends of an arc: Canada (Kondor Pharma Inc., Markham, with "Licensed under NPN 80107357.") and the United Arab Emirates (Kondor Medical, Dubai), each with its address and contact lines. With motion the arc draws with the scroll (scrubbed) and each office card rises as the line reaches its end; on phones the arc is dropped and the ends stack. Then "Other markets" with its contact action and the Amazon line with the market-based store picker. No market registration is implied: the ends are offices (facts), and the registration note stays a preview-only gap.
2. **The family.** Memowell® (its logo, linking to /memowell), Strowell and Genuwell (linking to kondorpharma.com) as three marks, each in its own colour family; the card fills with its tint on hover.
3. **Partners.** The product as a short specification sheet (The product · Supporting material, between heavy rules; the colon kept for the approved text), the catalogue action and "Talk to us", which opens the partnership tab of the desk; the photograph opens from its corner.
4. **The contact desk.** One card with three tabs (General questions · Scientific enquiries — healthcare professionals · Distribution and partnership) and a navy ink that slides to the chosen tab; the form changes in place and fades in. Arrow keys move between tabs (mirrored in RTL), Home/End jump; any link to #general, #scientific or #partnership (and arriving with that hash) opens the tab and brings the desk into view. Without JavaScript all three forms stand in order. The social profiles sit under the intro.

**Checked.** 1440, 390 and the Arabic RTL preview: route drawing (0 → 1 with the scroll), tabs by click, keyboard and deep links (partners button → partnership; /about#scientific), no console errors, no overflow. Fixed in review: in RTL "Kondor Pharma Inc." rendered ".Kondor Pharma Inc" (English names now keep their own direction); the Canada email wrapped mid-address (wider card). Both builds and both copy checks pass.

## 2026-12-01 — About: the company chapters in Kondor Pharma's own identity; product packshots in the family (client)

**Source.** The client's Kondor Pharma stationery presentation (kondor-stationery-presentation-V2.html, 33 steps): palette #134F94 blue and #55B947 leaf green, Prompt, the leaf-and-line signature ("Leaf and organic shapes merge into one flowing line — the line becomes the signature of the letterhead"), the Blue Wave, the frosted panel. Endorsed-brand rule: the company speaks in its own identity only where the page is about the company; the header, footer, buttons, partners sheet and contact desk stay on the Memowell® system.

**Now.**
- **The maker's signature (new, between the hero and the route; no new copy).** The Kondor Pharma mark (vector, taken from the presentation; `src/assets/brand/kondor-pharma-logo.svg`, also in `public/brand/`) between two line pairs, blue and green; each pair runs in from its edge and ends at the mark's side. With the scroll the lines draw in, the mark rises as they meet and the leaf settles last. Links to kondorpharma.com.
- **The route.** Two lines, Kondor blue and leaf green (the green a beat behind), instead of one cyan line; Canada pin blue, UAE pin green; the heading in Prompt, Kondor blue; country labels in Prompt.
- **The family (client: "put the product images in the buttons").** A Kondor-blue chapter with the Blue Wave at its foot (two translucent hills, white and green, with their crest lines; it rises with the scroll). Memowell®, Strowell and Genuwell are frosted panels, each with its packshot standing on its own tint and blob, the name in Prompt in the product colour, and a round arrow (external for kondorpharma.com). Hover: the bottle lifts and tilts, the blob turns, the arrow fills. On a phone each panel is a row (bottle beside the name).
- **Packshots.** The Kondor brand masters (Kondor studio, the official front cutouts of the 90-capsule bottles, transparent, 1365 × 2048), trimmed and exported at 640 px high: `public/img/products/{memowell,strowell,genuwell}-pack.webp`. *First published the same day with the small catalogue renders (about 105 × 195 px); replaced at the client's direction ("the Kondor studio has the images").* Inflawell is not shown: the client removed it on 2026-11-22.
- **Prompt.** The SemiBold TTF embedded in the presentation (OFL 1.1; `public/fonts/prompt-600.ttf` with `PROMPT-LICENSE.txt`), declared only on the About page and used only for the company-chapter headings and product names; the Arabic page keeps IBM Plex Sans Arabic.

**Not used (deliberately).** The Vertical Bar (clashes with the framed panels); the "Care you can trust, every day." sign line (not approved copy).

**Checked.** 1440, 820, 390, reduced motion and the Arabic RTL preview: lines meeting the mark, route, family resolved and hover; Prompt loaded; no console errors, no overflow. Both builds and both copy checks pass.

**UAE company name (resolved, client: "take it from the Kondor studio").** The Kondor brand guidebook (G33-R03, p851: "Write names and trademarks exactly. Kondor Pharma; Kondor Medical (Dubai distributor)") fixes **Kondor Medical**, as the site already has it; the presentation's "Kondor Medica Inc." is not the controlled form. The same naming control (p873) writes **Strowell®** and **Genuwell®** with the symbol on first mention per page: the family panels now carry it (the copy deck's item titles stay as supplied; the view adds the mark).
- **2026-12-01 (fix).** The packshots stayed at their entrance pose (36 px low, tilted 4°, clipped by the stage): the hover lift and the entrance motion both wrote `transform`. The hover now uses the separate `translate`/`rotate` properties (one writer each); the bottles settle upright inside the stage. Product names set with a small raised ®; the stage a little taller now that the masters allow it.

## 2026-12-01 — About: the family as a shelf on the wave; hero text-only; lines and route removed (client, bex-web-design)

**Client feedback.** "The product cards are very ugly" (redesign with bex-web-design; of three directions the client chose **A, the shelf on the wave**). "The buttons don't belong in the hero." "The aimless lines on both sides, and the route between Canada and the UAE, are not a good idea at all."

**Why the cards failed.** A frame inside a frame (tinted box in a white frosted card on blue), muddy translucent blobs fighting Kondor blue, a small bottle in a big generic shop card, and the product name repeated in large type beside the same name on the pack.

**Now.**
- **The family — a shelf on the wave.** No cards. Kondor's Blue Wave ends in one straight leaf-green line (fading at both ends) and the three brand-master bottles stand on it at one fixed height (`--pack-h`; real proportions, the layout adapts around them). Behind them the white wave crest; below the line a light green wave. Under each bottle its name (Prompt, small raised ®) and an arrow (Memowell® page) or external mark (kondorpharma.com); bottle and name are one link. Hover/focus: the bottle lifts off the line in a halo of its own colour, the name underlines, the other two step back by tone only (packaging stays opaque; never transparency). Motion: the wave's lines draw and its hills fade up with the scroll; the bottles then rise one by one out of the line (each well ends on the line) and their names follow. Phones: the three bottles stay side by side on the line, smaller; the wave below is shorter. Measured: every bottle's base sits exactly on the line (1440, 820, 390, Arabic, reduced motion).
- **Hero text-only**, like every other inner page: "Visit kondorpharma.com" and the Availability · Partners · Contact pills removed from it.
- **The maker's sign** (between hero and offices): the Kondor Pharma mark with "Visit kondorpharma.com" under it (the approved action, moved here); the mark rises, the leaf settles, the link follows. The side lines are gone.
- **The offices**: the arc and pins are gone; Canada and the UAE are two cards side by side under their country names, rising in turn.

**Engineering note.** Two "stuck" states (bottles at their entrance pose, names invisible) had one cause: a CSS transition and GSAP writing the same property. Hover now uses separate properties (`translate`, `filter`, `color`); GSAP owns `transform` and `opacity`.

## 2026-12-01 — No drop shadows under photographs (client)

**Client.** The partners photograph's heavy shadow looked generic, "AI-like". **Now.** The shared Photo component has no shadow in any variant (portrait: About partners and two on the home page; card: two on /memowell; wide: unused). A photograph sits flat on the page, defined by its own edge and corner radius.
- **2026-12-01 (client: "fix them").** Buttons are flat across the site: no drop shadow and no hover lift; hover changes colour only (the rolling label and arrow nudge stay). On About the office cards, the contact desk and its tab ink lose their shadows too; the cards keep their 1px line. The floating header bar and its menu keep their shadow (it separates them from the page beneath).
- **2026-12-01 (client).** The preview-only "market registration status" pending note removed from the availability row; the gap stays in brief Part 9.


## 2026-12-07 — About: the offices redrawn, two directions for the client to choose (bex-web-design)

**Client.** "This section has turned out very bad" (the two framed office cards with country labels above them and a loose availability row under a rule). Of three proposed directions the client asked to **see A and B built** before choosing.

**Both, same markup and copy** (`.offices`; offices from Settings → contact, markets and Amazon from the availability page; no card, no shadow, no frame):
- each office: the country as a large Prompt heading in Kondor blue (h3), then company and address, the NPN as one plain line (Canada), then the contact lines as a small directory (uppercase label · value, hairline between rows). Rows line up across the two offices (CSS subgrid), so both contact lists start on the same line.
- **A — the sheet.** One typographic directory inside the page width, in the language of the partners spec sheet: a heavy ink rule on top and bottom, a hairline down the middle between Canada and the UAE, and the other-markets / Amazon row closing the same sheet on the same two columns.
- **B — the halves.** A full-width band split down the middle: Canada on white, the UAE on a very light Kondor-blue tint (`#eaf1f9`), each half's content aligned to the page width. Below it a Kondor-blue strip with "Other markets" (outline button in white) and the Amazon button in white with "Buying from another country?".
- Motion (both): the content of each office rises line by line (not the tinted block itself), then the market row. Phones: one column; in B the halves stack as two full-width bands.
- **Preview switch:** the preview build shows A; `/about?offices=b` (and `/ar/about?offices=b`) shows B. The switch is a preview-only script and is not in the production build. The unchosen direction and the switch are removed once the client decides.

**Checked.** 1440, 820, 390, reduced motion and the Arabic RTL preview for both: rows aligned, contact values sit beside their labels in RTL, no overflow, no console errors. Both builds and both copy checks pass.
- **2026-12-07 (client: "A, but lower — at the end of the page").** Direction **A, the sheet**, chosen; B (the halves) and the preview-only `?offices=b` switch are removed. The section now closes the About page: maker's sign → family → partners → contact desk → **where to find Memowell®** → the professional band. Links to `/about#availability` (menu, home) still land on it. The maker's sign now leads straight into the family shelf.

## 2026-12-07 — About: curved section edges and one shape across a border (client: direction C)

**Client.** Reference: a site whose sections are divided by soft coloured fields with curved edges and large, quiet organic shapes behind the content. Of three proposed directions the client chose **C** (curved edges plus a brand shape that crosses a border), on About first.

**Now (About only).**
- **Two edge languages, one per brand.** Kondor chapters meet their neighbours on the Blue Wave's crest (the same wave as the family shelf): the white maker's sign → the Kondor-blue family; the contact desk's ice field → the white "Where to find Memowell®" sheet. The Memowell chapters meet on one broad, uneven swell taken from the top of the label blob: partners (white) → the contact desk, which is now a flat ice field (`--paper-2`) instead of a white-to-ice gradient. Each edge is an SVG cap in the colour of the section above, drawn at the top of the section below (`.ab-edge`); mirrored in RTL.
- **One shape across a border.** A large label blob in two pale blues (`#edf3fa` → `#dce8f5`, no stripes, no drops) lies across the partners / contact border on the end side, half in each section: behind the partners photograph and the contact card, so it ties the two Memowell chapters together. It drifts slowly with the scroll (rises and turns a few degrees, scrubbed; GSAP owns its transform). Reduced motion: it rests in place. Phones: wider and further out, still across the border. Horizontal overflow clipped on the desk section.
- **Not used from the reference:** text shadows, card shadows, small bubbles, shapes on dark sections.

**Checked.** 1440, 820, 390, reduced motion and the Arabic RTL preview: edges flush with the sections, the shape behind content, no horizontal overflow, no console errors. Both builds and both copy checks pass.

## 2026-12-07 — About: Kondor Pharma becomes a full chapter (client: design 2, "the path into the wave")

**Client.** The first view showed three sections at once, and the middle one (the maker's sign) held only a logo and a link while the company description sat in the hero. The company description moves out of the hero into its own section, with the logo, the link and more about the company. Copy approved; "help prevent memory loss" kept at the client's direction; the Persian-name idea dropped.

**Copy (BRIEF Part 4 ABOUT, source kondorpharma.com).** The hero keeps only the guide sentence ("Find where Memowell® is sold, how to become a partner and how to get in touch."). The new `company` section holds:
- the lead;
- the origin, manufacture and mission paragraph;
- the two offices (Markham · Dubai), with no head-office claim;
- four development steps: Find · Test · Study · Trial.

"Help prevent memory loss" is flagged for the scientific officer and the UAE regulatory review.

**Design.**
- Kondor identity, white field. On the start side sit the full Kondor logo, the "Visit kondorpharma.com" link and the offices line. On the end side sit the lead in Prompt (Kondor blue) and the body.
- Below them, the four steps sit on one green line that comes in from the page edge. Each step has a tick, a number, a title and one line of text.
- The line continues into the family section as a green stroke along the crest of its Blue Wave, so the company's method runs straight into its products.
- **Motion:** the logo's leaf settles and the two columns rise. The green line draws with the scroll, and each step appears as the line reaches it. The wave's crest then draws as the family section arrives. Only CSS `--p` and `--c` are scrubbed; GSAP owns opacity and transform.
- **Reduced motion and no JS:** everything is drawn.
- **Tablet:** two rows of steps, each step carrying its own stretch of the line.
- **Phones:** one column, with the line running down the start side and the ticks pointing in.
- **RTL:** mirrored.
- The old maker's sign is removed.

**Checked.**
- Renders at 1440, 820 and 390, with reduced motion and in the Arabic RTL preview. The line, steps and crest are drawn in order. There is no horizontal overflow and no console errors.
- Both builds and both copy checks pass.
- **2026-12-07 (client: "why does the green line run to the end? shorter is better").** The steps line no longer runs out to the viewport edges. It now spans exactly the content width, from the first step's tick to the end of the fourth column, still fading at its end (the start side in RTL). The link to the wave is carried by the crest stroke alone.
- **2026-12-07 (client: "the idea of joining the wave was good but it was cut off; make the green line, with the scroll, carry on and become the wave, and the wave take shape with it").** The steps line now really becomes the wave's edge:
  - **One continuous line.** After the fourth step the line turns down on a rounded corner just outside the content, drops past the steps, and turns again into the top edge of "Other Kondor Pharma products".
  - **The wave forms with the line.** The products section starts with a flat top. As the line runs along it (towards the start side), the Blue Wave rises out of the flat edge just behind the line's head, and the green stroke traces the edge as it forms.
  - **Measurement.** The turn and drop are measured from the live layout. The edge's shape and stroke are rebuilt in the wave's own units on every scroll update, so the line and the wave stay joined at every width.
  - **Scroll range.** One scrubbed range runs from the end of the steps to the products section reaching the upper fifth of the screen. It is split between the drop and the edge by their lengths, so the line moves at an even pace.
  - **Tablet.** The line leaves from the end of step 4's own stretch.
  - **Phones.** The vertical line runs on down the start side and turns into the edge towards the far side.
  - **RTL.** Mirrored.
  - **Reduced motion.** The finished state is drawn once: line in, wave formed. Without JavaScript the wave keeps its full green crest.
  - **Fades removed.** The fades at the end of the steps line are removed so the line connects.
  - **Checked.** 1920, 1440, 820 and 390, mid and end states, reduced motion and Arabic RTL. The line stays connected, there is no overflow and there are no console errors.
- **2026-12-07 (client: "the green line shouldn't enter in the middle of the wave; it should enter at the wave's right end").** On screens wider than the content, the drop sat at the end of the content and so met the wave in its middle. Now, after the fourth step, the line runs on to just inside the screen's end edge (8–22 px from it), turns down there and enters the wave at its end, then runs along the whole wave. RTL: the left end. Tablet: the same, from step 4's stretch. Phones were already entering at the end. Checked at 1400, 1440, 1920 (reduced motion), 820 and Arabic RTL.
- **2026-12-07 (client: "it still doesn't enter at the wave's last point; instead of turning 90° straight down, let it go wavy and slanted until it reaches the wave's edge").** The orthogonal turn-and-drop is replaced by one flowing, slanted S:
  - **Path.** It leaves the end of the steps line horizontally, bends down, eases back towards the end side, and lands exactly on the wave's end point at the screen edge (the left edge in RTL).
  - **Shape.** Two cubic segments; the inflection sits about a third of the way across and just under halfway down.
  - **Along the wave.** From that point the green runs back along the whole wave, and the wave rises out of a flat edge behind it, starting from that end.
  - **Margins.** On narrow margins (1400–1440) the S is steep. Its first handle is limited to the room available, so the bend stays clean.
  - **Phones.** The vertical line flows on down and lands on the wave's end point at the start edge.
  - **Checked.** 2400, 2000 RTL, 1920, 1440 (reduced motion), 1400, 820 and 390. No overflow, no console errors.
- **2026-12-07 (client: "make the wave's curve join the line beautifully, a downward curve suits it better" and "why does the line break while scrolling? fix it").**
  - **The break.** The steps line and the S-plus-wave were driven by two separate scroll triggers whose ranges touched. Each smooths its own catch-up, so during a fast scroll one could lag the other and a gap opened at the corner. One scrubbed trigger now drives the whole run, from the steps line through the S to the wave's edge. A second, non-animating trigger only measures where the steps end, to split that one progress value. Measured while scrolling continuously at 2560, 1440 and Arabic RTL 2000: the gap between the end of the steps line and the start of the S is 0 px at every frame.
  - **The join.** The wave's end-side point is lifted almost to the top of the cap (y 2 of 120). From there the wave leaves downward over a wide, rounded shoulder (1430/52 → 1396/70 → 1310/74) before its first swell. The S arrives at about 75°, so it meets the wave as one continuous downward curve instead of a beak.
  - **No-script cap.** The cap's static fill and crest use the same new outline.
  - **Phones.** Phones use the mirror image, so the lifted end is on the start side where the vertical line lands.
  - **Motion.** The landing end rises to meet the line while the S draws, and the wave still forms just ahead of the green head as it travels.
  - **Checked.**
    - Widths: 2560, 2000 RTL, 1920 reduced motion, 1440, 820 and 390.
    - States: mid and end.
    - No overflow and no console errors.
    - Both builds and both copy checks pass.
- **2026-12-07 (client: "here it breaks and the curve is spoiled; the wave's right side should be deeper and the line's movement should change the wave's curve more visibly", with a sketch).**
  - **The kink.** While the wave formed, each Bézier control point was raised by its own amount. At an anchor whose two handles were at different stages, the tangent broke and a corner appeared at the forming front. The moving edge is now sampled every 4 units: the target wave at each sample is blended with a smoothstep. The edge stays smooth at every stage, and the final outline is the same curve as the static cap.
  - **The shape (from the client's sketch).** The end-side point stays at the top and leaves steeply into a deep, wide trough on the end side. It rises through a long S to a broad crest left of centre, then dips into a shallower second trough and rises a little at the start edge. Outline: `M1440 2C1426 52 1300 108 1160 108C960 108 840 36 640 36C480 36 340 96 190 96C110 96 50 74 0 62`, in About.astro too.
  - **More visible change.** Before the line arrives, the edge is a straight line at the wave's middle height (70 of 120). As the green head passes, the crest rises and both troughs deepen just ahead of it, so the line visibly bends the edge both ways.
  - **Cap height.** The family cap is taller, `clamp(3.75rem, 2rem + 7vw, 10rem)` instead of the shared `clamp(2.75rem, 1.5rem + 5vw, 7rem)`, to carry the larger swing. The section's top padding follows it.
  - **Phones.** Phones use the mirror image. **RTL:** mirrored by the cap.
  - **Checked.**
    - Widths: 2560 (continuous scroll; 0 px gap at the corner), 2000 (mid and end states), Arabic RTL 2000, 1920 reduced motion, 1440, 820 and 390.
    - No overflow and no console errors.
    - Both builds and both copy checks pass.
- **2026-12-07 (client: "remove the straight green lines here; instead let the top green line come in from the left and carry on across the section to the right, as a wave").**
  - **The thread.** The straight shelf line is gone. The green line that runs along the products wave leaves the screen at the left edge. It comes back in at the same edge, lower down, eases down to the first bottle and runs on across the section to the far edge as a wave.
  - **Bottles.** Each bottle sits in a trough, with the line passing behind it. The wave swells gently between bottles (about 40 px at most). Past the last bottle it swells larger and its waves lengthen as it runs out of the far edge.
  - **Measurement.** The path is built from the live layout, so the troughs stay under the bottles at every width.
  - **Entry side.** It always enters where the wave's green line leaves the screen: the left on desktop and the right in RTL. Phones use the mirrored wave, so there it is the right (the left in RTL).
  - **Motion.** The thread draws in as a continuation: it starts when the section's top reaches 20%, the moment the wave's green line reaches the edge, and finishes as the shelf reaches the top quarter. Each bottle rises out of the line as the head reaches it, and sinks back if the head goes back past it. Before, the bottles rose on a timer.
  - **Reduced motion.** The finished state is drawn once.
  - **No JavaScript.** The thread keeps a static version of the 1440 layout.
  - **Fix: lines cut short on wide screens.** In this stretched drawing, lines with a non-scaling stroke measure their dashes in screen pixels. A dash sized in the drawing's own units therefore fell short on screens wider than 1440. That is why the straight line showed in pieces, and the two faint crest lines stopped short too. The thread and both crest lines now size their dashes from their real on-screen length, so they draw in full at every width.
  - **Checked.**
    - Widths: 2000 (mid and end), 1440, 820, 390 (mid and end), Arabic RTL 2000 (mid and end), 1920 reduced motion, and 1440 without JavaScript.
    - No overflow and no console errors.
    - Both builds and both copy checks pass.
- **2026-12-07 (client: "while scrolling, as the end of the line goes to join the wave below, its speed suddenly goes up a lot; slow it down a little").**
  - **Cause.** The one scroll range was split at a fixed scroll point (the steps' bottom at 55%), not by length. The short steps line got about half the range, so the flowing line and the long wave edge had to draw in the other half. Measured at 2000×1070, the head moved 2.7 px per px of scroll along the steps, then jumped to 5.3.
  - **Fix: split by length.** The range is now split by length: the steps line against the flowing line plus the wave edge (the vertical line on phones). The head therefore keeps one steady pace through the whole run.
  - **Fix: longer range.** The range is also a little longer: it starts as the steps line enters at 90% of the screen (was 82%) and ends as the products section's top reaches 10% (was 20%).
  - **Measured.** About 3.3 px per px of scroll throughout at 2000×1070, and about 3.0 at 1440×900. The end part is about 40% slower and there is no jump.
  - **Thread.** The shelf's thread now starts at the same 10% point, so it still picks up the moment the wave's line reaches the edge. It ends as the shelf's top reaches 5% (was 25%).
  - **Checked.** Continuous scroll at 2560 (0 px gap at the corner), 2000 and Arabic RTL 2000 mid states, and the speed profiles above. No overflow and no console errors. Both builds and both copy checks pass.
- **2026-12-07 (client: "we have no catalogue for this section").** The "Download the catalogue (PDF)" button and its pending note are removed from "For pharmacies and distribution partners". "Talk to us" is now the section's only action.
  - **Records.**
    - The approved copy in `brief/BRIEF.md` loses the button, with a dated client-direction note. The copy check therefore stays exact.
    - The two open items for the partner catalogue PDF are closed.
    - The README and the settings comment say there is no partner catalogue.
    - The CMS still offers the catalogue action, unused.
  - **Open for the client.** The approved "Supporting material" sentence still names "a product catalogue". It is left unchanged until the client says whether it stays.
  - **Checked.** 1600, 390 and Arabic RTL 1600. No overflow and no console errors. Both builds and both copy checks pass.
- **2026-12-07 (client: "this blob has an aimless, drifting feel here"; the client chose to tie it to the contact form).** The soft blob that floated in the contact section is now the contact card's ground.
  - **Placement.** It sits behind the card's top end corner, pinned to the card itself rather than to the section. It peeks out above and beside that corner, a little past the card's edge, so it reads as the card's ground and not as a stray shape.
  - **Motion.** It is now static. The scroll drift is removed.
  - **RTL.** It is mirrored and sits at the top left.
  - **Sizes.** `clamp(15rem, 10rem + 18vw, 30rem)`; 15rem on phones, tucked closer to the edge. The tones are a little lighter, so the form stays the focus.
  - **Checked.** Widths 2000, 1440, 390 and Arabic RTL 1600. No overflow and no console errors. Both builds and both copy checks pass.
- **2026-12-07 (client: "remove that too, we have no catalogue for now").** "a product catalogue" is removed from the partners' "Supporting material" line. It now reads "three published clinical studies, and composition and storage specifications." The comma stays, because the second item has its own "and".
  - **Records.** The approved copy in `brief/BRIEF.md` changes to match, with a dated client-direction note, so the copy check stays exact. The open question in the previous entry is closed.
  - **Checked.** 1600, 390 and Arabic RTL 1600. No overflow and no console errors. Both builds and both copy checks pass.
- **2026-12-07 (client, screenshot of an empty products shelf on a wide screen: "what is this?!").**
  - **Cause.** The thread was scrubbed from the section's top at 10% to the shelf's top at 5%, and the bottles rose only as its head reached them. On a wide or short screen the whole section is framed well before that end. The client saw the heading, an empty shelf, a thread stopped a quarter of the way, and a glowing disc: the hover glow of a bottle that had not risen yet.
  - **Fix: timed thread.** The thread now carries on in time, not with the scroll. Once the wave's green line has left the screen (the section's top at 10%), the thread draws across the shelf in about 1.9 s, and each bottle rises out of the line as the head reaches it.
  - **Fix: earlier start.** The thread also starts sooner if the bottles' base comes into view first (98% of the screen). This covers tall screens, phones and a direct `#products` landing. A framed section is therefore never empty.
  - **Reverse.** Scrolling back above the start draws the thread back and the bottles sink.
  - **Hover glow.** A bottle that has not risen shows no hover glow (`data-down`).
  - **Reduced motion.** Unchanged: the finished state.
  - **Checked.**
    - States: 3560×1345 (the client's framing), 1920×1400, 2000×1000, 1440×900 (before, mid-play, settled, back up, anchor load), 390×844 (same set), Arabic RTL 2000, and 1440 reduced motion.
    - No overflow and no console errors.
    - Both builds and both copy checks pass.
- **2026-12-07 (client: "remove the blob from behind the contact form altogether").** The blob behind the contact card is removed. The contact section now has no blob; the card stands on the plain paper ground. Checked at 1440, 390 and Arabic RTL 1600: no overflow, no console errors; both builds and both copy checks pass.
- **2026-12-07 (client: "make the contact form smaller, so that choosing the second and third tabs, where the form gets taller, does not run past the viewport and need scrolling").**
  - **Measured before.** The card was 980 / 1136 / 1228 px tall for the three tabs. The space under the header is 816 px at 1440×900.
  - **Change.** Within the contact card only:
    - Short fields pair up in two columns. Messages, the send row and the notes run full width.
    - Inputs are 3rem tall (were 3.6rem) with tighter padding and radius.
    - The message boxes are 6.75rem tall and can still be resized.
    - Field, panel and card spacing is tighter, and the tabs are a little lower.
    - The email-app note is set a step smaller.
    - A trial with that note beside the send button was dropped: it crowded the first tab, whose send row has its own note.
    - On phones the fields stay in one column.
  - **Result.**
    - The card is now 659 / 691 / 762 px. Every tab fits under the header at 1440×900 and larger (1920×1080: 996 px available).
    - At 1366×768 (684 px available) the first tab fits, and the second and third are 5 and 75 px over.
    - Phones still scroll, since one column of fields cannot fit a phone screen.
  - **Markup.** Form textarea fields carry a `field--wide` class.
  - **Checked.** 1440×900 (all tabs), 1920×1080, 1366×768, 1280×720, 390×844 and Arabic RTL 1440. No overflow and no console errors. Both builds and both copy checks pass.
- **2026-12-07 (client: "give the 'For pharmacies and distribution partners' section creative text and appear motion for the text and the table"; idea 1 of three proposed, "the specification sheet", chosen).**
  - **Idea.** The specification sheet fills itself in, like a spec sheet being filled out.
  - **Sequence.**
    1. The heading's lines rise from a mask.
    2. The heavy top rule draws from the reading start.
    3. Row by row: the hairline draws, then the label steps in from the reading side, then the value follows line by line.
    4. The closing rule draws.
    5. "Talk to us" and its note rise.
  - **Timing.** It plays once as the copy reaches 80% of the screen, about 2.8 s in all, and rewinds when scrolled back above that point. The photograph keeps its corner opening.
  - **Construction.**
    - The sheet's rules are now drawn lines (pseudo-elements scaled by `--rule-top`, `--rule-end` and `--rule`, all 1 by default), not borders, so the static, no-JS and reduced-motion layouts are unchanged.
    - Lines are split with SplitText (whole lines only).
    - On a re-split the old timeline is reverted before the new one is built.
  - **RTL.** The rules draw from the right.
  - **Checked.**
    - Frames: 1440×900 (before, early, mid, settled), 390×844, Arabic RTL 1600, and 1440 reduced motion (static).
    - No overflow and no console errors.
    - Both builds and both copy checks pass.
- **2026-12-08 (client: "give 'Where to find Memowell' creative text and appear motion for the text and the table"; the proposed "two offices, two addresses" chosen).**
  - **Head.** The heading's lines rise from a mask and the lead follows line by line.
  - **Sheet.**
    1. The heavy top rule opens from the middle and the divider drops from it, splitting the sheet in two.
    2. In each half the country rises from a mask, then the company and address are written line by line, as on an envelope.
    3. The contact rows then draw their hairlines from the reading start and fill in, label then value.
    4. The UAE half runs a beat after Canada.
    5. The other-markets / Amazon row keeps its rise.
  - **Timing.** Each part plays once as it reaches the screen and rewinds when scrolled back above.
  - **Construction.**
    - The top rule, the divider and the row hairlines are drawn lines (`--rule-top`, `--rule-v` and `--rule`, all 1 by default), so the static, no-JS and reduced-motion sheet is unchanged.
    - Lines are split with SplitText (whole lines only).
  - **Not built.** The proposal's small mark under "Memowell®" was dropped: the owner's rule allows no headline underline of any kind.
  - **Phones and RTL.** On phones the divider is the horizontal rule between the offices, as before. In RTL the hairlines draw from the right.
  - **Checked.** 1440×900 head and sheet frames, 390×844, Arabic RTL 1600, and 1440 reduced motion. No overflow and no console errors. The preview check passes.
- **2026-12-08 (client: "on /memory-health the categories must not be in the hero; redesign the blog page so the Categories tabs sit right there"; the proposed sticky tab bar chosen).**
  - **Head.** The page head now carries only the title and the approved intro.
  - **Tab bar.**
    - The categories are one white pill tab bar above the articles, with the article count on each tab ("All articles 8, Memory health 3, …").
    - A navy ink slides under the current tab.
    - It sticks under the site header while the list scrolls.
    - On phones it scrolls sideways and keeps the current tab in view.
  - **Switching.**
    - Each tab is still a real link to its category page.
    - With JS, a tab or a pager link fetches that page and swaps the list in place: no reload and no jump to the top.
    - The address, title, history (Back/Forward) and language links stay in step.
    - The old list fades down, then the new cards rise one after another.
    - If the list's top has scrolled under the bar, it is brought back just below it (through Lenis).
    - After a pager step, focus moves to the list, and a hidden status line names the category and page.
    - Any failure falls back to ordinary navigation.
  - **No JS / reduced motion.** Without JS the current tab is filled navy. Under reduced motion the swap is instant.
  - **Checked.**
    - Load, tab switch, sticky, page 2, and two Back steps at 1440×900 and 390×844 (one page load throughout); Arabic RTL 1440; no-JS category page.
    - No overflow and no console errors.
    - Both builds and both copy checks pass.

- **2026-12-08 — Science "Background" laid out across (client: «سه مرحله کنار هم»).**
  - **Layout.** The label sits on top; the heading and the large key line share one row (heading on the start side). The three body paragraphs become three numbered steps (01–03) side by side, joined by one ink line with a point at each step: ancient medical texts → frankincense → clinical proof. Below 48rem the steps stack and the line runs down the points.
  - **Copy.** Unchanged: the approved body is split on its paragraph breaks; only the step numbers (aria-hidden) are added.
  - **Motion.** The line draws with the scroll (scrubbed, both ways); each step's point, number and paragraph arrive as the line reaches it. Across on wide screens, down on phones; drawn from the right in RTL.
  - **No JS / reduced motion.** The line and points stand complete (`--draw` and `--pt` default to 1).
  - **Checked.** Scroll frames at 1440×900, 900×1000 and 390×844, Arabic RTL 1440, reduced motion; no overflow and no console errors. Both builds and both copy checks pass.
  - **Same day — steps wait for the scroll (client: on a tall screen step 01 showed half-drawn at first view).** Where the steps already sit in the first screen, the scrubbed line now starts at the first scrolled pixel instead of at load; the heading and key line still rise in on load. Checked at 2560×1150 (hidden at load, 01 → 02 → 03 over the first ~320px), 2000×760, 1440×900 and 390×844; no console errors.

- **2026-12-08 — Science section dividers thinner and lighter (client: «خیلی ضخیم و پررنگه»).** The rule between Science sections goes from 3px ink to 1px `--line` (#d6e0ee); it still draws across as each section arrives. The studies table's own top and bottom rules are unchanged. Checked at 1440×900 and 390×844; no overflow or console errors; both builds and copy checks pass.

- **2026-12-08 — Every Science section laid out across, like Background (client: «لی اوت بقیه سکشن ها هم مثل اولین سکشن باشه… تایتل ها چسبیده چپ و eyebrow بالای تایتل»).**
  - The three-column rail is gone: in every section the eyebrow sits on top, the title below it on the start side, and the content runs the full width of the Background section.
  - Where a section has a key line (Mechanism, Monitoring, With standard care), it sits beside the title on the end side, as in Background; the shared row is `.dx-head`.
  - Composition: title and its margin notes on the start side, the specification sheet beside them (`.dx-split`).
  - With standard care: the body now in two columns, like the other long sections.
  - Phones and tablets (below 64rem): one column, eyebrow → title → key line → content.
  - Copy unchanged. Checked each section at 1440×900, 900×1000, 390×844 and Arabic RTL 1440; no overflow or console errors; both builds and copy checks pass.

- **2026-12-08 — Arabic Science: fallback copy aligned with its mirrored layout (client: «اون مشکل نسخه عربی رو هم درست کن»).**
  - **Cause.** On `/ar/` the English fallback keeps its own direction (`unicode-bidi: plaintext`, site-wide rule), so it sat on the left while the layout, rules, borders and points were mirrored to the right. The composition notes and key lines read with their cyan rule on the far side of the text.
  - **Fix.** Science page only, RTL fallback only: the copy is right-aligned (still left-to-right inside each line), so titles, key lines, notes, steps, the sheet and both tables sit against their rules, as the Arabic translation will.
  - **Table padding.** The studies table's padding is now logical (`padding-inline: 0 1rem`; was physical right padding). English is unchanged.
  - **Checked.** Every section at Arabic 1440×900 and 390×844; no overflow or console errors; both builds and copy checks pass.

- **2026-12-08 — Whole Arabic site: English fallback aligned with the mirrored layout (client: «برای کل سایت عربی هم همین کار رو بکن»).**
  - **Global rule.** `html[dir='rtl'] :is(.fallback-text, .fallback-block) { text-align: right; }` (global.css), so header, page and footer copy sit on the right against the mirrored rules, markers and columns; each line still reads left to right (`plaintext` unchanged). The Science-only rule from earlier the same day folded into it.
  - **Explicit start/end alignments.** These would resolve against the English text under `plaintext`, so they are restated in RTL terms:
    - the Science studies and chart tables;
    - Product formula entries (start-side entries hug the capsule from the left, end-side from the right, all right on narrow screens) and the buy copy;
    - About partners title and contact intro.
  - **Unchanged.** Centred text and French (LTR).
  - **Checked.**
    - An in-browser audit of all nine Arabic pages at 1440 and 390 found no text block left-sitting in a wider box (remaining hits are padding or marker space).
    - Full-page views of home, product, about, who-it's-for and privacy.
    - Both builds and copy checks pass.
  - **Noted, not changed.** The home closing title's `.accent` span ("Where to find") carries a cyan bar under it in every language, which reads as a headline underline (K7); left for the client to decide.

- **2026-12-08 — Science trial charts build faster, with less waiting (client: «سرعت motion appear شون رو کمی بیشتر کن و تاخیر رو هم کمی کمتر کن»).**
  - **Speed.** The whole build plays at 1.25×.
  - **Less waiting.** The first box starts after 0.45 (was 0.7) and the four boxes follow 0.24 apart (was 0.32). The chart starts at `top 85%` (was 78%).
  - **Result.** Measured at 1440×900: the boxes begin about 0.4 s after the chart reaches the screen and the stars land by about 1.8 s (was about 2.6 s plus the later start). The sequence is unchanged: zero line, boxes, whiskers, marks, outliers, stars.
  - **Checked.** No console errors; both builds and copy checks pass.

- **2026-12-08 — Science "Results", second half: two study rows and a closing band (client: "too much like an article"; chose «Conclusion on a navy band»).**
  - **Top.** The headline figures (+3.11, 1.65, 85) and their note are unchanged.
  - **Row 1, the Alzheimer's study.** The two charts on the start side (7 of 12). On the end side: a label from the studies table (*Alzheimer's & Dementia*, 2023 · 85 patients…) above the body's first two paragraphs.
  - **Row 2, the Brain Injury study.** Its label set large on the start side (Brain Injury · 80 patients with post-TBI cognitive impairment), with the third paragraph in the same text column as row 1.
  - **Close.** The fourth paragraph ("Therefore…") is the section's conclusion: large white type on a cyan rule, on a brand-gradient navy band. The sources follow.
  - **Chart table.** "Chart as a table" is now closed by default (one click away).
  - **Copy and fallbacks.** Approved copy is verbatim, split on its own paragraph breaks; the labels reuse the studies table's own wording. If the body ever has other than four paragraphs, the previous single-block layout is used. Phones and tablets stack: chart, label, text; label, text; band.
  - **Motion.** Each row rises in as it arrives (chart side, then label and text); the band rises and its sentence follows a beat later; replays from below. Reduced motion and no-JS: static.
  - **Arabic chart.** The chart's SVG text is now always drawn left to right (`direction: ltr`). In RTL it read "10-" and "™K-Vie"; the panels still mirror.
  - **Checked.** 1440×900, 390×844, Arabic 1440 and reduced motion; no overflow or console errors; both builds and copy checks pass.

- **2026-12-08 — Science "Composition": the sheet writes itself (client: «موشن اپییر بذار»; chose «Sheet that writes itself»).**
  - **Grammar.** Same as About's partners sheet.
  - **Left side.** The title's lines rise from a mask. Each note's cyan bar grows down, then its text steps in from the reading start and its leading number counts up (333, 40, 90).
  - **Right side.** The sheet's top rule draws from the reading start. Then row by row the hairline draws, the label steps in and the value follows line by line. The closing rule draws and the note under the sheet rises.
  - **Trigger.** Once, as the section reaches 80% of the screen; rewinds when scrolled back above it.
  - **Static states.** The sheet's rules and the notes' bars are now drawable pseudo-element lines (`--rule-top`, `--rule-end`, `--rule`, `--bar`, all 1 when static), so no-JS and reduced motion show the finished sheet. The generic section entrance no longer moves this title or these rows.
  - **Copy.** Unchanged; the counted numbers return to their exact text on cleanup.
  - **Checked.** Frames at 1440×900, Arabic RTL 1440, 390×844, reduced motion; no overflow or console errors; both builds and copy checks pass.
  - **Same day: faster (client: "too slow to appear").** The composition sequence plays at 1.8× and starts at `top 88%` (was 80%). Measured with wheel scrolling at 1440×900: the whole sheet, closing rule and note included, is done in about 2.3 s (was over 4 s). No console errors; both builds and copy checks pass.

### 2026-12-08 · Science Results: chart and table across the frame, quiet conclusion

- **Request.** "Chart and the table under it full frame, texts go below; the table is not collapsible, always shown." Then: "The *Therefore* banner is too big and loud; this information does not warrant that visual. Same text size as the texts above; only separate it with a gentle frame and some space."
- **Order.** Both chart panels, their caption and the data table span the full content width. Below them, each study is one row: its label set large on the start side (*Alzheimer's & Dementia, 2023* with its population; *Brain Injury* with its population), its paragraphs on the end side (5/7 grid, one column on phones). The conclusion closes the section.
- **Chart table.** No longer a `<details>`: always shown, with "Chart as a table" as the table's `<caption>` (small caps label; plain in Arabic). This replaces the earlier "closed by default (one click away)" decision. On phones the cells keep to one line and the table scrolls sideways inside its own box. The plot SVGs cap at 25rem tall so the wide panels do not grow oversized.
- **Conclusion.** The navy gradient band, display-size type and cyan bar are gone. The paragraph sits at body size (1.0625rem/1.7, `--ink`) in a quiet panel: `--paper-2` fill, 1px `--line` frame, `--r-m` corners, `--s-5` above it. Motion is a gentle 16px fade-up only.
- **Copy.** Unchanged.
- **Checked.** Wheel-scrolled at 1440×900, 390×844 and Arabic RTL 1440 (table and rows visible, no `details`, no horizontal page scroll, no console errors); reduced motion shows everything settled. Both builds and copy checks pass.

### 2026-12-08 · Science Results: reading order follows the evidence

- **Question.** How do the text, chart and table relate, and which order reads best? The headline figures, the chart (DOI 10.1002/alz.063660) and its table all belong to the *Alzheimer's & Dementia, 2023* study. Its first paragraph explains MMSE and its second CDR. The *Brain Injury* study has no chart. With the chart above both studies, it read as a summary of both, and it came before the reader knew what MMSE and CDR measure.
- **Order (client approved).** Alzheimer's study (label | text), then its chart across the full frame, then "Chart as a table" directly under it. A divider follows, then the Brain Injury study (label | text), then the quiet conclusion frame, which covers both studies.
- **Panels.** MMSE first, then CDR-SOB, in the chart and in the table rows. This matches the copy's order and the headline figure (+3.11 MMSE). Kondor's source chart shows CDR-SOB first; the data are unchanged (client approved the swap). In Arabic, the first panel sits on the reading start, the right.
- **Copy.** Unchanged.
- **Checked.** Wheel-scrolled at 1440×900, 390×844 and Arabic RTL 1440: everything visible, no horizontal page scroll, no console errors. Reduced motion is settled. Both builds and copy checks pass.

### 2026-12-08 · Science Results: more breathing room between frames

- **Request.** "How far apart are this section's frames? More space would breathe better and give more free space."
- **Before.** Every frame in the section was 32px from the next: figures, the Alzheimer's row, chart, table, Brain Injury row and sources. The conclusion was 80px below the row above it. Each row's text started 48px under its hairline.
- **After (Results only, fluid).** `--rs-gap: clamp(3rem, 2rem + 3vw, 5rem)` between frames, about 75px at 1440 and 48px on phones.
  - Row hairline to label: `clamp(2.5rem, 1.5rem + 2.5vw, 4rem)`, about 61px at 1440 and 41px on phones.
  - Chart caption to table: the same clamp, about 60px at 1440 and 40px on phones.
  - Above the conclusion: about 99px at 1440 and 72px on phones.
  - Kept tight on purpose: the title stays 32px above its figures and the plots stay 16px above their caption, so each heading or caption stays with what it describes. The other sections are unchanged.
- **Checked.** Measured at 1440×900 and 390×844. Wheel-scrolled at 1440, 390 and Arabic RTL: everything visible, no horizontal page scroll, no console errors. Reduced motion is settled. Both builds and copy checks pass.
- **Same day: on the 8px grid (client: "why 75? shouldn't it be a multiple of 8?").** The fluid clamps gave in-between values (75, 61, 99). Spacing now steps at two breakpoints instead of scaling continuously, so every value is a multiple of 8 at every width:

  | Space | Phone | Tablet (from 40rem) | Desktop (from 64rem) |
  |---|---|---|---|
  | Between frames | 48 | 64 | 80 |
  | Row hairline to label, chart caption to table | 40 | 48 | 64 |
  | Conclusion padding | 24 | 32 | 40 |
  | Above the conclusion (between-frames + 24) | 72 | 88 | 104 |

  Unchanged: the title stays 32 above its figures and the plots 16 above their caption. Measured at 390, 800, 1440 and 1920. Both builds and copy checks pass.

### 2026-12-08 · Whole site on the 8px grid; Science sections share the Results rhythm

- **Request.** "Put the whole site on the 8 scale, and make the other sections like this one."
- **Rule.** Every margin, padding and gap is a multiple of 8. A 4px half-step is used only for micro offsets that were under 6px before, such as small label gaps and hairline room.
- **Fixed values.** Rounded to the nearest 8, ties up (for example 0.75rem → 1rem, 1.25rem → 1.5rem, 0.55rem → 0.5rem). Paragraph and icon gaps in em were converted per use.
- **Fluid values.** Every spacing `clamp()` / `vw` value became three steps, each sampled from the old curve and rounded to 8: phone (under 40rem, sampled at 390), tablet (40–64rem, at 800) and desktop (64rem and up, at 1440). The look at common widths stays close to before, with no in-between values.
  - The steps are generated tokens `--sp-PHONE-TABLET-DESKTOP` (px) in `global.css`.
  - `--section` is now 72 / 88 / 120 and `--gutter` 24 / 32 / 48.
  - The tight and pro-band sections and the curve edges on About (`--edge-h`) use their own stepped tokens.
- **Height-fitted scenes.** These were tied to the screen's height (svh) and now use 8px steps by height: Product's pinned directions scene and the Home hero's answer and meta lines. There are three steps: up to 50rem tall, default, and from 68.75rem tall.
- **Science rhythm.** Every Science section now uses the Results spacing: frames 48 / 64 / 80 apart, and a section title 32 above the frame it introduces.
- **Deliberate exceptions.** These are not layout spacing:
  - glyph offsets in em under 0.1em (® mark, descender room on masked words);
  - the link underline's 2px offset;
  - `.visually-hidden` -1px;
  - the course calendar's dot grid (sized from its dot);
  - the percentage padding that fits text inside the hand-drawn daily note;
  - the hero's header + 36vh offset;
  - the full-bleed `.to-bar` calc.
- **Checked.**
  - A runtime audit of every element's computed margin, padding and gap on 8 pages at 390, 800 and 1440: everything is on the grid except the exceptions above.
  - Before/after full-page shots at 1440 and 390 against the live site: page heights within ±50px except Science (+430, the new rhythm) and the phone pages (+150 to 210, from the 24px gutter and 72px section steps).
  - Every page wheel-scrolled with motion on at 1440 and 390, including Arabic and French: no horizontal scroll, no console errors.
  - Both builds and copy checks pass.

### 2026-12-08 · Science mechanism pathway in the brand glass; smaller dots

- **Request.** "Make the circle icons smaller. Use the brand's glass style in this part's design."
- **Glass.** The Bextudio Figma card recipe (node 22877:10373), as used on Home: backdrop blur 9.879px, a white wash at 122.79° from 40% (8.95%) to 1% (114%), and a white hairline rim.
  - Glass only reads over colour, so the panel's pale ground now carries three soft brand colour fields: blue lower start, cyan centre, light cyan lower end. These are radial gradients on the panel itself, with no clipping, so Chromium's rectangular-backdrop artefact inside rounded clips does not appear.
  - The four steps are glass cards. The active step (inflammatory enzymes) keeps its cyan ring; the later steps stay dimmed.
  - The compounds box is navy glass (navy 94% → 80%, same blur, faint white rim).
  - No drop shadows.
- **Dots.** 8px (were 13px) with a 4px halo. The arrows now sit on the dot centres: 20px from the card top on desktop, 20px from the start edge when stacked on phones.
- **Checked.** Played with motion at 1440×900, 390×844 and Arabic RTL 1440: the blur is applied, dots measure 8px, and there are no console errors. Both builds and copy checks pass.
- **Same day: reverted, glass on the compounds box only (client: "That came out badly. Revert it, but keep the circles small; only the Compounds frame should be glass").** The panel is back to its plain pale wash, without the colour fields, and the step cards are white again. The dots stay at 8px with the arrows on their centres. The compounds box alone takes the brand glass (blur 9.879px, white wash 40% → 1% at 122.79°, white hairline rim). Its text is now ink and its note cyan-ink, replacing white on navy. Checked at 1440 with motion; both builds and copy checks pass.
- **Same day: a halo behind the glass (client: "do it, let's see").** Two small radial colour fields sit in the panel only behind the compounds box, so its glass has colour to read through: cyan at 40% / 3.5rem and blue at 64% / 4.5rem. The rest of the panel and the step cards are unchanged. Checked at 1440 and 390 with motion; both builds and copy checks pass.
- **Same day: halo inside the box only (client: "the halo should stay inside the frame").** The colour fields moved off the panel and into the compounds box's own background, under the white wash: cyan at 24% / 30% and blue at 72% / 70%. The box's rounded edge clips them, so nothing spills onto the panel. Checked at 1440 and 390 with motion; both builds and copy checks pass.
- **Same day: navy glass (client: "that didn't work; make it navy glass").** The compounds box is now navy glass, with no inner halo:
  - navy to navy-deep at 122.79° (92% → 76%);
  - a faint white wash at the same angle (16% → 1%), plus backdrop blur 9.879px;
  - a faint white hairline rim (22%);
  - white title and cyan-soft note.
  The panel and the step cards are unchanged. Checked at 1440 and 390 with motion; both builds and copy checks pass.

### 2026-12-08 — Science pathway: compounds box per the client's Figma card
- Client sent Figma node 8661:75772 ("Attribution card") as the target for "Compounds in the Memowell® capsule"; it replaces the navy glass.
- `.pw__blocker`: vertical gradient rgba(41,198,211,0.11) 2.165% → rgba(255,255,255,0.18) 140.79%, backdrop blur 12px, 1px solid white rim, radius 22px (`--r-m`), padding 16/24 (8-grid), gap 4px.
- Text: name 14/20 bold navy (#243677 = `--navy`), note 14/20 semibold navy at 84%; body font (the Figma file uses Inter; the site keeps its own family).
- Kept: cyan T-bar down to the enzymes card, 8px dots, plain step cards, RTL mirroring, motion staging.
- Checked at 1440, 390 and /ar/; all four checks pass.
- Follow-up (client): keep the Figma card's surface only, not its type or colour. Name: site display face 700 16/20, `--ink`. Note: body face 500 14/21, `--cyan-ink` (#0b6d7c, ~5:1 on the tint), tying the action line to the cyan T-bar that blocks the enzymes.
- Follow-up (client): all glass variants dropped; the compounds box is back to the original solid navy (`--navy`, white name, `--cyan-soft` note), byte-identical to 09f26cc. Dots stay 8px. Open question to the client: the faded steps 3–4 (meaning "cut off downstream of the block").

### 2026-12-08 — Science monitoring: timeline line on the dot centres; marker strips as glass
- The timeline line sat 1px off the dot centres and ran past the last dot. Now one segment per gap on each stop (`::before`): starts at the dot centre (0.8rem), spans the stop plus the 1.5rem gap, `inset-inline-start: calc(0.55rem - 1px)` for the 2px line. Measured 0px offset at 1440, 390, /ar/ and reduced motion. Gradient kept (cyan → mid → navy across the segments).
- Motion: the single `--fu` line fill replaced by per-segment `--seg`, each segment drawing as the next stop lights.
- The CBC marker strips on the navy panel are brand glass: the Bextudio white wash at 122.79deg toned to 22% → 2% so white text keeps contrast, backdrop blur 9.879px, 1px white hairline rim at 18%; mirrored angle in RTL.

### 2026-12-08 — Science composition: the sheet plays faster
- Client: speed up the table motion. Sheet timing tightened inside the existing 1.8× timeline: row step 0.16 + 0.035/line (was 0.32 + 0.07), rule draws 0.45–0.6s (was 0.7–0.9), first row at 0.55 (was 0.8), label/value fades 0.45/0.5s, note under the sheet 0.6s.
- Measured from trigger to last value fully in: ~1.3s desktop / ~1.5s phone (was ~2.5s / ~2.7s). End state fully visible; same choreography, title and notes unchanged.

### 2026-12-08 — Science: layout and type after the client's reference (Untitled UI "About", Figma 8663:75810)
Client: take this design as the model for layout, typography arrangement and text-frame alignment; Science first; apply the metrics panel too. Site fonts and colours kept (client: earlier, not from Figma).
- One start edge: everything sits on the container's start edge; no centred text in the sections.
- Section frame: hairline divider, then 96px (48 / 64 / 96) to the eyebrow; 96px under the section; the first section 96px under the hero.
- Head: eyebrow 16/24 semibold cyan-ink, sentence case (was 13px spaced capitals); 8px; title 36/44 semibold, −2% (30 on phones); 24px; the key line as supporting text 20/30 regular ink-soft (was large on a cyan rule beside the title). Head block max 768px. Head to content 64px (40 / 48 / 64). Figma's 12 and 20 rounded to 8 and 24 for the 8-grid.
- Hero (Science only, PageHead `split`): start-aligned, title 48/60 semibold in a 768px column, intro 20/30 beside it 64px apart, 8px down to meet the cap height; stacks under 64rem; 96px top and bottom inside the navy stage.
- Body text 18/28 (steps, prose, conclusion band), long text in two columns 64px apart.
- Composition: the three rail amounts became the reference's metrics panel — sky tint, radius 16, padding 64 (32 / 40 / 64), three columns 32 apart, number 60/72 semibold blue-bright with a half-size "mg", label 18/28 medium navy; stacked on phones; numbers rise and count up. The sheet became the reference's list block: two columns 64 apart, rows 48 apart (32 on phones/tablets), each item a hairline then 24px, label 18/28 semibold, value 16/24; the heavy top/bottom rules dropped. Text unchanged (rail strings split only into spans).
- Monitoring timeline: "when" 16/24 semibold sentence case, "what" 18/28 semibold. Forms' titles 30/38.
- Checked 1440, 390, /ar/ and reduced motion; no overflow; all checks pass.

### 2026-12-08 — Mechanism: the compounds box's entrance ("land and lock", client option 1); T-bar to the card's edge
- Before: at 72% of the pathway's scroll range the navy box faded in from 16px above while the T-bar, the enzymes ring and the fade of steps 3–4 all switched at once; tied to scroll position, it flickered when the scroll hovered near the threshold.
- Now one timed sequence (~1.4s), played once when the four steps are lit: the box drops 48px from above and settles (back.out 1.3, 0.75s) → the T-bar draws down (clip-path, 0.35s) → as it lands the enzymes step takes its cyan ring (`.is-hit`) → 0.25s later steps 3–4 fade and their arrows dash (`.is-done`). It holds when scrolling back a little; resets only when the pathway leaves below the screen. Reduced motion / no-JS: the resolved state.
- Client: the T-bar longer, down to the enzymes card's border. Height = blocker margin + the panel's row gap − 1px: the crossbar now sits on the card's edge (measured 0px at 1440, 768, 390 and /ar/).
- Phones: the steps stack, so the blocker now sits between "Inflammatory molecules" and "Inflammatory enzymes" (the ordered list set to `display: contents`, CSS order) and its T-bar lands on the enzymes card; it pointed at the first card before. The first step's arrow is dropped there, the blocker standing in its place in the chain.
- Follow-up (client): "a little space between the T and the card" — the crossbar now stops 8px above the enzymes card (measured 8px at 1440, 390 and /ar/).

- **Accent text colour → brand bright blue (2026-12-08).** The client read the eyebrows as green: they used `#0b6d7c`, a darkened cyan that is not in the brand palette. `--cyan-ink` and `--cyan-deep` now resolve to `--blue-bright` `#124a95` (the gradient's left end, 8.6:1 on white). Because the change is at token level it applies site-wide: Science eyebrows, the 01–03 step numbers and the monitoring timeline labels; the Who-benefits stage labels; article kickers (`.ed-kicker`); the Home "where" card icons; the Product storage and caution icons; the disclaimer icon; and the Note tick, which sits on a white disc when checked. Brand cyan `#06b2c8` stays reserved for lines, glows and graphics, because at 2.6:1 on white it is too light for small text.

- **Body text appear motion (client 2026-12-08).** "Should every body text appear like the facts under the Home evidence ('Alzheimer's & Dementia, 2023')?" An audit of the static paragraphs below the first screen found Home 17, Memowell 7, Science ~14 and About 6, against 0 on Who benefits; a moving fact row under a static result paragraph read as unfinished. The rule now: every static body block takes the shared `data-reveal` rise (autoAlpha 0 → 1, y 46 → 0, 1s power3.out, batches staggered 0.09s, start top 90%, once). It moves whole blocks, never lines or words, so reading is not slowed. Now tagged:
  - Home: the Who stage texts, the evidence result and explanation, the food note, the course paragraphs and link, and the "where" card. The course block had been marked `data-intro` with no h2 and its parts never moved, so it moved to `data-reveal`.
  - Memowell: the summary lead, the buy text and the product disclaimer.
  - Science: the figure note, the narrative/mechanism/monitoring/with-medicines prose, the panel label, the Sources lines (new `reveal` prop on Sources) and the two form intros.

  Kept still:
  - the first screen (it has its own intro);
  - scenes with their own text motion (the formulation chapters, Composition, Mechanism, the timeline, gluten);
  - form helper text, and the tabbed contact desk on About (a hidden tab would never trigger);
  - articles and legal pages.

  Reduced motion and no-JS: visible from the start. Checked at 1440, 390, /ar/ and with reduced motion: every tagged block hidden before it is reached and resolved after scrolling (0 stuck).

- **Science forms separated by purpose (client 2026-12-08).** The two forms sat side by side with the same weight and look, although they serve different people: a prescriber or pharmacist reporting what they saw, and a reader with a question.
  - **Report what you observed** is now its own section right after Monitoring, where the prescriber's follow-up (CBC, MMSE) leads. The layout follows the client's split contact reference (Untitled UI 1457:235279):
    - the form sits on the start half (5 of 12 columns), with short fields two to a row (`layout="pairs"`; a lone short field after a wide one spans the row);
    - a photograph fills the far half to the screen edge, square-cut, mirrored in /ar/, and becomes a 16:9 band above the form on phones;
    - the photo is TEMPORARY: the library's partners-counter image, until the generated one (a prescriber outside Kondor Pharma, not the @dr character) is approved.
  - **Do you have a scientific question?** The heading was "Ask a scientific question", which read as an order; the client changed it, and the brief copy deck now records the new heading. The section is now the page's closing panel:
    - sky ground, radius 16, no shadow; eyebrow, question, the approved sentence, and an "Ask your question" button;
    - the short form (Name, Profession, Email, Question; Country left out via the section's `omit_fields`, so the About desk's scientific form is unchanged) unfolds below the button (grid rows 0fr → 1fr, 0.6s). The button fades away and focus moves to Name;
    - without JavaScript the form stands open and the button stays hidden; with reduced motion it opens at once.
  - **CMS:** two new generic section fields, `open_label` and `omit_fields`. FR and AR fall back to English for this page, as before.
  - **Checked** at 1440, 390, /ar/, reduced motion and no-JS:
    - focus lands on Name after opening;
    - the gap between the text and the first field is 32px;
    - no reveal stays stuck.
- Follow-up (client 2026-12-08): "the photo filling the right half to the browser edge broke the site's order; the photo must sit inside a frame, like the image sections on the home page." The report section is now an ordinary `dx-sec`, with the page's hairline and 12-column grid. The form spans six columns. The photograph sits in columns 8–12 as a Photo `portrait` (4:5, `--r-xl` radius, like Home's "why" photograph) and stays sticky under the header (header + 24px) while the longer form scrolls past. On phones it sits above the form at 4:3. Mirrored in /ar/.

- **Fix: footer frozen mid-motion on load (client 2026-12-08, screenshot).** Under the question panel the footer showed the slogan half risen ("LIVE" cut through) and empty columns. The cause: when the web font arrived (or the width changed) after the footer had started, SplitText re-split its text and the entrance was rebuilt at the same progress but left paused, so it never finished. Reproduced by delaying fonts 1.2s and jumping to the footer: links stuck at opacity 0, slogan 67px down. A rebuilt timeline now resumes when it was playing. The same flaw, and the same fix, applied to the Science Composition sequence and to three About scenes (the details sheet, the "where to find" heading and the route sheet). Checked with fonts delayed 0.9–2s on Science, Home, About and Memowell: every footer completes. Reveals and reduced motion are unchanged.

- **Report form fits one screen (client 2026-12-08, screenshot: "resize the form so the whole of it can be seen without scrolling").** The form ran about 1,190px from heading to the mail note. On desktop (≥64rem) the report section now packs the same fields, in the same order, into a two-column grid:
  - Name | Profession, Country | Email, the two text boxes side by side, Over what period | Send;
  - inputs 48px, text boxes 104px, 16px between rows and 8px from label to box;
  - labels at `--fs-small`, the intro set without a measure cap and balanced;
  - the form widens to columns 1–7 so every label holds one line from 1280.

  The photograph moves to columns 9–12 and takes the form's height instead of a fixed 4:5, so it is no longer sticky. Heading to mail note now measures about 610px. Phones and tablets below 64rem are unchanged.

  Checked with the heading set just under the header: the whole form, mail note included, is in view at 1440×800, 1536×730 and 1920×1080, in /ar/ (mirrored) and with reduced motion. At 1280×720, Send is in view and only the mail note sits about 28px below.

- **Science: question panel closes, Background fills its first screen, conclusion frame unfilled (client 2026-12-08).**
  - **Question panel:** "it only has an open button, no close." The button is now a toggle. Folded, it reads "Ask your question" (filled). Open, the same button turns into an outlined secondary "✕ Close" (the site's `ui.close` string), so Send stays the only filled action, and pressing it folds the form again. Escape inside the form also closes it and returns focus to the button. `aria-expanded` follows the state. Without JavaScript the form stands open and the button stays hidden; with reduced motion it opens and closes at once.
  - **Background on first arrival:** "a lot of empty space before scrolling." On tall screens the three steps waited for the first scroll (an earlier rule against arriving half-drawn), so a blank block sat under the heading. Now, when any part of the steps is on screen at load, the line and steps play through on their own (2s, after the heading rises) and stay drawn. Below the fold they still follow the scroll, as before. Checked at 1920×1300 and 1440×900 (drawn without scrolling) and at 1440×800, 1280×720 and 390 (scrubbed as before).
  - **Conclusion ("Therefore, …"):** no fill, only the frame. Its line moves from `--line` to `--line-strong`, so the frame still reads on white.

- **One page head for every inner page: the Science head (client 2026-12-08, option B).** Client: "I like this header more; the Science layout is cleaner." `PageHead` now defaults to the split layout. That covers /memowell, /who-its-for, /science, /memory-health, /about, /privacy, /terms and 404, in every locale:
  - start-aligned title, 48/60 semibold, in a 768px column;
  - the intro (and About's or 404's actions) beside it, 64px apart;
  - stacked under 64rem;
  - a head without an intro (legal pages) keeps the title column alone.

  The earlier rejected split had the title sinking to the bottom. Here both columns hang from the same top line. The intro column never narrows below 320px: at 1024 the old split squeezed Who benefits' intro into 96px and the head ran 888px tall. Now it measures 468px.
  - **Full bleed:** the head stage no longer stands in from the sides (margin 8/16/24 → 0). The bottom corners keep `--r-xl`. The article head follows suit.
  - **Stripe field:** the client found the pattern behind the intro hard to read. Shared modifier `.aurora--edge` pulls it back to the end edge:
    - it fills only the margin beyond the text column for the full head height (`max(clamp(3rem, 8vw, 7rem), (100% − --max)/2 − 0.5rem)`: 48px at 390, 82px at 1024, 112px at 1440, 312px at 1920);
    - it fades out toward the text (mask 45% → 0), mirrored in /ar/.
  - Checked at 390, 1024, 1440 and 1920, in /ar/: no horizontal overflow; the stripe ends where the text column ends.
- **Follow-up (client 2026-12-08): "remove the pattern from the headers entirely."** `.aurora--edge::before { content: none; }`. Every page head (shared `PageHead`, the article head) is now the brand gradient alone. The other brand stages are untouched (Home's closing form panel had no stripe already). Checked at 1440 and in /ar/.

### 2026-12-08 — One type scale on every page (client: "headings, body and colours must match on every page")
Audit at 1440 before the change: 19 different h2 styles (26–91px), h3 from 13 to 52px, body from 13 to 25px with 9 text colours, eyebrows in five treatments, and the Kondor section of About in the Prompt face. The client approved the Science scale for every page, Home and the Kondor section included (only Home's hero title keeps its display size).
- **Tokens (global.css):** role shorthands `--t-h1` 48/60, `--t-h2` 36/44, `--t-h3` 24/32, `--t-h4` 20/28, `--t-lead` 20/30, `--t-body` 18/28, `--t-small` 16/24, `--t-note` 14/20, `--t-eyebrow` 16/24 600, `--t-figure` 60/72. Each steps down on phones (h1 36, h2 30, h3 20, lead 18, figure 44). The `--fs-*` sizes follow the same scale, body weight is 400 and `--lh-body` is 1.556.
- **Colours:** headings `--ink`, body and lead `--ink-soft`, eyebrows `--blue-bright`; on dark grounds `#fff`, `--on-dark-soft` and `--cyan-stripe`. Off-palette text colours are gone: #28303c, Kondor blue on text, and white at 0.8–0.85.
- **Eyebrows:** sentence case, with no capitals spacing anywhere (kickers, rail labels, chapter numbers, category labels, units).
- **Arabic:** the role tokens are re-declared on every `[lang]` element, so each element resolves them with its own language:
  - Arabic text gets IBM Plex Sans Arabic, weight 700 headings, line-heights of 1.4–1.6 for headings and 1.85 for body.
  - English islands inside /ar/ keep IBM Plex.
- **Pages converted:** Home, Memowell, Who benefits, Science, Memory health, articles, About, legal pages, plus PageHead, ProBand, Note, StorePicker and TrialChart.
  - Prompt is removed from text: the `.k-type` class and its `@font-face` are gone. The Kondor logo, green line and blue band stay.
  - Phone font-size overrides on text roles are removed, and tight `ch` title widths are widened.
  - Big counters (3.11, 86 billion, results figures) are now the 60/72 figure.
  - Footer and controls (buttons, nav, form fields, chart axes) are unchanged.
- **Checked:**
  - The audit after the change shows section titles at one size (36/44) in ink or white, body at 18/28, leads at 20/30 and eyebrows at 16/24.
  - The few remaining variants are role-correct: card titles at h4 and sources at note size.
  - No horizontal overflow at 1440 and 390 on Home, Memowell, Who benefits, Science, About, an article and /ar/.
  - /ar/privacy renders Arabic headings in IBM Plex Sans Arabic at weight 700; English text in /ar/about stays in Plex.
  - Both builds and both copy checks pass.

### 2026-12-08 — Home: the wave no longer climbs over "Give it eight weeks"

Client: «همپوشانی منحنی با متن Give it eight weeks رو درست کن».

**Cause.** The "With your doctor" wave rises `--reach` (clamp 9–15rem, 24vh) above its own section, over the foot of "How to take it". That section ended with only `--section` padding (72/88/120). Once the type scale changed, the course text and its link reached into the crest. Measured with the wave fully risen, the link sat inside it by:

| Width | Overlap |
|---|---|
| 1440 | 96px |
| 1920 | 120px |
| 390 | 131px |

**Fix.** `--reach` is now declared on both `.h-dir` and `.h-where`. The foot of "How to take it" is padded `calc(var(--reach) + var(--sp-40-48-64))` instead of `--section`. The crest, at any viewport height, therefore stops a fixed gap below the last line of the section. The wave scene and its shape are unchanged.

**Checked**, with the wave at rest, measured as the gap between the course link and the crest:

| Width | Gap |
|---|---|
| 1440 | 64px |
| 1920 | 64px |
| 1024 | 64px |
| 390 | 40px |
| 360 | 40px |
| 1440, `/ar/` | 64px |

Rendered in motion, reduced motion and RTL.

### 2026-12-08 — Memory health: the article list after the client's reference (Untitled UI blog section, Figma 8671:79250)

Client: «صفحه مقالات رو مثل این فایل فیگما ریدیزاین کن». The layout follows the reference. Fonts and text colours stay the site's own (standing rule), and the page head is unchanged.

**Tabs**
- Plain labels in a row at the start.
- The current one sits on a quiet `--paper-2` panel that slides between tabs. This replaces the navy pill.
- The article counts are gone.
- The row stays sticky under the header (client 2026-12-08) on a frosted strip, and the in-place swap is kept.

**Cards**
- Two columns, 32px between them and 64px between rows; one column under 48rem.
- Each card has a wide cover (592:280) with a frosted band over its foot: author and date (e.g. 8 Dec 2026) at the start, category at the end, in white over a darkening blur.
- Below the cover: title (`--t-h3`), summary (`--t-body`, ink-soft), and "Read more" with an arrow (existing UI string, `aria-hidden`). The whole card is one link: the title.

**Covers** (client chose brand covers, no generation)
- New optional CMS field *Cover image* plus *Cover description*.
- Without one, the first image in the article's body is used. "A family notebook…" uses its photograph.
- Without either, the card draws a brand cover: the label's wave (cyan rim over a blue body) on one of four grounds, one per category:

  | Category | Ground |
  |---|---|
  | Memory health | light cyan |
  | Alzheimer's and MCI | navy, arc from the top |
  | Inflammation | cyan to blue |
  | For caregivers | pale cyan, blue wave |

- Alternate cards mirror their cover, and RTL mirrors it too.

**Pages**
- A hairline, then Previous and Next as outlined steps at the ends, with numbered pages between them. The current page sits on `--paper-2`, and gaps show as "…" past seven pages.
- Phones show "Page n of total" instead of the numbers.

**Checked**
- Rendered at 1440, at 390 and on `/ar/` (RTL).
- Tab swap, page swap and card link work, with no console errors.

### 2026-12-08 — Article page after the client's reference (Untitled UI blog post, Figma 1735:449499)

Client: «صفحه داخلی مقاله رو هم مثل این ریدیزاین کن». The layout follows the reference. Fonts and text colours stay the site's own. The eight template parts of brief Part 4 are all kept.

**Head**
- No dark stage. It is centred on the page's white under the floating header: category (linked to its page), title (`--t-h1`), summary (`--t-lead`), author, then "Published … · Last reviewed …" in the new date format (8 Dec 2026).
- Phones align it to the start.
- The breadcrumb is dropped, as in the reference. The category link and the header's Memory health item lead back.

**Cover**
- 960px wide at 12:7 (4:3 on phones), radius `--r-s`.
- Source: the article's cover field. Otherwise, a picture that opens the body moves up into the cover and leaves the body; "A family notebook…" works this way. Otherwise, the category's brand cover.
- The brand cover is now shared by the cards and the page: `components/ArticleCover.astro` and `lib/covers.js`.

**Reading column**
- 720px wide. The opening paragraph reads as the lead, closed by a hairline.
- `h2`, `h3` and `h4` on the shared scale. In-text pictures are rounded with a small caption. Quotations are centred and italic, upright in Arabic.

**Close**
- A quiet `--paper-2` panel holds Sources (DOI links) and the fixed line ("general information, not medical advice…"). Then the Related link.
- After a hairline, a footer row: the category as a tag at the start; at the end, Copy link (confirms "Link copied" for two seconds, with a status line for screen readers) and share links for LinkedIn, Facebook and X, which open the page's public address.
- New interface strings in `strings.yml` and the CMS, for agency approval and translation: `share`, `copy_link`, `link_copied`, `share_on`.

**Checked**
- Rendered at 1440 and 390, and at 390 on `/ar/` (RTL).
- Checked both the brand-cover article and the photo article. No console errors and no sideways scroll.

**Content note.** In "A family notebook…" the summary repeats the opening paragraph word for word, so the lead now reads twice. This is for the editor to change in the CMS.

### 2026-12-08 — Professional band off Memory health and the article pages

Client: «بنر Are you a doctor, pharmacist or dietitian? رو از بلاگ مقالات و صفحات داخلی مقاله ها حذف کن».

`ProBand` is removed from `BlogIndex.astro`, which covers the list, its category and page views, and from `Article.astro`.
- The list now ends with the pager and `--section` padding before the footer.
- The article ends with its footer row.

The band stays on About and Product. The content check (`scripts/check-content.mjs`) no longer requires the band under `/memory-health`. Checked at 1440, at 390 and on `/ar/`.

### 2026-12-08 — "placebo" instead of "dummy capsule" (client)

Client: «به جای dummy capsule بنویسید placebo».

Home, "What the research found":
- The result sentence now ends "…than people who took a placebo."
- "A fair test" reads "chance decided who took Memowell® and who took a placebo".
- The chart's control-line label reads "Placebo".

The approved copy in `brief/BRIEF.md` is updated with a dated note, so `check:content` checks the new wording. The result sentence (now 36ch) and the facts use `text-wrap: pretty`, so "placebo." does not sit alone on a line. Checked at 1440, 1280 and 390.

### 2026-12-08 — "plain language" removed from the copy (client)

Client approved the proposed replacements («جایگزین‌های plain language اعمال شوند»). The phrase described how we write, not what the reader gets, and read as machine-made.

| Where | Now |
|---|---|
| Home, "Who can benefit" | "…read what research says about it." |
| Memory health intro and meta | "Articles on memory, …" |
| Professional page, pointer to the articles | "The Memory health articles on this site cover this research for patients and families." |
| "What inflammation in the nervous system means", summary | "…Here is what that means." |
| "How memory is measured", meta | "…what the MMSE, CDR and RAVLT tests measure, who administers them…" |
| "What boswellic acids are", body | "…summarised on the home page and set out in detail in the professional section." |

The retired Science page entry, internal comments and the approved copy in `brief/BRIEF.md` follow suit, with a dated note.

No built page contains the phrase any more. Checked in the build and rendered on Home.

### 2026-12-08 — Memory health cards: the band in the brand's glass

Client: «فریم شیشه ای چرا تیره ست؟ باید با استایل شیشه ای برند هماهنگ باشه».

The card band no longer darkens toward the bottom. It now follows OWNER-20261019-GLASS: a neutral white wash over a real frost, a thin light rim brightest along the top, no tint and no shadow.

| Cover | Glass | Type |
|---|---|---|
| Photograph | The site header's light glass (white 72→56%, blur 18, saturate 1.6), because a picture's light can fall anywhere | Ink; date in ink-soft |
| Brand cover (the band always lies on the dark wave) | The dark-panel glass (white 16→6%, blur 14, brightness 1.08) | White |

Checked at 1440 on both list pages.

### 2026-12-08 — Article share row made operational
- Share links (LinkedIn, Facebook, X) and Copy link now use the address the page is actually open at: a script rewrites the three share links on load (`location.origin + pathname`, no query or hash); the build-time links stay as the no-JavaScript fallback.
- The review build's base address is now `https://memowell-preview.vercel.app` (`siteBase()` in `src/lib/content.js`) for canonical, og:url, og:image and the build-time share links; production keeps `site_url` from settings. Before, every link shared from the preview pointed at the production domain, which does not answer yet.
- Copy link: clipboard API in a secure context, else a hidden-field copy, else the address opens selected in a prompt. "Link copied" for 2 s plus the screen-reader status line, unchanged.
- Share previews: articles send `og:type=article` and their own photograph as `og:image` when they have one (the bottle otherwise); `twitter:card=summary_large_image` site-wide.
- Checked at 1440 and 390, /ar/ and reduced motion: share hrefs, clipboard contents, the label reset after 2 s, the no-clipboard fallback and the LinkedIn popup.

### 2026-12-08 — Question panel: standard disclosure trigger (bex-web-design, progressive disclosure)
- Client: the "✕ Close" swap was wrong for an expandable form, and so was the button's place. The ✕ + "Close" pair is a dialog's dismiss control, and the button sat at the far end of the head, away from the form it opened.
- Now one disclosure trigger, placed in the text column directly under the intro, so the form unfolds right below the control that opened it (start-aligned; mirrored in Arabic).
- The label stays "Ask your question" in both states. A trailing chevron gives the state (down = folded, up = open, 0.35 s turn, none with reduced motion), and `aria-expanded` follows it.
- While open the button steps down to outlined, so Send stays the panel's one filled button. The ✕ icon and the "Close" label are gone from the panel.
- Unchanged: focus moves to Name on opening, Escape inside the form folds it and returns focus, and without JavaScript the form stands open.
- Checked: 1440 and 390, /ar/, reduced motion; open, close, reopen.

### 2026-12-08 — Who benefits: editorial rows (client: cards and motion looked "AI" and unprofessional; option A)
- Diagnosis of the 2026-12-01 build:
  - **Cards:** a heavy drop shadow; one oversized arched corner switching sides from card to card; cards wider than the content grid.
  - **Decoration:** a glowing dot with a halo before each label; the Alzheimer's list as small tiles.
  - **Scroll motion:** a scrubbed reveal stacking rise, scale, a clip-path window and a 122% image zoom.
  - **Closing:** a particle field ("neurons as stars") and a counter.
- **Now:** the five groups are editorial rows on the 12-column grid, in the Science page's language:
  - a hairline between rows;
  - a rail with the group number (01–05, `--t-h3`, blue-bright) and its stage label, sticky beside the text on wide screens;
  - heading `--t-h2`, the approved text and sources in six columns;
  - the photograph in four columns, plain frame (`--r-m`, no shadow, 4:5; 4:3 above the text on narrower screens), always on the end side.
- **Read more** keeps the site's outlined disclosure with a turning chevron. The six difficulties are a plain list with the site's slanted bullet, two across on wide screens.
- **Motion:** only the site-wide text motion and the standard `data-reveal` rise for each photograph. Nothing is scrubbed, scaled, clipped or zoomed. `who-scenes.js` was removed.
- **Closing:** a navy panel inside the grid (`--r-xl` on all corners, brand gradient, no glow, no particle canvas). "86 billion" is a still figure; the approved text sits beside it.
- **Unchanged:** copy, sources, photographs and anchors (group ids).
- **Checked:**
  - 1440 and 390, /ar/ with reduced motion, no horizontal overflow;
  - sticky rail and photo stay inside their row.

## 2026-12-08 — Doctor summary PDF, emailed forms, newsletter sign-up, CTA audit

Client: «فایل PDF رو ری دیزاین کن… تمام CTA BUTTON ها رو چک کن… ثبت فرم ها به درستی ایمیل بشه… فرم عضویت در خبرنامه».

- **Doctor summary PDF** (`scripts/build-summary-pdf.mjs` → `public/downloads/memowell-doctor-summary.pdf`):
  - The bottle no longer overlaps text. It sits in its own end column inside a full-bleed brand-gradient header band, with the white logo, kicker, title and lead.
  - Body: two columns (inside, how to take it, before you start | the research, each study on a cyan rule).
  - The "Five questions" panel is pinned to the foot (`margin-top: auto`), numbered 1–3 | 4–5.
  - A fit loop grows the body size (8.6 → 9.3pt) until the page is full, leaving no empty band under the content.
- **Forms are emailed:**
  - Every form (general, scientific, feedback, partnership, newsletter) posts to FormSubmit (`https://formsubmit.co/info@kondor.ae`), which emails the fields to info@kondor.ae as a table with Reply-To set to the visitor.
  - `src/scripts/forms.js` shows the visitor the real outcome: "Sending…", then sent, or "could not be sent" with a link that opens their email app with the message already written. It never fakes success.
  - Hidden fields: `_subject`, `_template`, `_captcha`, `form`, `language`, plus a honeypot.
  - Provider-agnostic: Web3Forms works via the `access_key` setting; Formspree via its endpoint.
  - Both need a one-time step on info@kondor.ae (FormSubmit's activation email, or the Web3Forms key).
- **Newsletter** (`src/components/Newsletter.astro`):
  - Fields: email, an unticked required consent box, a Privacy policy link (shown only once that page is live), and Subscribe.
  - Three placements:
    - the footer, as a row between the masthead and the link columns;
    - the Memory health page head, beside the intro on the gradient (the Untitled UI blog-header pattern);
    - after each article's text, in the reading column with hairlines and no box.
  - It is not added to other pages, to avoid two sign-ups on one screen.
  - New copy is pending agency approval (BRIEF Part 7 note).
- **CTA audit:**
  - Links: all 82 preview HTML files checked statically for internal paths, `#anchors`, the download and mailto addresses: 0 broken. External shop and social links return 200 (the doi.org publisher answers 403 to bots).
  - Buttons: every `type=button` and `summary` clicked at 1440 and 390 on 9 pages; all change state, with no JS errors.
  - Form flow tested against a mocked service: empty and no-consent submissions are blocked; success, and failure with the mailto fallback, both work.
- **Fixed in passing:** the empty status box rendered because `display:grid` beat `[hidden]`; its corner radii are now logical (RTL).

## 2026-12-09 — Review site moved to Netlify

The client moved the preview to Netlify: https://memowell.netlify.app, built on every push to `claude/Memowell-Kondor`.
- `PREVIEW_URL` in `src/lib/content.js` now names that address, so canonical, og:url, og:image and the share links point to Netlify. Before this change they still pointed to the old Vercel address.
- The Vercel workflow no longer runs on push (the team is overdue), so pushes stop leaving a failed check. It can still be run by hand.

## 2026-12-09 — CMS saves to the review branch

- Decap's GitHub backend now writes to `claude/Memowell-Kondor`, the branch Netlify publishes, instead of `main`. Under the editorial workflow each edit is a `cms/…` pull request against that branch; Publish merges it and Netlify rebuilds. `site_url` and `display_url` point to https://memowell.netlify.app until launch.
- The CMS had not been loading at all: Decap rejected the config because two `list` fields (Photo → Available widths; Form → Fields left out) used `i18n: duplicate`, which Decap accepts only as true or false on such lists. Both now use `i18n: true`; the values live only in the English files, and the code falls back when they are missing. The editor now opens on "Login with GitHub".
- Sign-in needs Netlify's GitHub OAuth provider to be installed (Netlify UI); that cannot be done from the repository.

## 2026-12-09 — Newsletter out of the article; form activation

- Client: «اینجا جای سابسکرایب نیست». The sign-up is removed from the article page, where it sat between the text and the sources. It stays in the footer and in the Memory health page head.
- Client report: "Sorry, the sign-up did not go through". The service answered `{"success":"false","message":"This form needs Activation…"}`, confirmed with a test to a reserved example.com address. FormSubmit holds every message for info@kondor.ae until "Activate Form" is clicked in the email it sent on the first submission. The page reported the failure honestly, with the email-app fallback. Nothing changes in code; delivery starts once the form is activated.

## 2026-12-09 — Science results: sources under the conclusion

- Client: «Sources رو ببر زیر کادر Therefore بذار و یکی از دیوایدر ها رو حذف کن». The results section's sources line now sits 16px under the conclusion frame and rises in with it.
- It has no hairline of its own: of the two dividers under the frame, the sources' rule is gone and the section's own boundary stays.
- Other Science sections keep their sources line as before.

## 2026-12-09 — Who benefits: back to the previous version

- Client: «این صفحه رو به ورژن قبلی برگردون». `src/views/WhoItsFor.astro` and `src/scripts/who-scenes.js` are restored exactly as they were before 47930d0: the framed cards and their scroll scenes.
- The Option A editorial rows (47930d0) stay in git history and can be restored from there.
- Copy, sources and photographs are the same in both versions.

## 2026-12-09 — Who benefits: lighter card shadow

- Client: «سایه کارت ها رو الویتشون رو کمتر کن».
- The cast shadow is lighter: was `0 40px 80px -56px` at 0.5, now `0 24px 48px -32px` at 0.16.
- The hairline inset that frames each card is unchanged.

## 2026-12-09 — Who benefits closing: previous type sizes

- Client: «این سکشن رو هم به ورژن قبل برگردون، ورژنی که فونت 86 billion neurons بزرگتر بود».
- The closing band's type is back to its sizes before e145994 (the site-wide type scale):
  - "86 billion": `clamp(4rem, 1.5rem + 8.5vw, 10.5rem)`, 700, line height 0.88, tracking −0.05em;
  - "NEURONS": 14px uppercase, tracked 0.22em (no tracking or capitals in Arabic);
  - title: up to 44px, 20ch;
  - text: 17/1.7;
  - sources: 14px.
- The 8px-grid spacing from 09f26cc is kept.
- Arabic fix, same day: the "neurons" label now sits under the right end of "86 billion". Before, the figure used `justify-items: end`, which in RTL means the left edge, so the label landed on the left.

### 2026-12-09 — Interim article covers from the existing photo library

- The eight draft articles on /memory-health now carry a `cover` and `cover_alt` taken from the site's own photo library (`public/img/photos/`), cropped once to the 12:7 article-hero ratio at 1600 px and saved as `public/images/editorial/<slug>-cover.webp`; the 592:280 card crops from the same file.
- Pairing (subject first, no repeats; the approved "family notebook" article keeps its own photograph, so the calendar photo is not reused): brain fog → family-pause; family history → caregiver-walk; forgetting names → hcp-evidence; how memory is measured → pro-reading; inflammation → lab-inflammation; talking to a parent → wellness-lunch; boswellic acids → capsule-resin; MCI → patient-routine.
- These are interim. The generated covers (Kondor brand route) remain blocked until the kondor-studio plugin is released with corrected pins; when they arrive, only the `cover` path in each article changes.
- Checked at 1440, 390, /ar/ and reduced motion: all covers load, no broken images, crops keep faces in frame.

### 2026-12-09 — Newsletter removed from the Memory health page head

- At the owner's request the subscribe form no longer sits in the /memory-health page head (all locales). The head is back to title and intro. The newsletter remains in the footer on every page. The `head` variant is kept in `Newsletter.astro` but is unused.

### 2026-12-09 — New page: Memory Corner (/memory-corner)

Owner's request: one page for memory tests, sudoku, food for memory with recipes, and the YouTube podcast as a gallery. Name chosen: **Memory Corner** (FR "Le coin mémoire", AR "ركن الذاكرة" when translated): plain, friendly to the 55+ reader and caregivers, and it promises a place to spend a few minutes rather than a medical test.

- **Journey.** Visitor question → answer → next step: "Can I check my memory?" → two short games, framed as games, not tests (note under the table: a score says nothing about health; worried → doctor) → sudoku → "What should I eat?" → the research in plain words with sources, the MIND pattern as two lists, four recipes → podcast → professional band.
- **Memory games.** The Human Benchmark tests named by the owner cannot be embedded (another company's product and pages). Two games built for this site instead, on the same well-known task types: *pattern memory* (squares light, repeat them; one more square per level; 3×3 growing to 6×6; three wrong taps cost a life, three lives) and *word memory* (seen / new; three wrong answers end it). They sit on one dark brand-gradient table switched by tabs; the lit square takes the label's cyan, a found square white. Best scores stay in the visitor's browser only.
- **Sudoku.** Generated in the browser with a single solution (Easy 40 / Medium 32 / Hard 27 givens), board beside its controls on the paper-2 ground; number pad, notes, erase, check (marks wrong entries), conflicts shown live, keyboard play (arrows, 1–9, Backspace, N). The puzzle in progress survives a reload.
- **Food for memory.** Research summary written from four verified sources (Morris 2015 ×2, Morris 2018, Barnes 2023 NEJM trial: the honest null result is stated). MIND "often / less often" lists, a warfarin caution, four recipes that open in place (native disclosure). Photo: the library's wellness-lunch.
- **Podcast.** Editors paste YouTube links in the CMS (Memory Corner → Podcast → videos); the first plays on a 16:9 stage, the rest form a scrolling row. Nothing loads from YouTube until play is pressed (youtube-nocookie embed). Until videos and the channel link are added, the review build shows Pending markers and production would hide the chapter.
- **Navigation.** "Memory Corner" added to the main menu and the footer's Learn column. Menu items whose page is not published (this draft in production) are now left out automatically, so production stays unchanged until approval. Six items fit on one line from 1200 px (link padding tightened between 75 and 87.5 rem).
- **Status.** Page is `draft`: review build only. All copy is new, pending agency approval; the food summary needs scientific-officer approval.
- Checked: 1440, 1200, 390 (touch), /ar/ with reduced motion; no overflow, no console errors; games, sudoku (check, solve, reload) and the podcast stage (with temporary test videos, removed) exercised in a browser.

### 2026-12-09 — Memory Corner revised after the client's UX/UI report; review notes hidden site-wide

Sources: the client's report (Memowell-Memory-Corner-UX-UI-Report-FA.pdf) and prototype (Memowell-Memory-Corner-UX-UI-Proposal.html), plus four owner messages during the work. The prototype's structure was followed; its teal colours and type were not (not brand tokens): everything is built in the site's own system (brand blue, IBM Plex, existing components, spacing in multiples of 8).

- **No internal notes on the site (owner: «Pending ها و cms message ها رو روی سایت نمایش نده»).** New flag `SHOW_REVIEW_NOTES = false` in `src/lib/content.js`. Pending markers, "not supplied" slots, "(unpublished)" footer labels, draft badges on the blog index and the action notes are hidden on every build, review build included. The gaps stay listed in the brief (Part 9) and here. Checked: no such text in any page of dist-preview.
- **Hero.** Title "A little time for your mind", short intro, two actions (Explore memory games → #games, Discover food for memory → #food). The chapter pills are replaced by **four quick-entry cards** under the hero (icon tile, name, one line, 01–04), 4 → 2 → 1 columns.
- **Games.** Four game cards above the table. The two played here are the tabs (the chosen card shows "Playing now", navy border and tile; arrow keys, Home/End). The two **Human Benchmark** challenges (Visual Memory, Verbal Memory) are links that open their website in a new tab, with a line saying it is a separate site with its own terms. They are not embedded: their pages carry ads and tracking. The note under the games now says they are for fun, not medical or diagnostic tests, and that scores stay on the device and are not collected.
- **Sudoku.** One white panel on the paper ground; a visible progress line ("41 squares to fill"), "Check answers", a tap hint on touch screens and the keyboard hint elsewhere. Not called a daily puzzle.
- **Food for memory: recipes only (owner: no sources, "a recipe here, not an article").** The research summary, its sources and the MIND food lists are removed. The section is a short intro with the photo, four recipe cards (pale brand-wash tile with a line icon, meal, time, serves, name, one-line intro, "Made with", and "View recipe" opening ingredients and method in place), and the warfarin caution. No food photography yet: real photos, or the Kondor brand route once fixed, would replace the icon tiles.
- **Podcast.** With episodes: a featured episode (thumbnail, duration, play, "Featured episode", title, description, YouTube link) beside an episode list (thumbnail with duration, title, date); the caption follows the chosen episode. Nothing loads from YouTube until play is pressed; no autoplay on load. Without episodes: a plain empty state for visitors ("The first episodes are on their way"), shown in every build.
- **Professional band removed from this page** (owner: «بنر Are you a doctor رو حذف کن»). It remains on the other pages.
- **CMS.** New fields declared in the pages collection: card_line, picker_label, play_here, playing, external_note, new_tab, the external challenges list, card lines in both games, progress, progress_one, tap_hint, mind_label, featured_label, empty_title, empty_body, recipe icon/intro/made-with, video description/duration. Removed: the MIND lists and recipes title/intro fields.
- Checked: 1440, 390, /ar/ with reduced motion; no overflow, no console errors. Exercised in a browser: pattern game to level 4, word game to game over, sudoku progress/check/solve/reload, game-card tabs by click and keyboard, external links (new tab, rel=noopener), podcast with temporary test videos (no YouTube request before play; caption and stage follow the chosen episode), then removed.

### 2026-12-09 — Memory Corner as its own landing page: the board hero

Owner: the page need not follow the other pages' template ("you can remove the header… it can be an attractive landing page"), then "design an attractive hero section". Designed with bex-web-design (design diversity, cinematic direction, GSAP choreography).

- **Premise and mechanism.** The page is "a little time for your mind" and its first chapter is a memory game, so the game's own board opens the page. Every other inner page opens on the dark gradient head; this one opens on a pale sky ground with a large type-led title on the left and a 4 × 4 navy board on the right. Squares light up in short sequences of three, as in the game. Four of the squares carry the chapters' icons: games (lit cyan), sudoku, food and podcast.
- **Transformation.** With the scroll (desktop: the hero is pinned for 1.1 screens and scrubbed), the twelve plain squares step back from the centre out and the board plate fades. The four chapter squares travel and grow into a 2 × 2 grid of chapter cards: the games square turns from lit cyan to navy, and each icon hands over to the card's icon, number, name and line. The ending is held so the cards can be read. The title, intro and the two actions stay in place throughout; the cards are links at every stage.
- **Adaptations.** Phones and narrow screens (< 56.25rem): no pin; the hero stacks, and the scene plays once (about 1.7 s) when the board is in view, after one lit sequence. Reduced motion and no-JS: the resolved four cards, no board. RTL: cards mirror (games on the right). Reverse scroll rebuilds the board; anchor entry (#food) lands normally.
- **Continuity.** Each chapter head now starts with the same square (icon, number 01–04, chapter name), so a card and its section read as one thing. The quick-entry row and the standard page head are gone.
- **Removed (owner).** The two Human Benchmark cards and their note: both games are built on the page and the page does not link out. The games intro now says the two games are played here. The striped corner pattern on the dark game table is removed (owner: it looked ugly behind the board).
- **Fixed.** The game's Start button stayed visible during play ("Your turn" beside "Start"), because the button style overrode `hidden`. It now hides while a game runs.
- Checked: 1440 (start, midpoint, resolved, reverse, #food entry), 1024, 390 (plays on view), /ar/, reduced motion; no overflow, no console errors; games, sudoku and tabs exercised again.

### 2026-12-09 — Memowell® page: new "Before you start" photograph

- The client supplied a new photograph for the "Before you start" section (/memowell): a doctor talking with an older couple at a consulting-room table, the Memowell® bottle on the table, a scan on the screen behind. It replaces `researcher-lab` (all locales; the section reads its photo from the English page). Saved as `public/img/photos/consult-couple-{640,1024,1493}.webp` (portrait source, 1493 × 2000; no upscaling). The section keeps its 4:3 frame with the arched corner and the label's striped shape behind it; focus 50% 38% keeps the three faces and the bottle in view. Checked at 1440, 390 and /ar/.

### 2026-12-09 — "Before you start": two words no longer bold

- At the owner's request, "pregnancy" and "breastfeeding" in the "Why under a doctor's supervision?" paragraph are plain text (wording unchanged; "under a doctor's supervision" stays bold).

### 2026-12-09 — "Before you start" cards: thin icon rings

- At the owner's request the round frame around each card icon is now a 1px cyan hairline (was a 0.35rem soft ring).

### 2026-12-09 — /memowell: timeline, capsule, glass card; footer slogan

- "Over the weeks" timeline: each week's dot now sits centred on the line (the dot was 4px toward the text; measured equal at 1440, 390 and /ar/).
- Composition stage: the upper capsule on the end side (beside "Bacosides from *Bacopa*") moved outward and down, closer to its entry (x 104 → 111%, y −5 → 12%; mirrored in RTL).
- "How to take it": the glass shape is smaller (80% → clamp(26rem, 72%, 30rem) of the column) and its statement uses the h4 role; the title and the sentence each set on two lines at 1440, 1024, 390 and in RTL.
- Footer: the catalogue slogan is written "LIVE WELL STAY WELL" without the comma (owner, 2026-12-09) — footer slogan, last footer line, the summary PDF line and the content check.

### 2026-12-09 — Who benefits: client photographs (on /who-its-for and the home "Who can benefit" gallery)

- "People who value better memory…": the client's photograph of a man reading at the kitchen counter over breakfast (`reader-kitchen`, 880 × 1168, replaces the terrace lunch).
- "People with mild cognitive impairment": the client's photograph of a father and daughter with a photo album (`album-afternoon`, 2000 × 2000; replaces the follow-up appointment on /who-its-for and the routine photo in the home gallery). The client first assigned it to "past mid-life", then corrected it to MCI; past mid-life keeps the seaside walk.
- "People with a family history of Alzheimer's disease" (/who-its-for): the planner-at-home photograph, previously on the Alzheimer's row (as on the home gallery already). The Alzheimer's row takes the family photograph that was on the family-history row, so no photo appears twice on the page.
- Both client images show the Memowell bottle as supplied; nothing was generated.

### 2026-12-09 — Who benefits: "People past mid-life" photograph

- The client's photograph of a mother and son playing backgammon on a white terrace (`backgammon-terrace`, 1493 × 2000) replaces the seaside walk on /who-its-for and in the home "Who can benefit" gallery. The seaside walk stays on /memory-health. The bottle is in the client's image; nothing was generated.
- Housekeeping: four review screenshots committed by mistake in 09b6335 removed from the repository.

### 2026-12-09 — Professionals: "Report what you observed" photograph; article removed

- /science/professionals, "Report what you observed": the client's photograph of a pharmacist at the counter with a tablet (`pharmacist-tablet`, 1080 × 1920) replaces the temporary library image (`partners-counter`, which stays in the media folder). The bottle is in the client's image; nothing was generated.
- At the owner's request the article "A family notebook, one photograph at a time" is removed from the site (its Markdown file and its editorial image). No other page linked to it.

### 2026-12-09 — Memory Corner: Food for memory heading

- At the owner's request the "Food for memory" heading reads "Eat well, STAY well" (was "Eat well, live well"), echoing the catalogue slogan. Casing as the owner wrote it.

### 2026-12-09 — Memory Corner: Food for memory as a full-frame header

- The owner found the Food for memory photograph too small. The section now opens with a full-width band (paper-2 ground, 30–42rem tall): the terrace photograph takes the end 68% of the band and fades into the ground on its start edge; the mark, "Eat well, STAY well" and the lead sit on the plain ground on the start side, clear of the couple's faces (focus 28% 20%). No radius, no shadow. Mirrored in RTL (photo on the left, text on the right). Phones: the photograph full width (4:3) above the text, fading into the ground at its foot. The recipes follow below unchanged.
- Checked at 1440, 1024, 390 and /ar/, reduced motion; no horizontal overflow, no errors.

### 2026-12-09 — Home: "inflammation and memory" photograph

- The client's photograph of two researchers at the bench, one taking notes (`lab-notebook`, 1620 × 1080, focus 50% 30%), replaces the 2026-11-22 lab image in the home "One thing researchers are looking at: inflammation and memory" section. Both faces and the bottle stay in the crop at 1440, 1024, 390 and /ar/. The bottle is in the client's image; nothing was generated.

### 2026-12-09 — Home: "Start the conversation with your doctor" photograph

- The client's photograph of a doctor talking with an older couple in a consulting room (`doctor-family`, 1620 × 1080) replaces `doctor-office` in the home "With your doctor" band. The bottle is in the client's image; nothing was generated.
- The cyan wave covers the photo's start edge on wide screens, so the crop is set per width: phones show all three faces (focus 40% 40%); desktops from 80rem keep the doctor, the woman, the joined hands and the bottle (55%); narrower desktops (56.25–80rem), where the strip is too narrow for both women, lead with the doctor and the bottle (70%); RTL, where the wave is on the other edge, 80%. The overrides use `.photo img` so they win over the Photo component's own focus rule.
