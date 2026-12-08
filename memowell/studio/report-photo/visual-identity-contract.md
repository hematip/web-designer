# Visual identity contract: kondor-studio

Every visual output of this brand is checked against every criterion below before delivery. precise_check items are measurable and override looser wording. A criterion that cannot be judged for this output is marked na with the reason. Any fail blocks delivery.

> WARNING: K4.2 is gap: decisions that depend on it must stay on hold
> WARNING: K4.5 is gap: decisions that depend on it must stay on hold
> WARNING: K4.6 is gap: decisions that depend on it must stay on hold
> WARNING: K4.7 is gap: decisions that depend on it must stay on hold
> WARNING: K4.8 is gap: decisions that depend on it must stay on hold
> WARNING: K4.10 is gap: decisions that depend on it must stay on hold
> WARNING: K4.11 is gap: decisions that depend on it must stay on hold
> WARNING: OWNER-20261020-ELEMENTS exists in skills/kondor-knowledge/references/owner-decisions.md:32 but not in knowledge-record.json: the contract includes it
> WARNING: OWNER-20261028-TARGETS exists in skills/kondor-knowledge/references/owner-decisions.md:38 but not in knowledge-record.json: the contract includes it
> WARNING: OWNER-20261109-PANEL-SHAPE exists in skills/kondor-knowledge/references/owner-decisions.md:90 but not in knowledge-record.json: the contract includes it
> WARNING: OWNER-20261109-PRODUCT-INTEGRATION exists in skills/kondor-knowledge/references/owner-decisions.md:95 but not in knowledge-record.json: the contract includes it
> WARNING: OPEN QUESTION for the brand owner: The panel shape templates (assets/panels/shape-templates/*.svg) carry a white stroke (opacity 0.6, width 2), while OWNER-20261019-GLASS asks for a soft light rim and no canonical reference shows a hard outline. Confirm whether the template stroke is part of the design or only a template guide.
> WARNING: OPEN QUESTION for the brand owner: OWNER-20261020-ELEMENTS, OWNER-20261028-TARGETS, OWNER-20261109-PANEL-SHAPE and OWNER-20261109-PRODUCT-INTEGRATION are in owner-decisions.md but not in knowledge-record.json. Add them to the record in the next knowledge version.

## Criteria

### CHK-LINE-GRAPHICS (precise_check) | measure: confirm none or cite the request
Source: references/visual-identity-checks.json#LINE-GRAPHICS

No coloured line graphics (stripes, plus, triangle, sparkle marks) unless the user explicitly asked.

### CHK-PRODUCT-FIDELITY (precise_check) | measure: compare with the product master file side by side; note any garbled label text
Source: references/visual-identity-checks.json#PRODUCT-FIDELITY

The product matches the official master/element exactly: shape, label, colours, legible label text, natural scale and the scene's light and contact shadow.

### CHK-LIGHT (precise_check) | measure: name the light sources
Source: references/visual-identity-checks.json#LIGHT

Motivated clarity: physically caused light, recoverable whites, accurate skin and product colour; no unexplained glow, neon rims, heavy grade or miracle halos.

### CHK-COLOR-SOVEREIGNTY (precise_check) | measure: name the accents carrying the product colour
Source: references/visual-identity-checks.json#COLOR-SOVEREIGNTY

One product colour family only (Memowell indigo/blue/cyan, Genuwell green/lime, Strowell violet/magenta/pink) as restrained accents on a mostly white/neutral, naturally lit base; no rainbow, neon, black-gold or blended families.

### CHK-CASTING (precise_check) | measure: list each person per frame and confirm no repeat
Source: references/visual-identity-checks.json#CASTING

Every generated person has a distinct photorealistic face; no repeated face within a request, series or project. The doctor is always @dr in medical attire.

### CHK-IMAGE-MODEL (precise_check) | measure: model id and job id per image
Source: references/visual-identity-checks.json#IMAGE-MODEL

Seedream 5.0 Pro (2k); GPT Image 2.6 Sunburst only with recorded unavailability of Seedream; never Nano Banana or Auto. Architecture commissions use the model in studio_requirements.

### CHK-LOGOS (precise_check) | measure: logo files used
Source: references/visual-identity-checks.json#LOGOS

Exactly one brand logo (Kondor Pharma by default; Kondor Medical only on explicit request, replacing it). The selected product's logo appears with the product. Official files unchanged: no recolour, redraw, stretch or effects.

### CHK-NO-UNDERLINE (precise_check) | measure: confirm none
Source: references/visual-identity-checks.json#NO-UNDERLINE

No underline or stroke under any word, including the retired strokes visible in the canonical references.

### CHK-FONT-LANGUAGE (precise_check) | measure: font files used
Source: references/visual-identity-checks.json#FONT-LANGUAGE

English by default; Persian only on the user's request. English in Prompt, Persian in Dubai, from the bundled font files.

### CHK-TYPE-SCALE (precise_check) | measure: px used per level and logo width px at the output's short side
Source: references/visual-identity-checks.json#TYPE-SCALE

Fixed sizes as share of the short side: eyebrow 1.9%, headline 6.6% Bold, subheadline 3.0%, body 2.35%, note 2.0%, CTA 2.1%; brand logo width 21.1%. Persian in Dubai matches the same visual cap height.

### CHK-COMPOSITE-FIRST (precise_check) | measure: confirm the generated photo has no text or logos except the product's own label
Source: references/visual-identity-checks.json#COMPOSITE-FIRST

Photo generated text-free; panel, exact COPY-LOCK text and the official logo files placed as real layers. Overlay fixes never trigger a new generation.

### CHK-PANEL-FIT (precise_check) | measure: copy group height / safe-area height (aim 0.7-1.0); panel area as share of frame; compare with the canonical panel references
Source: references/visual-identity-checks.json#PANEL-FIT

The panel is scaled until the copy group fits its safe area: the copy fills the safe area instead of leaving a large empty panel, and the panel does not dominate the image.

### CHK-PANEL-CONTAINMENT (precise_check) | measure: safe-area box in px; padding px; number of frame edges the panel crosses (0 or 1)
Source: references/visual-identity-checks.json#PANEL-CONTAINMENT

Every text line, the product logo and the brand logo sit fully inside the template safe area with padding >= max(8% of panel width, 3.5% of image short side). The safe area stays inside the frame; the panel may run off at most one frame edge.

### CHK-PANEL-SHAPE (precise_check) | measure: template file used, scale factor (uniform), rotation, mirror
Source: references/visual-identity-checks.json#PANEL-SHAPE

Panel is the exact silhouette of the product's label shape template (Memowell template when no product or several); only uniform scale, 90-degree turns and mirroring; never stretched, redrawn, or a box, card, pill, circle or bubble.

### CHK-PANEL-PLACEMENT (precise_check) | measure: name the structure under the panel; confirm no face, active hand or label is covered
Source: references/visual-identity-checks.json#PANEL-PLACEMENT

Panel sits over a structured area (window, skyline, foliage, architecture, subject edge) so the translucency is visible; never over faces, active hands or the product label.

### CHK-PANEL-FROST (precise_check) | measure: blur radius px / short side = 0.007-0.010 (e.g. 8-11 px at 1080); fine-detail retention 0.10-0.40; coarse-structure retention >= 0.50
Source: references/visual-identity-checks.json#PANEL-FROST

Real frost blur of about 0.7-1.0% of the image short side; luminance lift +8 to +30; soft light rim, not a hard outline stroke.

### CHK-PANEL-OPACITY (precise_check) | measure: panel fill alpha 0.25-0.32 (max 0.35); record the value used
Source: references/visual-identity-checks.json#PANEL-OPACITY

Text panel is translucent frosted glass, neither opaque nor transparent: neutral white at 25-32%, never above 35%.

### SEC-K4.1 (section)
Source: skills/kondor-knowledge/references/knowledge-record.json#/sections/K4.1

## Purpose
Translate official Kondor design governance + uploaded moodboards into reusable art-direction rules for social and presentation prompt generation.

The target feeling is:
- premium,
- bright,
- human-centered,
- hopeful,
- calm,
- scientifically credible,
- clean,
- physically real,
- emotionally confident without visual noise.

The official strategic emotional territory is **Quiet Biological Confidence**. The brand behaves as a **Scientific Guide**; the person/biology remains the hero.

---

### SEC-K4.3 (section)
Source: skills/kondor-knowledge/references/knowledge-record.json#/sections/K4.3

Output language is English by default; Persian only when the user asks. English text uses **Prompt** (`../assets/fonts/prompt/`): Bold or ExtraBold headline, Regular or Medium supporting line. Persian text uses **Dubai** (`../assets/fonts/dubai/`): Bold or Medium headline, Regular or Light supporting line, Persian digits. One family per language per visual, hierarchy by weight and size. No headline word is ever underlined. Brand and product wordmarks are locked assets and are never typeset.

**Fixed type and logo scale** (same on every output; share of the canvas short side, font size for Prompt): eyebrow 1.9% (Medium, all caps, tracked); headline 6.6% Bold; subheadline 3.0% Bold or SemiBold; body 2.35% Regular; note 2.0% Regular; call to action 2.1% Bold; brand logo width 21.1%, inside the panel below the copy, left-aligned with the text. At 1080 px: 20 / 71 / 33 / 25 / 21 / 23 px, logo 228 px. Approved reference: `../assets/references/type-and-logo-scale-reference.jpg`. Persian text in Dubai matches the same visual cap heights.

### SEC-K4.4 (section)
Source: skills/kondor-knowledge/references/knowledge-record.json#/sections/K4.4

Coloured line graphics (diagonal stripe blocks; small plus, triangle and sparkle marks) are used only when the user explicitly asks for them, never automatically and never carried over from a mood reference.

### SEC-K4.9 (section)
Source: skills/kondor-knowledge/references/knowledge-record.json#/sections/K4.9

## Casting variety (owner rule)
Every generated person who is not a registered character is a distinct, fully photorealistic individual. Across one request, series or project no two people share a face: vary ethnicity and regional origin, age within the audience group, face shape and features, skin tone, hair, build and wardrobe, and write a specific casting description per person instead of reusing wording. Real skin texture and natural imperfections; no beauty-filter, plastic or AI-smooth faces. The doctor character is the exception: she is always `@dr`, exactly the same person, in medical attire unless the user asks otherwise.

## Audience moodboard synthesis

### Healthy / Wellness
Use:
- natural daylight,
- optimistic expressions,
- active daily routines,
- modern clean interiors/architecture,
- premium but believable lifestyle styling,
- meaningful negative space,
- real human activity rather than product posing.

### Doctors & Specialists
Use:
- modern credible clinical settings,
- consultation and explanation,
- equal human agency,
- calm professional posture,
- clean evidence-friendly visual fields.

Avoid a "hero doctor" towering over a passive patient.

### Patient
The context should clearly read as patient/recovery/care when relevant, but never become tragedy advertising.

Use:
- hopeful recovery,
- reassuring care interaction,
- warm daylight,
- dignity,
- agency,
- visible progress or supported routine.

Avoid:
- pain spectacle,
- helpless/passive patient framing,
- miracle recovery,
- dark hospital fear,
- before/after emotional manipulation.

### Caregiver
Use:
- relationship,
- eye contact,
- gentle assistance,
- mutual warmth,
- home or care environments,
- companionship and calm trust.

The caregiver supports; they are not a savior figure.

---

### DEC-OWNER-20261019-GLASS (owner_decision)
Source: skills/kondor-knowledge/references/knowledge-record.json#/decisions/OWNER-20261019-GLASS

Supersedes OWNER-20261019-PANEL. The text panel is translucent frosted glass, neither opaque nor transparent: about 25-32% neutral white (never above 35%) over a real frost blur (~0.7-1.0% of the image short side), luminance lift +8 to +30, soft light rim. Place it over a structured area (window, skyline, foliage, architecture, subject edge) so the translucency is visible; never over faces, active hands or the product label. Pixel QA: fine-detail retention 0.10-0.40 (else PANEL_TOO_CLEAR / PANEL_TOO_MILKY), coarse-structure retention >=0.50. Applied in kondor-brand-creative v9.5, K6 and every panel-bearing skill.

### DEC-OWNER-20261019-COMPOSITE (owner_decision)
Source: skills/kondor-knowledge/references/knowledge-record.json#/decisions/OWNER-20261019-COMPOSITE

Final still artwork is composite-first: the photo is generated text-free; panel, exact COPY-LOCK text and the official logo file are placed as real layers, with no underline strokes under any word. Every text line and logo sits fully inside the panel with padding >= max(8% of panel width, 3.5% of image short side), else PANEL_CONTAINMENT_FAIL. Default one generation per unit unless the user asks for variants; overlay fixes never trigger a new generation; run a cost preflight before paid generation.

### DEC-OWNER-20261019-MEDICAL (owner_decision)
Source: skills/kondor-knowledge/references/knowledge-record.json#/decisions/OWNER-20261019-MEDICAL

Kondor Medical (Dubai distribution entity) deliverables use the user-supplied, approved Kondor Medical logo as the primary logo; Kondor Pharma appears only as the Canadian developer/manufacturer.

### DEC-OWNER-20261101-NO-UNDERLINE (owner_decision)
Source: skills/kondor-knowledge/references/knowledge-record.json#/decisions/OWNER-20261101-NO-UNDERLINE

No headline word or phrase carries underline strokes of any kind: no two-line emphasis, no single line, no hand-drawn mark, in any still, panel, end frame, layout or prompt. Emphasis comes only from word choice, weight and line break. The canonical panel references still show the retired strokes; use them for panel shape, translucency and text layout only.

### DEC-OWNER-20261101-ELEMENTS (owner_decision)
Source: skills/kondor-knowledge/references/knowledge-record.json#/decisions/OWNER-20261101-ELEMENTS

The Higgsfield element roster and the master file for each element live in `skills/kondor-knowledge/assets/exact-asset-registry.yaml`, the single source for tags, element ids, file paths and use rules. Defaults: the original product bottles (`@memowell`, `@genuwell`, `@strowell`, ids from 2026-09-20) and the Kondor Pharma logo `@kondor-logo` are used; the duplicate bottle and logo elements trained on 2026-10-31 are not used. Use only when the user explicitly asks: the Kondor Medical logo, the per-product panels (`*-shapes`; otherwise the eight canonical panel references apply), the background elements and the mood elements. Product backs, product logos and product icons are used only when the accepted brief calls for them. When Higgsfield or an element is unavailable, generation uses the registered master file as the reference image instead of the element.

### DEC-OWNER-20261102-IMAGE-MODEL (owner_decision)
Source: skills/kondor-knowledge/references/knowledge-record.json#/decisions/OWNER-20261102-IMAGE-MODEL

Every Kondor image, including keyframes and images made directly through the Higgsfield tools in chat, is generated on Seedream 5.0 Pro (`seedream_v5_pro`, resolution 2k). Only when Seedream 5.0 Pro is unavailable is GPT Image 2.6 Sunburst used instead (`gpt_image_2_6`, variant sunburst, quality high). Every image call names the model explicitly. Never use Nano Banana in any version, Auto model selection or any other image model; if neither allowed model is available, stop and report instead of generating.

### DEC-OWNER-20261102-FONT (owner_decision)
Source: skills/kondor-knowledge/references/knowledge-record.json#/decisions/OWNER-20261102-FONT

Every output is in English by default (on-media text, copy and captions); Persian is used only when the user explicitly asks for it. English text uses the Prompt typeface (`skills/kondor-knowledge/assets/fonts/prompt/`, SIL Open Font License): Bold or ExtraBold for headlines, Regular or Medium for supporting and body copy. Persian text uses the Dubai typeface (`skills/kondor-knowledge/assets/fonts/dubai/`, Dubai Font EULA): Bold or Medium for headlines, Regular or Light for supporting and body copy, with Persian digits. One family per language per visual. It replaces the provisional Manrope direction. Brand and product wordmarks stay locked assets and are never typeset.

### DEC-OWNER-20261102-LINE-GRAPHICS (owner_decision)
Source: skills/kondor-knowledge/references/knowledge-record.json#/decisions/OWNER-20261102-LINE-GRAPHICS

Coloured line graphics, such as diagonal stripe blocks and small line marks (plus, triangle, sparkle) seen in the social carousel and story moods, appear only when the user explicitly asks for them. They are never added automatically and are never carried over from a mood reference.

### DEC-OWNER-20261102-CASTING (owner_decision)
Source: skills/kondor-knowledge/references/knowledge-record.json#/decisions/OWNER-20261102-CASTING

Every generated person who is not a registered character is a distinct, fully photorealistic individual. Across the images of one request, series or project, no two people share a face: vary ethnicity and regional origin, age within the audience group, face shape and features, skin tone, hair, build and wardrobe, and write a specific casting description for each person instead of reusing wording. Real skin texture and natural imperfections; no beauty-filter, plastic or AI-smooth faces and no stock-model sameness. This applies to all four audience groups (doctors and specialists, patients, caregivers, healthy and wellness individuals).

### DEC-OWNER-20261102-DR (owner_decision)
Source: skills/kondor-knowledge/references/knowledge-record.json#/decisions/OWNER-20261102-DR

Whenever the user names the doctor character, or the scenario holds a doctor or specialist, she is bound through her registered element `@dr` and must be exactly the same person in every image. Her default wardrobe is medical attire (white coat or scrubs, stethoscope); everyday or other clothing only when the user says so. Supersedes the earlier rule that limited clinical attire to her professional role.

### DEC-OWNER-20261104-ELEMENTS (owner_decision)
Source: skills/kondor-knowledge/references/knowledge-record.json#/decisions/OWNER-20261104-ELEMENTS

The brand has exactly 14 Higgsfield elements; all earlier element data is retired. Products `@memowell`, `@genuwell`, `@strowell` are used whenever the product is in the image. Brand logos: `@kondor-pharma-logo` by default; `@kondor-medical-logo` only when the user asks, replacing Kondor Pharma; one brand logo per visual. Product logos `@memowell-logo`, `@genuwell-logo`, `@strowell-logo` are placed whenever their product is the selected product; they are separate from the brand logo, which still appears. Product icons `@memowell-icon`, `@genuwell-icon`, `@strowell-icon` are optional: used on the user's ask or when the image type calls for one, always matching the product. Product shapes `@memowell-shapes`, `@genuwell-shapes`, `@strowell-shapes` are used only when the user asks for the product's own shape; by default the brand's colourless translucent panel holds the text. Element ids and master files: `skills/kondor-knowledge/assets/exact-asset-registry.yaml`.

### DEC-OWNER-20261104-TYPE-SCALE (owner_decision)
Source: skills/kondor-knowledge/references/owner-decisions.md:85

Headline, subheadline, body, note, call-to-action and brand-logo sizes are the same on every output, matching the approved reference image (`skills/kondor-knowledge/assets/references/type-and-logo-scale-reference.jpg`). Sizes as a share of the brand strategy short side (font size for Prompt): eyebrow 1.9%, headline 6.6% Bold, subheadline 3.0% Bold or SemiBold, body 2.35% Regular, note 2.0% Regular, call to action 2.1% Bold; brand logo width 21.1%. At a 1080 px short side: 20, 71, 33, 25, 21 and 23 px; logo 228 px wide.

### DEC-OWNER-20261116-ARCHITECTURE (owner_decision)
Source: skills/kondor-knowledge/references/owner-decisions.md:100

Connect Kondor to architecture-studio as the optional architecture extension (scope exhibition), entered directly from the brand through kondor-architecture; Identity is the image target. Publication, Campaign, Social and Identity stay connected. Architecture is an extension, not a Bextudio target. News, Lobby and every other studio stay unconnected. The integration is declared, not end-to-end tested.

### DEC-OWNER-20261116-ARCH-IMAGE-MODEL (owner_decision)
Source: skills/kondor-knowledge/references/knowledge-record.json#/decisions/OWNER-20261116-ARCH-IMAGE-MODEL

Images that architecture-studio commissions for Kondor use the model the studio requires in the request (`studio_requirements`, currently GPT Image 2.6, `gpt_image_2_6`), as an exception to OWNER-20261102-IMAGE-MODEL. The exception covers only those architecture commissions; every other Kondor image stays on Seedream 5.0 Pro, else GPT Image 2.6 Sunburst, and Nano Banana and Auto stay forbidden everywhere. All other Kondor rules (assets, @dr, casting, fonts, panel shape, no underline, logo) still apply to architecture images.

### DEC-OWNER-20261116-WALKTHROUGH-UPLOAD (owner_decision)
Source: skills/kondor-knowledge/references/knowledge-record.json#/decisions/OWNER-20261116-WALKTHROUGH-UPLOAD

The architecture walkthrough video (the 3D Jutsu walkthrough of the booth experience journey) may be uploaded to the Kondor video generator for a `video_edit` job, with the review-passed stills as reference images. This is the only exception to the rule that nothing new is uploaded (K5.3); it covers no other video, image or file.

### DEC-OWNER-20261020-ELEMENTS (owner_decision)
Source: skills/kondor-knowledge/references/owner-decisions.md:32

Two Higgsfield elements registered and bound to the plugin: `@kondor-medical` (Kondor Medical logo, Prop, eeb4f52e-2025-42d8-8954-53f035d5cbd4) and `@dr` ("Dr- 01", Character, 0f83841a-9341-445f-84f8-da0ffa3eb9c5). Kondor Medical deliverables carry `@kondor-medical` as their entity logo; Kondor Pharma keeps `@kondor-logo`. `@dr` is the only trained Kondor character, used when a doctor or specialist is in the scenario, under the existing dignity and claim gates. Applied in kondor-video-director 1.2.0, kondor-brand-creative v9.6 and K5.1.

### DEC-OWNER-20261109-PANEL-SHAPE (owner_decision)
Source: skills/kondor-knowledge/references/owner-decisions.md:90

The default text panel is colourless and translucent and always takes the exact silhouette of the coloured shape on the label of the product in the image (its SVG template in skills/kondor-knowledge/assets/panels/shape-templates/); only scale, 90-degree turns and mirroring are allowed, never stretching or redrawing, and never a square, rectangle, rounded box, card, pill, circle or bubble. Every text line, the product logo and the brand logo sit fully inside the template's safe area. It holds whether the panel is generated in the image or placed in composite; in composite it is cut from the template. Which template: the product in the image (Memowell, Genuwell or Strowell); with no product, or several, the Memowell template. The safe area for each template (as fractions of its box, at 0 degrees) is in `safe-areas.json` beside the templates; it turns and mirrors with the shape, and must stay inside the brand strategy, while the panel itself may run off one brand strategy edge. The text keeps the fixed type scale; the panel is scaled until the copy group fits its safe area. Anything crossing the panel edge or the safe area fails review and is redone.

### DEC-OWNER-20261109-PRODUCT-INTEGRATION (owner_decision)
Source: skills/kondor-knowledge/references/owner-decisions.md:95

The product must sit inside the film as part of the scene, never pasted on it. When the film starts from an approved still (image-to-video), that still is the start frame and the product already in it carries its identity: the video prompt does not tag the product again and refers to it only as "the bottle already in the frame". The product element is tagged in a video prompt only when the product is not in the start frame, and never as a separate look reference beside a start frame that already holds it. No product master file, cut-out PNG or packshot is ever passed to the video model; when the element is unavailable, first make a keyframe still with the product in the scene, then animate that still. Every video prompt with a product states that it shares the scene's light direction, colour temperature, shadows (a contact shadow where it touches a surface or hand), reflections, depth of field, grain and the camera's perspective, and moves with the camera and the hand holding it; only its shape, label and colours stay unchanged. Camera moves around the product stay small: no orbit or fast parallax around a large product. A film where the product looks cut out, has an edge halo, carries light or colour that differs from the scene, lacks its contact shadow, or keeps a fixed perspective while the camera moves fails review and is remade.

## Approved visual references (compare the output with these)
- skills/kondor-knowledge/assets/brand/kondor-pharma-logo.png [BP-A-LOGO] 
- skills/kondor-knowledge/assets/brand/kondor-medical-logo.png [BP-A-LOGO] 
- skills/kondor-knowledge/assets/references/type-and-logo-scale-reference.jpg [BP-A-APPROVED] 
- skills/kondor-knowledge/assets/products/genuwell.jpg [BP-A-PRODUCTREF] 
- skills/kondor-knowledge/assets/products/memowell.png [BP-A-PRODUCTREF] 
- skills/kondor-knowledge/assets/products/strowell.jpg [BP-A-PRODUCTREF] 

## Visual rule files (read in full)
- skills/kondor-knowledge/assets/exact-asset-registry.yaml
- skills/kondor-video-director/assets/exact-asset-registry.yaml
- skills/kondor-brand-creative/references/panel-reference-catalog.json
- skills/kondor-knowledge/assets/panels/shape-templates/genuwell-panel-shape.svg
- skills/kondor-knowledge/assets/panels/shape-templates/memowell-panel-shape.svg
- skills/kondor-knowledge/assets/panels/shape-templates/safe-areas.json
- skills/kondor-knowledge/assets/panels/shape-templates/strowell-panel-shape.svg
- skills/kondor-brand-creative/references/visual-style-system.md
- skills/kondor-knowledge/references/production-rules.md
