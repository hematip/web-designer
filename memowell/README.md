# Memowell® website

The Memowell site for Kondor Pharma, built from `brief/BRIEF.md` (the agency-approved brief) with the `bex-web-design` skill.

- Design rationale, concept and the signature-scene contract: [`docs/design-brief.md`](docs/design-brief.md)
- Open questions for the client, one editable Word file (Persian; scientific review of sentences published at the client's direction, conflicts with the brief, Part 9 gaps, trimmed by the designer to 21 items): `docs/Memowell-client-questions.docx` (2026-11-22)
- Digital ideas register (site / community / app, with decisions): [`docs/digital-ideas.md`](docs/digital-ideas.md); client summaries (Persian): `docs/Memowell-digital-ideas.pdf` (ideas by site / community / app, social–site cycle) and `docs/Memowell-self-tests-feasibility.pdf`
- One-page doctor summary (the primary action): `public/downloads/memowell-doctor-summary.pdf`, built by `node scripts/build-summary-pdf.mjs` from approved site copy; review render in `deliverables/`. Linked from the site at the client's direction (2026-11-21); the file itself still needs the scientific officer's sign-off.

## Stack

| Part | Choice | Why |
|---|---|---|
| Site | Astro 5 (static HTML, no client framework) | Fast, accessible pages that any host can serve. Correct URLs, titles and meta for SEO, which matters because the blog is the main search entry |
| CMS | Decap CMS 3.16.3 at `/admin` | Git-based, so content lives in this repo. Editorial workflow (**Draft → In review → Ready**) and side-by-side EN/FR/AR editing from day one |
| Type | IBM Plex Sans (all Latin text), IBM Plex Sans Arabic (AR) | All OFL, self-hosted via npm. One family across EN/FR/AR; reasons in `docs/design-brief.md` ("Typeface change") |
| Motion | GSAP 3.15 (ScrollTrigger, SplitText, Flip; standard no-charge licence) + Lenis 1.3.26 smooth scroll | One GSAP-ticker clock. `gsap.matchMedia` handles desktop, mobile and reduced motion. HTML renders complete content; JS enhances it |
| 3D (v3, in the hero since v4) | Three.js r186 (WebGL), only in the home hero scene (`src/scripts/formulation-3d.js`) | Loaded as a separate chunk once the browser is idle after first paint, so the page never waits for it. All geometry is procedural (no external models or textures). Without WebGL the static SVG capsule poster stays |

## Commands

```bash
npm install
npm run dev              # local development at http://localhost:4321
npm run build            # production build → dist/ (EN only, approved content only)
npm run build:preview    # review build → dist-preview/ (EN/FR/AR, drafts, muted pending notes, noindex)
npm run check:content    # verifies the copy deck verbatim, banned words, disclaimers and internal links (run after build)
npm run cms              # local CMS backend; then open http://localhost:4321/admin/
node scripts/a11y-check.mjs http://localhost:4321 / /memowell/   # axe-core WCAG A/AA scan of a running build
node scripts/build-summary-pdf.mjs                                  # rebuild the one-page doctor summary PDF from site copy
BOTTLE="x,y,h" node scripts/prepare-photo.mjs <src.png> <name>       # export a photo's WebP set, seating the official bottle cutout at a point
BOTTLE_BOX="x0,y0,x1,y1" node scripts/prepare-photo.mjs <src.png> <name>   # same, but fitting the cutout to a bottle already in the frame (packshots)
```

**Review preview.** Since 2026-12-09 the review site is https://memowell.netlify.app. Netlify is connected to the repository, so every push to `claude/Memowell-Kondor` builds the preview: all locales, drafts marked Pending, `noindex`, and `robots.txt` disallowing everything. It publishes automatically. The build settings live in the Netlify UI (base `memowell`, `SITE_MODE=preview`, output `dist-preview`); the repository has no `netlify.toml`. `PREVIEW_URL` in `src/lib/content.js` gives the canonical, og and share links that address. The old Vercel workflow (`.github/workflows/memowell-preview.yml`) no longer runs on push, because the Vercel team is overdue; it can still be run by hand (Actions → Run workflow) once `VERCEL_TOKEN` points to an account in good standing.

## How content works

- `content/pages/<lang>/<page>.yml` holds the page copy, `content/site/<lang>/strings.yml` the navigation, footer, disclaimers and UI text, and `content/articles/<lang>/*.md` the blog. `content/settings/*.yml` holds downloads, form endpoints, contact details and published languages.
- **Publishing gate.** The production build shows only entries whose `status` is `approved`. Drafts appear only in the preview build. The client removed the global preview banner; local pending states and `noindex` remain.
- **Languages.** EN is the default at `/`; FR is at `/fr/` and AR at `/ar/`, with a full RTL layout. In the production build they stay unpublished until `published_locales` in Settings includes them. Until a translation exists, the preview shows the English original inside the mirrored layout with English language semantics. Nothing is machine-translated for publication.
- **Honest states.**
  - Forms open the visitor's email app addressed to the `email` set in Settings → forms (info@kondor.ae since 2026-11-30); a form-service `endpoint` overrides it; with neither, a form stays disabled with "This form will open soon."
  - The summary PDF is linked. There is no partner catalogue (client, 2026-12-07), so the partners section has no download button.
  - Unpublished pages are never linked.

## Visual direction (v3, 2026-11-08): "the label, in motion"

- One blue family from the catalogue (navy #243677 → deep navy #282764, blue #1A428A, bright blue #124A95, cyan #06B2C8, stripe #5ECFD9) on white/paper; the brand gradient (bright blue → deep navy) is the only dark ground. Blobs, stripe fields and drops from the label are the surfaces and the motion (see `components/Blob.astro`); glass panels, aurora and warm tones are retired.
- v4: the hero is the formulation story (resin → capsule) in real-time 3D; the official bottle appears in the closing panel.
- Large IBM Plex Sans display type with one colour accent word.
- Soft rounded cards, 32–44px radii, and a floating white pill navigation.

Full record: `docs/design-brief.md` → "Version 2".

### Homepage signature scenes

1. **K-Vie™ (and a look inside it at AKBA) → capsule, told while you scroll** (v6 story, 2026-10-26/27; v5 order: hero question → "why" → this story; real-time 3D, pinned on desktop, the scene pins on phones). Placing it in the hero (v4) was reverted: the hero question followed by a transformation ending on a capsule read as problem → product → solution.
   - the approved §3 heading and five chapters appear one at a time, each changing together with its stage of the scene:
     1. *Micronized*: coarse golden K-Vie™ granules break up from the base and the fine dust spins into a slow vortex;
     2. *Microcrystalline*: the dust snaps into a rotating 3D crystal lattice;
     3. *K-Vie™ · standardised to 40% boswellic acids*: two in five crystals (40%) turn gold;
     4. *Inside K-Vie™ · AKBA*: the camera flies through the lattice while its crystals stream past; a glowing gold crystal comes in from deep space, opens on its way, and the AKBA molecule grows out of it while travelling, arriving at the centre built bond by bond from its real 3D conformer (PubChem CID 11168203; `src/scripts/akba.js`);
     5. *Vegetarian and gluten-free*: the finished AKBA makes one full turn with the scroll, then turns to the capsule's axis and shrinks to fit; the body half slides over it from one side, the cap comes from the other and telescopes over the body's open end, closing the molecule and its dust inside; the capsule then turns under a sweeping light.
   - each chapter plays its stage in the first ~70% of its scroll range and holds the resolved frame while it is read; one scrubbed value drives text and scene, so reverse scroll and skips land on the same frame;
   - chapter texts are whole sentences of the copy deck (§3, including "AKBA (acetyl-11-keto-β-boswellic acid) is one of the boswellic acids.", and the `/memowell` sentence "One bottle holds 90 vegetarian capsules."), in order; a five-part rail shows progress;
   - keyboard: tabbing to a link in a chapter that is not on screen scrolls to that chapter;
   - phones: the scene takes the screen with the chapter text over its lower part;
   - reduced motion / no JavaScript: the five chapters listed beside the closed capsule; without WebGL the SVG capsule poster stays.

   It shows the "difference from ordinary frankincense" using only the copy's own words. No body, bloodstream, brain or mechanism appears, and nothing is tied to a memory outcome.
2. **Who can benefit from taking Memowell®?** (formerly "Who it's for", and before that "Who it was studied in"): four large numbered reading stages beside an illustrative photo contact sheet. On wide, tall screens the gallery stays beside the text and re-composes to feature the current context. The client removed the photo number badges and the numbered navigation beneath the gallery. The text stays in native vertical flow. Phones show each photograph below its corresponding group; short screens and reduced motion use the static composition.
3. **Evidence:** study context and its source sit beside the result sentence, which lights up word by word. "3.11 points higher on MMSE" resolves in cyan inside its full sentence.
4. **One capsule with each of the three main meals:** a capsule drops in and splits onto three plates.
5. **Hero film (v7, Kondor Brain):** a silent 15-second Seedance 2.5 film behind the approved hero copy — "the wall of names": a grandmother shows her granddaughter the family photo wall, tells their stories, checks one name on the back of a frame, and they hang a new photo of the two of them (scenario and direction in `docs/kondor-brain/hero-film-direction-v3.md`, approved by the client; it replaced the v2 market film, which the client rejected). Concept: meaningful connection. No product, no text in frame, no headscarves (client instruction). It plays once and holds its last frame; a pause/play button sits in the hero corner (WCAG 2.2.2). Reduced motion never starts it; the poster is the last frame. Phones load a 720p file; WebM (VP9) first, MP4 (H.264) for Safari. `[LOCAL REGULATORY REVIEW REQUIRED]`: AI-generated people need Kondor sign-off. The two button labels ("Pause video", "Play video") are new interface words in CMS → Shared site text.
6. **Supporting motion:**
   - hero load choreography (masked line reveal, the intro rising in);
   - pointer-following aurora on the remaining relevant stages; the homepage hero keeps its original family film on a calmer navy field;
   - closing-banner Appear replays on each full scroll re-entry from either direction: the heading, paragraph and contact action enter in order, followed by the bottle; reset waits until the section leaves the viewport, reduced motion stays static and keyboard focus completes the entrance;
   - batched reveals on inner pages.
7. **Below 900px:** the directions scene plays scrubbed in normal flow. The formulation scene keeps its existing phone pin and chapter system; the audience index has no pin at any width.
8. **Reduced motion and no JavaScript:** final composed states, with no Lenis.

## Domains (configure at the host; the hosting provider is still open)

| Domain | Action |
|---|---|
| `memowell.kondorpharma.com` | Primary host (all languages) |
| `memowell.ca` | 301 → `https://memowell.kondorpharma.com/` (or `/fr/` once French is published, if the client wants FR as default for .ca) |
| `memowell.ae` | 301 → `https://memowell.kondorpharma.com/` (switch to `/ar/` only after the Arabic version is approved and the UAE permit is obtained) |
| `memowell.ru` | 301 → `https://memowell.kondorpharma.com/`; target language is undecided (brief Part 9) |

Also on hosting:

- Decap `backend` (2026-12-09): GitHub `hematip/web-designer`, branch `claude/Memowell-Kondor`, the branch Netlify publishes from. Each edit opens a `cms/…` pull request against it, and Publish merges it, which rebuilds https://memowell.netlify.app. Sign-in needs Netlify's GitHub OAuth provider (Netlify → Site configuration → Access control → OAuth → Install provider → GitHub, with a GitHub OAuth app whose callback is `https://api.netlify.com/auth/done`). At launch, change `branch`, `site_url` and `display_url`.
- Serve `dist/404.html` for unknown paths.

---

## Placeholders and pending items (single handoff list, brief Part 8.4)

Every item below is built around and never invented. Preview pages keep local pending markers where relevant. At the client's request the homepage closing panel no longer offers the unavailable PDF; other pages retain their truthful unavailable-file states.

### Open gaps from the brief (Part 9)

| # | Item | Where it shows | What the site does now | Owner |
|---|---|---|---|---|
| 1 | Contact details | `/about#contact` offices block, footer Contact column | **Set 2026-11-30** from kondorpharma.com and kondor.ae (client direction): Canada and UAE offices, emails, phones, WhatsApp, four social profiles (Settings → contact). To confirm: UAE company name "Kondor Medical" (kondor.ae) vs "Kondor Medica Inc." (kondorpharma.com) | Client |
| 2 | Scientific officer's email | Scientific-question and feedback forms | **Set 2026-11-30**: info@kondor.ae. Send opens the visitor's email app with the message composed (no form service); an endpoint in Settings → forms overrides it | Client |
| 3 | Recipient and response time for the general form | `/about#contact` general form | Recipient **set 2026-11-30** (info@kondor.ae); response time not stated | Client |
| 4 | Partnership form recipient | `/about#contact` | **Set 2026-11-30**: info@kondor.ae | Client |
| 5 | Updated logo with ® | Every page (header, note, footer, PDF) | Ruled 2026-11-30 (® correct): the site's two logo PNGs now carry ® redrawn in place of ™; the client's master file with ® is still to come | Client |
| 6 | Amounts per capsule | `/memowell`, home formulation, professionals, summary PDF | **Resolved**: 333 mg K-Vie™ (2026-11-08); 100 mg *Bacopa* and 8.32 mcg vitamin D3 (2026-11-30) | Client |
| 7 | Mid-life dose (catalogue: 1 a day vs client: 3 a day) | `/who-its-for` "From mid-life onward" | Resolved 2026-11-08: one a day from about age 50 (client product document) | Client / scientific officer |
| 8 | Approval of the four "needs approval" claims: use with medication, K-Vie™ formulation, eight weeks, mednet.ca | Home §3 and §6, `/memowell`, `/science`, summary PDF | Copy deck wording used; use with medication and eight weeks **approved 2026-11-30**; **mednet.ca not shown anywhere**. The site must not go live before sign-off | Scientific officer |
| 9 | Case reports | — | **Removed 2026-11-30** at the client's direction; `/science/case-reports` redirects to `/science` | — |
| 10 | Registration status in the UAE, GCC, MENA and Russia | `/about#availability`, Arabic version | Only the Canada block is written; the page is ready for per-country blocks | Client |
| 11 | Is Iran / Persian in scope? (memowell.ir appears in the catalogue) | Project scope | Not built | Client |
| 12 | Which language `memowell.ru` opens in | Domain setup | See Domains above | Client |
| 13 | French and Arabic translations | `/fr/`, `/ar/` | Structure, switcher and RTL built; content falls back to English in preview only; unpublished in production | Client's translator + scientific officer |
| 14 | One-page summary PDF | `/memowell` (summary section) | **Built and linked** (`public/downloads/`, from approved site copy); the file awaits the scientific officer's sign-off | Scientific officer |
| 15 | Catalogue PDF for partners | `/about#partners` | Button disabled, "This file will be available soon." | Client |
| 16 | Amazon listing URL(s) | `/about#availability`, home closing | **Set 2026-11-22** from the public listings (Amazon.ca ASIN B09FYCHR47, Amazon.com ASIN B08T21L6MT); Amazon.ae added 2026-11-30 from the client in Settings → `amazon_urls`; the home closes on "Buy on Amazon.ca / .com" | Client confirms the listings are official |
| 17 | Terms of use text | `/terms` | Draft page, not generated in production; footer shows the label without a link | Client |
| 18 | Analytics tool, if any | Privacy policy | None installed; no cookies set | Client |
| 19 | Logo files for Health Canada and mednet.ca | Possible trust marks | None shown. Client 2026-11-30: files to come from Ms Jahani; no Alzheimer's Association logo | Client |
| 20 | "Essential content" question left unanswered | Possible extra section | Nothing added | Client |
| 21 | Hosting provider | Deployment, CMS backend | Static `dist/` works on any host; Decap backend to be set | Client |

### Items raised during the build

| # | Item | Detail |
|---|---|---|
| 22 | Privacy policy translations | EN, FR and AR translations of the client's Persian draft are written (`content/pages/*/privacy.yml`) with status **draft**. They need client and scientific-officer approval. The analytics tool and the access/deletion contact route still need adding. The draft mentions a newsletter; none is built. Until approved, the production footer shows "Privacy policy" without a link. |
| 23 | Study citation details | Closed 2026-11-21: the client ruled the DOI links are sufficient. The optional citation / publisher / full-text fields stay in the CMS for later use. | — |
| 24 | Blog articles | All eight bodies are now drafted from the recorded sources (one from the client document's mechanism section, seven on 2026-11-22); summaries and meta descriptions filled. Status stays **draft** (preview only) until the scientific officer approves each; author and dates still to come from the client. |
| 25 | Missing meta descriptions | No meta description was supplied for `/about` (the one About page uses the Contact description meanwhile). |
| 26 | Arabic footer line | The NPN only has meaning in Canada. The Arabic footer line must be worded so it does not read as a local licence (translator + scientific officer). |
| 27 | Testimonials | None in v1, as required. No placeholder is shown publicly; add a section later from consented feedback. |

### Words used on the site that are not in the copy deck (flagged for agency approval)

These are interface or structural words, and none of them is a claim. They are all editable in **CMS → Shared site text**.

| Where | Text | Note |
|---|---|---|
| Header action | "Taking this to your doctor" → `/memowell#summary` | The approved `/memowell` heading reused as the "doctor summary" action; avoids a dead PDF link |
| Summary card on `/memowell` (decorative, `aria-hidden`) | Title "Taking this to your doctor"; rows "What's inside Memowell", "What the research found", "How to take it", "Five questions worth asking" | Fragments of approved headings and the `/memowell` §6 sentence; also a heading in the draft PDF. The duplicate homepage card is retired |
| Composition stage on `/memowell` (2026-11-29) | Entries "K-Vie™ boswellic acids — From the resin of *Boswellia* trees. 333 mg in each capsule."; "Bacosides from *Bacopa* — From the *Bacopa* plant, in every capsule."; "Vitamin D3 — In every capsule, alongside K-Vie™ and bacosides."; "Vegetarian, gluten-free capsule — The capsules are vegetarian and gluten-free." (a title and one line each, client 2026-11-29) | Rewordings of the approved composition sentences; no new claim. Editable in **CMS → Pages → Memowell → What's inside → Ingredients**. Amounts of bacosides and vitamin D3 stay out until the client supplies them (Part 9) |
| Ingredient blocks under the composition stage on `/memowell` (2026-11-29) | "Bacosides from *Bacopa*" and "Vitamin D3" descriptions (what each ingredient is and where it comes from), and the gluten-free bridge line | New text, descriptive, no effect claimed; **needs the scientific officer's approval** (brief Part 4 note). Editable in **CMS → Pages → Memowell → What's inside → Ingredient details** |
| Gluten note on `/memowell` (2026-11-29) | Beat labels "What gluten is", "Why it matters", "How Kondor Pharma keeps it out" | Structural labels over the approved paragraph, no claim; three phrases of the paragraph are set in blue (emphasis only). Editable in **CMS → Pages → Memowell → What's inside → Gluten note: beat labels** |
| "Before you start" on `/memowell` (2026-11-29) | Point labels "Check your health history", "Watch the first days", "Keep your prescriptions" | Structural labels over the approved caution sentences, no claim; editable in **CMS → Pages → Memowell → Before you start → point labels** |
| "How to take it" on `/memowell` (2026-11-29) | Timeline marks "Week 8", "Week 24" (the part labels "Every day" and "Over the weeks" were removed 2026-11-30) | Structural labels taken from the approved steps ("Morning, noon and evening", "about eight weeks", "at least 24 weeks"); no claim. Editable in **CMS → Pages → Memowell → How to take it** |
| "Where to find Memowell®" on `/memowell` (2026-11-30) | Facts "90 vegetarian capsules", "Made by Kondor Pharma in Canada", "NPN 80107357"; under each store tile its address ("amazon.ca", "amazon.com") | Taken from the approved intro sentence; no claim. Editable in **CMS → Pages → Memowell → Where to find → facts** |
| Hero (v2) | The word "names" is set in the italic accent face | Typography only; no words change |
| Retired scroll marquee (v2, decorative) | "90 vegetarian capsules", "Gluten-free", "NPN 80107357", "Memory health", "K-Vie™ boswellic acids", "Made by Kondor Pharma in Canada" | Removed from the homepage at the client's request. Historical CMS values remain available but are not rendered. |
| Formulation chapter titles (v6, visible `h3` headings) | "Micronized", "Microcrystalline", "K-Vie™ · standardised to 40% boswellic acids", "Inside K-Vie™ · AKBA", "Vegetarian and gluten-free" | Fragments of the approved §3 copy and the label ("90 vegetarian capsules … Gluten-free"). Chapter texts under them are whole approved sentences, unchanged. Editable in CMS → Pages → home → formulation → Story chapters. Chapters 2 and 4 depend on the pending K-Vie™ scientific-officer approval (item 8) |
| Footer (decorative) | Solid two-line "LIVE WELL, STAY WELL" beside the official Memowell logo | The catalogue slogan, unchanged and repeated from the footer line |
| Homepage §2 and §5 | "Source: DOI …" lines | Same format as the science page; satisfies "every number keeps its source" |
| Homepage §5 | The phrase "3.11 points higher on MMSE" is typographically highlighted inside its own sentence | No words changed; context (85 people, six months, placebo, source) remains alongside the result in the same study block |
| Pending states | "This form will open soon." (brief example) · "This file will be available soon." · "Coming soon" · "Articles will appear here after scientific review." | Honest states for missing destinations |
| Interface | "Skip to main content", "Menu", "Close", "Main", "Language", "Breadcrumb", "Home", "On this page", "Source:", "Sources:", "Sources", "required", "Send", "Published", "Last reviewed", "Author", "Category", "All articles", "Previous", "Next", "Page {n} of {total}", "Related", "Page not found", "This page does not exist. Use the menu, or go to the home page." | Needed for navigation and accessibility |
| Image alt text | Bottle, capsule and bottle-in-hand descriptions | Descriptive only, no claims |
| Language names | "English", "Français", "العربية" | Shown in the switcher |

### Visual and other decisions to confirm

**Illustrative photography (needs Kondor sign-off before go-live).** At the agency's request every photo on the site is generated; the supplied bottle-in-hand and capsule-in-hand photos are no longer used. Eight AI-generated, text-free photos were made with the Kondor Brain brand-creative skill (Higgsfield, GPT Image 2.5) in the Memowell blue/indigo/cyan palette, one per audience:

| Photo | Audience | Where |
|---|---|---|
| `hcp-evidence` | Doctors & specialists | `/science`, wide band — the doctor character (element `dr`) and a younger colleague review a printed paper in a Dubai clinic office (remade 2026-10-27) |
| `patient-routine` | Patients `[LOCAL REGULATORY REVIEW REQUIRED]` | `/who-its-for`, page head — follow-up appointment, he explains his own planner; his doctor is the doctor character (element `dr`) (remade 2026-10-27); page-head photo not shown since 2026-12-01 (all inner-page heroes are text-only, client) |
| `caregiver-walk` | Caregivers | `/memory-health`, page head — mother and daughter on a seaside promenade, the mother leads; since 2026-12-01 also `/who-its-for`, "People past mid-life" card; page-head photo not shown since 2026-12-01 (all inner-page heroes are text-only, client) |
| `researcher-lab` | Doctors & Specialists | `/memowell`, "Before you start" since 2026-11-29 (the consultation before the first capsule); unused 2026-11-22 to 2026-11-29 (its outpainted portrait is `doctor-office`); before that Home, "why" section — remade 2026-11-21 at the client's request (Seedream 5.0 Pro, 2k, 4:3, Kondor brand rules): the doctor character (element `dr`) and a colleague in his sixties going through a printed page as equals in a daylight consulting room; on the shelf behind, the generated bottle painted out and the official bottle cutout composited at ~10% of frame height, softened to the background's focus (`BOTTLE_BLUR=4.5`) |
| `pro-reading` | Doctors & Specialists | Home, professional band — the doctor character (element `dr`) reading a printed results table in her consulting room, under the frosted panel (2026-10-27) |
| `caregiver-planner` | Caregivers | Home, "Who it's for" gallery ("Brain fog and delirium"); no longer the "why" photo since 2026-10-27 — father writes on a wall calendar, his son beside him; since 2026-12-01 also `/who-its-for`, "People with Alzheimer's disease" card |
| `wellness-lunch` | Wellness | Not shown since 2026-11-30 (client: the bottle was at the wrong scale and the image was weak); was `/memowell`, "How to take it" — terrace lunch, official bottle composited at ~6% of the frame; since 2026-12-01 also `/who-its-for`, "People who value better memory" card |
| `where-pharmacy` | Wellness | Home, audience gallery (fifth frame) only since 2026-11-22; was "Start the conversation with your doctor" (section 8, the wave) — pharmacist conversation, the pharmacist is the doctor character (element `dr`); official bottle composited on the counter (remade 2026-10-27) |
| `doctor-office` | Doctors & Specialists | Home, "Start the conversation with your doctor" (section 8, the wave) — the consulting-room scene of `researcher-lab` (stethoscope removed) outpainted to 3:4 (Higgsfield outpaint, 1792×2400); official bottle cutout composited on the desk at a realistic size (`BOTTLE="1330,1960,210"`, tone 0.98/0.95, blur 0.6). Needs client approval; since 2026-12-01 also `/who-its-for`, "People with mild cognitive impairment" card |
| `family-pause` | Wellness | `/who-its-for`, "People with a family history of Alzheimer's disease" card since 2026-12-01 (was replaced on the home "why" section by `lab-inflammation` at the client's request; reused here for the family subject — client to confirm) — a mother pauses mid-sentence over tea, her adult daughter waits |
| `lab-inflammation` | Doctors & Specialists | Home, "why" section (inflammation and memory) since 2026-11-22 — the doctor character (element `dr`) as a research scientist pipetting blood samples at a lab bench, a colleague noting the result; microscope, tube rack, no screens, no brain imagery. Seedream 5.0 Pro, 2k, 4:3; official bottle cutout composited on the bench (`BOTTLE="1560,1700,220"`, tone 0.98/0.95, blur 0.8). Needs client approval |
| `raw-materials` | Doctors & Specialists | Rejected by the client (2026-11-28: unrelated to gluten-free) and not used; the section showed the official bottle alone until `bottle-packshot` replaced it later the same day. Was made for `/memowell` "Why are Kondor Pharma's products gluten-free?" — the doctor character (element `dr`) as a quality specialist holding a sample jar of resin up to the window, a jar of powder on the bench; no grain in frame. Seedream 5.0 Pro, 2k, 3:4. Needs client approval |
| `partners-counter` | Pharmacy / distribution | `/about#partners` — two pharmacists check a delivery, one is the doctor character (element `dr`); official bottle composited on the counter (remade 2026-10-27) |
| `capsule-resin` | All | Kept in the CMS, not shown since 2026-11-29 (the composition section became the bottle-and-capsules stage); was `/memowell`, "What is in it" — one cream capsule beside frankincense resin tears |
| `bottle-packshot` | All | `/memowell`, "How to take it" since 2026-11-30 (interim, until a new photograph is approved; focus 50% 44%, the glass "Every day" card over its foot) — packshot: two bottles on a sunlit sill, the official front cutout over the generated front bottle, capsules at true proportion. Was the gluten note's photo on 2026-11-28 |

v6 (2026-10-13): all eight regenerated through the **Kondor Brain plugin** (approval packet `docs/kondor-brain/approval-packet-v1.md`, site review findings): broader casting for the UAE/GCC market, no white trousers, fewer table scenes, restrained blue, bottle composited at ≤6% of frame height with the official `memowell-front.png` (scene generated without it). GPT Image 2.5 (high, 2k) on Higgsfield. The plugin's capsule reference photo could not be passed to the generator (upload blocked in this environment), so the capsule is matched by description only.

- **Conflict with brief Part 6:** the brief says no AI-generated people presented as patients or doctors. The agency asked for all four audiences, so the client must approve these, or remove them in the CMS (Pages → section → Photo).
- The client removed the visible "Illustrative image" labels. Provenance stays in the source comments and this handoff record; decorative photographs keep empty alt text next to the approved copy. This presentation change is not a certification of advertising compliance in every jurisdiction.

- **No charts.** Only between-group differences were supplied; a chart would also need scientific-officer approval (brief Part 4).
- **No people photography** is used. The concept needs none.
- **FDA.** No FDA mark or mention exists anywhere; this is enforced by `npm run check:content`.

## Verification done in this build (v2)

**Copy and links.** `npm run check:content` passes on both builds:

- every copy-deck sentence and label (232) is found verbatim;
- no banned words or "FDA" appear;
- the disclaimers and professional bands are where required;
- all internal links resolve.

**Accessibility.** The axe-core scan (WCAG 2.0, 2.1 and 2.2 A/AA plus best practice) of 10 production pages at 1440px and 390px found no violations.

**Keyboard.**

- The skip link moves focus to `main`.
- The submenus open with Enter and close with Escape, returning focus.
- The mobile menu is a modal: focus moves to Close and returns to Menu.

**Layout.** There is no horizontal scroll at 390px or 320px.

**Scenes inspected:**

- every hero chapter (intro + five) at 1440×900, the intro at 1366×768 and 1920×1080, and all chapters at 390×844; the card track, the evidence highlight and the plates;
- keyboard focus into an off-screen hero chapter (desktop and phone);
- motion-enabled mobile at 390×844;
- reduced motion as a full static page;
- the RTL Arabic preview, with IBM Plex Sans Arabic rendering.

**Not verified.**

- Real-device frame rate and touch-scroll feel (Lenis is set with `syncTouch: false`).
- Screen-reader output.
- Decap login against the production backend.
- Form delivery end to end (Send opens the email app; actual sending depends on the visitor's mail client).
