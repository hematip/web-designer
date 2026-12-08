"""Assemble each role's reading receipt from the role's own authored notes and the passages it read in full."""
import json, sys
R = sys.argv[1]
WAIVER = "۱ ادامه بدون دادهٔ بازار"

def reads(role):
    data = json.load(open(f"{R}/read-{role}.json"))
    return {s["section"]: [p["id"] for p in s["passages"]] for s in data["sections"]}

notes = {
 "creative-brief-lead": {
  "persona": ("The readers are the midlife adult who notices a change in themselves or a parent and the older parent who wants to keep running their own life; they distrust supplement marketing, want realistic hope and one credible next step, so the brief casts them as capable people and frames every cover as a plain, non-diagnostic signpost.",
              ["audience-personas/DP06", "audience-personas/passage-1"]),
  "selected": {
   "audience-personas": "Sets who the covers address and at what age range, which decides the ages and roles written into the brief.",
   "audience-trust": "The trust triggers and objections explain why a cover must never look like a promise and why honesty outranks polish in the acceptance criteria.",
   "world-boundaries": "The stop rules on cure, recovery, fear and miracle language become the claim checks for every picture in the brief's constraints.",
   "world-touchpoints": "Places the article list in the discovery and understanding steps, which frames the objective as findability and a calm next step.",
   "core-05": "Quiet confidence without fear or miracle sets the mood bar the acceptance criteria test against.",
   "lang-30": "Reminds the brief that consumers and caregivers read at a different depth from professionals, so covers stay plain and non-clinical.",
  },
  "decisions": {
   "decision-01": ("applied", ["audience-personas/DP06", "audience-trust/passage-1"],
                   "The brief separates who the reader is (midlife adult, older parent, adult child) from what they need from a cover (recognition without diagnosis), so people appear only in capable everyday roles.",
                   "/strategy/audience_decision"),
   "decision-02": ("applied", ["audience-personas/passage-1", "world-touchpoints/passage-1"],
                   "The objective is framed as making the right article findable at the discovery step and keeping the next step calm, not as persuading anyone about the product.",
                   "/strategy/objective"),
   "decision-03": ("applied", ["world-boundaries/passage-1", "core-05/passage-1", "audience-trust/LS"],
                   "The brand's stop rules and its calm, non-dramatic mood are carried into the brief as fixed image rules: no product, no cure or recovery cue, no fear, no glossy finish.",
                   "/direction_proposal/fixed_elements"),
   "decision-04": ("applied", ["audience-trust/DP08", "world-touchpoints/DP59"],
                   "Success is defined as a reader matching each cover to its title and trusting the list, with market evidence explicitly absent and the market check held.",
                   "/strategy/success_criteria"),
  },
 },
 "creative-project-strategist": {
  "persona": ("For the strategist the persona matters as a decision-maker: a research-led midlife reader or a parent guarding independence, triggered by a family story or a lapse, who wants the article to help them decide whether to see a doctor; the strategy therefore aims the covers at recognition and calm rather than at the product.",
              ["audience-personas/DP06", "audience-personas/passage-1"]),
  "selected": {
   "audience-personas": "Defines the decision-makers the shared strategy serves and the trigger that brings them to an article.",
   "audience-trust": "Shows what earns and loses trust with these readers, which sets the tension between warmth and implied promise.",
   "world-culture": "Reading before reacting and guiding without dominating become the strategic lens: covers point to the subject, they do not push.",
   "world-experience": "The recognise-explain-guide sequence defines the cover's share of the job: recognition, leaving explanation to the article.",
   "world-touchpoints": "Locates the list page in discovery and understanding and sets a calm next step as the response sought.",
   "world-boundaries": "Turns the claim boundaries into the split between people covers and object covers so no person becomes a condition.",
   "core-05": "The movement from uncertainty to understanding and confidence names the response the strategy wants.",
  },
  "decisions": {
   "decision-01": ("applied", ["audience-personas/passage-1", "world-experience/passage-1"],
                   "The shared aim is narrowed to recognition: each cover lets a worried reader find the article about their situation, and the article carries the explanation.",
                   "/strategy/objective"),
   "decision-02": ("applied", ["world-culture/passage-1", "audience-trust/passage-1"],
                   "The brand lens is guidance without pressure, which sets the tension: warm human pictures that never read as a promise from a supplement brand.",
                   "/strategy/tension"),
   "decision-05": ("applied", ["world-touchpoints/passage-1", "core-05/passage-1"],
                   "The documented response for this touchpoint is calm understanding leading to a doctor conversation, written as the desired reader response.",
                   "/strategy/desired_response"),
   "decision-06": ("applied", ["world-boundaries/passage-1", "audience-trust/DP06"],
                   "The strategic criterion splits the series by what each article does, people for lived situations and real objects for explanations, so no generated person stands for a condition.",
                   "/direction_proposal/routes/2/creative_decision"),
  },
 },
 "creative-director": {
  "persona": ("The director reads the persona for casting and setting: educated midlife adults and independent older parents in their own homes and neighbourhoods, proud of staying active and wary of hype, so the people shown are capable, warm and real, and the rooms are lived in rather than staged.",
              ["audience-personas/DP06", "audience-personas/passage-1"]),
  "selected": {
   "audience-personas": "Gives the ages, roles and settings the casting lines and scenes are written from.",
   "audience-trust": "Explains why realistic hope and honest presentation must show in the pictures, which rules out glossy or miraculous imagery.",
   "world-culture": "Guiding rather than dominating becomes the creative test: each cover points to its subject quietly.",
   "world-touchpoints": "Places the cover at discovery, so the route must make each article identifiable at a glance.",
   "world-boundaries": "The fear, miracle and treatment stop rules screen every subject in the three routes.",
   "core-04": "The visual essence warns against fire, shields, neon biotech and disease darkness, which removes those clichés from the science covers.",
   "core-05": "Quiet confidence without spectacle sets the mood shared by all eight covers.",
   "lang-10": "Light must have a believable source and keep whites recoverable, which becomes the daylight rule of the shared world.",
   "lang-16": "People shown doing and choosing, never as passive cases, decides how the four people covers are cast and staged.",
   "lang-17": "Physical truth and anti-AI realism decide the finish: real skin, real wear, no glossy or airbrushed look.",
  },
  "decisions": {
   "decision-01": ("applied", ["world-culture/passage-1", "lang-10/passage-1"],
                   "Culture becomes a creative criterion: every cover points quietly to its subject under believable daylight, which is written into the fixed elements as the shared world.",
                   "/direction_proposal/fixed_elements"),
   "decision-03": ("applied", ["world-touchpoints/passage-1", "audience-personas/passage-1"],
                   "The existing family-notebook photograph is inherited as the documented reference for this touchpoint, and the selection explains how the chosen route sits beside it.",
                   "/direction_proposal/selection_reason"),
   "decision-04": ("applied", ["audience-trust/passage-1", "core-05/passage-1"],
                   "The audience response is designed as calm recognition: the four lived articles show capable people and the four explanation articles show plain real objects, none promising an outcome.",
                   "/direction_proposal/routes/2/creative_decision"),
   "decision-05": ("applied", ["lang-16/passage-1", "core-04/passage-1", "world-boundaries/passage-1"],
                   "Signals from human presence, visual essence and boundaries are combined to screen all three routes: no passive patients, no disease clichés, no cure or miracle cue.",
                   "/direction_proposal/routes"),
   "direction-identity-and-touchpoint-fit": ("applied", ["lang-17/passage-1", "lang-16/VS"],
                   "The chosen direction is handed to the website designer with realism and asset limits stated: no product or logo, no stripes or glow, faces with real texture, crops checked at card and hero.",
                   "/direction_proposal/destination_notes/website"),
  },
 },
}

receipts = {}
for role, note in notes.items():
    read = reads(role)
    receipt = {"persona": {"why": note["persona"][0], "read": note["persona"][1]},
               "selected": {sec: {"why": why, "read": read[sec]} for sec, why in note["selected"].items()},
               "decisions": {}, "market_waiver": WAIVER}
    for key, (status, ev, effect, out) in note["decisions"].items():
        receipt["decisions"][key] = {"status": status, "evidence": ev, "effect": effect, "output": out}
    receipts[role] = receipt
json.dump(receipts, open(f"{R}/receipts.json", "w"), ensure_ascii=False, indent=2)
print("receipts written for", sorted(receipts))
