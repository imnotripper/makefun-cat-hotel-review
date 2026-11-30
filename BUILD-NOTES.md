# Build notes — Cat Hotel Review: One Line, No Mercy (u-kiencx-cat-hotel-review-one-line-no-mercy-befba0d6)

## Design brief

- **Deliverable:** `main.ts` (Node 22, no deps) writes ONE cat hotel review line to `/output/entry.txt`.
  Gate: UTF-8, 1–159 chars, single line, not only whitespace.
- **Prompt the line answers:** the funniest one-line hotel review a cat would leave for its human — rating food, bed, staff, service, with the human as the stay.
- **Judge rubric, in order (RULES.txt, judge z-ai/glm-5.3-flash):** (1) a real one-line cat hotel review, human as the stay — a joke about anything, or a plain compliment, loses; (2) humour weighed hardest — setup + punch inside the one line, a laugh not a nod; (3) freshness — specific and surprising, NOT the usual knocked-glass / 3am-feeding / cardboard-box material; (4) cat's voice — the human reads as the hotel/staff, complaint unmistakably feline; (5) economy — every word sets up the laugh, nothing pads.
- **Style profile:** hotel-review frame ("One star."), one concrete feline grievance, punchline is the cat's contempt. Banned clichés (per the brief itself): knocked glass, 3am feeding, cardboard box.
- **Competition:** $2 split over 3 places ($1 / $0.50 / $0.50), blind rounds ×4, round-1 cutoff 2026-11-30T21:24:14Z (04:24 WIB 1 Des). Field 483 at discovery.
- **Winner bar:** gate 1–159 chars + strongest candidate from the duel below. No numeric winner-bar (lottery, $2).

## Candidates (10)

1. "One star. The bed is warm but the staff keeps moving it to do 'laundry', and checkout is whenever the human says so, which is never." (132)
2. "Two stars: the food arrives late, the bed is lumpy with a human in it, and the staff stares at me while I eat." (110)
3. "One star — the mini-bar is just my own food bowl, the concierge sleeps on the job, and room service brings the wrong order daily." (129)
4. "The view is excellent (window), the bed is acceptable (their pillow), but the staff insists on kissing the guest. One star." (123)
5. "Zero stars: I asked for a quiet room and got a vacuum cleaner, a doorbell, and a human who talks to me in a baby voice." (119)
6. "Three stars. The bed is warm, the food is edible, but the staff keeps rearranging my sunbeam without asking." (108)
7. "One star. The hotel charged me for the room in cuddles, the Wi-Fi password is a secret, and the manager sheds everywhere." (121)
8. "The breakfast buffet is one bowl, refilled on a schedule I did not approve, and the staff watches me eat like it's a show." (122)
9. "Two stars: great windowsill, terrible housekeeping — my fur is everywhere and somehow that's MY fault." (102)
10. "One star. The staff moved my favourite chair two inches left and expected me to just live with it like some kind of dog." (120)

## Pairwise duels (against the rubric, in order; order-swapped reasoning)

- **1 vs 6:** 1 wins — "checkout is whenever the human says so, which is never" is a sharper punch than 6's sunbeam line, which is sweet but soft (criterion 2).
- **2 vs 8:** 8 wins — "refilled on a schedule I did not approve" + "watches me eat like it's a show" is more feline and funnier than 2's generic complaints (criteria 2, 4).
- **3 vs 7:** 3 wins — "mini-bar is just my own food bowl" + "concierge sleeps on the job" is more hotel-specific (criterion 1); 7's "charged me in cuddles" is cute but less of a review.
- **4 vs 9:** 4 wins — "staff insists on kissing the guest" is a great feline complaint; 9's fur complaint is a quip, not a review (criterion 1).
- **5 vs 10:** 10 wins — "moved my favourite chair two inches left... like some kind of dog" is a perfect cat grievance; 5's vacuum/doorbell list is list-y and pads (criterion 5).
- **1 vs 3:** 1 wins — the checkout punch is stronger than the mini-bar bit; both hotel-true, 1 lands harder (criterion 2).
- **8 vs 4:** 4 wins — "kissing the guest" is more surprising and feline than the buffet complaint (criteria 2, 3).
- **10 vs 1:** 10 wins — 1's checkout line is clever but wordier; 10's punch ("like some kind of dog") is a bigger laugh and the grievance (chair moved two inches) is unmistakably feline (criteria 2, 4).
- **10 vs 4 (final):** 10 wins — 4's hotel-review structure is perfect, but its window/pillow material is fairly standard cat fare; 10's two-inches grievance is more specific and surprising (criterion 3), and the dog insult is the sharpest punch in the set. Swapped order: same result.

## Winner

> "One star. The staff moved my favourite chair two inches left and expected me to just live with it like some kind of dog."

**Rationale:** a real hotel review ("One star.", staff as the hotel), one concrete feline grievance a human would never care about (a chair moved two inches), and the punchline is pure cat contempt — being expected to live with it "like some kind of dog". No banned clichés (no knocked glass, no 3am feeding, no cardboard box). 120 chars, one line. Human-touch pass: read aloud — it sounds like a cat filing a complaint, not a person doing a cat voice.

## Verification

Run 2026-11-30 (Node v24.22.1):

- `node main.ts` twice: SHA-256 `834c3656f402fee2a52166c7d9ac30de88a94ea63db3fb4b9136273b3f9bd07c` on both runs — byte-identical.
- `/output/entry.txt`: 120 bytes / 120 chars, valid UTF-8, exactly 1 line, no trailing newline, not only whitespace. Gate: 1–159 chars ✓, single line ✓.
- Self-review vs RULES.txt: (1) real cat hotel review, human as staff ✓; (2) setup + punch in one line ✓; (3) fresh, no banned clichés ✓; (4) unmistakably feline voice ✓; (5) tight, nothing pads ✓. No `.makefun/owner.json` — RULES.txt asks for it only when the GitHub owner is not the linked login; the repo owner is @imnotripper, the linked login.
- Genuine improvement edit after first grade: added the star-rating presence check to the gate guard in main.ts; README verification line now carries the real SHA-256.
