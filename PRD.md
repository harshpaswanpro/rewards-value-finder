# PRD: Rewards Value Finder

**Status:** working prototype. **Evidence so far:** none from real members. The problem below is an assumption to test first.

## Problem

A bank customer opens the rewards page and sees hundreds of items priced in points. The same 7,200 points can be worth very different amounts depending on the choice, but the page does not say so. We believe members then pick the first familiar option, or leave and let points expire.

## Who it is for

A cardholder who redeems once or twice a year, has a few thousand points, and does not track what a point is worth.

## User journey

| Step | Today (assumed) | With the prototype |
|---|---|---|
| Opens rewards | Sees a long catalogue | Sees one suggestion in rupees |
| Compares | Works out value alone | Every option shows rupees and paise per point |
| Finds a reward out of reach | Learns at checkout | Sees "Not yet" and the points still needed |
| Has points about to expire | May not notice | Sees how many, when, and whether this choice uses them |
| Confirms | Points gone | Sees points left and any fee first |

## User stories and acceptance criteria

**1. As a member, I want to know which reward gives the most for my points.**
- The top choice has the highest rupee value after fees that my balance can buy now.
- If two are equal, the one that uses fewer points comes first.
- Other choices show how much less they are worth.

**2. As a member, I only want to see rewards I would use.**
- I can switch off cash, vouchers, products or travel, and the suggestion updates at once.

**3. As a member, I want to know if waiting is better.**
- Waiting is suggested only for a reward I cannot afford yet, that gives at least 10% more per point, within six months.
- It is never suggested if my points would expire first.

**4. As a member, I do not want to redeem by mistake.**
- A confirmation shows points used, points left and the fee.
- In the prototype I can undo. A real product would need a partner cancellation rule.

## Edge cases

| Case | What happens |
|---|---|
| Balance too small for anything | Shows the nearest reward and the points still needed |
| The fee is more than the value | The reward is not offered |
| More points expiring than the balance | Refused with a message |
| Every reward type switched off | Asks for at least one |
| Decimals, negatives or empty boxes | Refused with a message |

## How success would be measured

| Measure | Why |
|---|---|
| **Main:** members with enough points who redeem in 30 days | Shows whether the page helps people act |
| Rupee value received per point | Shows whether they choose better |
| **Guardrail:** cancelled redemptions and support contacts | Shows mistakes or regret |
| **Guardrail:** reward cost to the bank per member | Better choices for members can cost the bank more |

## Out of scope for version 1

Logging in, live partner prices and stock, combining two rewards, and personal recommendations.

## Open questions

1. Do members want the most rupees, or something they enjoy? Interview eight who redeemed recently and eight who never have.
2. Would the bank accept a page that steers members to rewards that cost it more? Ask the programme owner before any build.
3. Is "paise a point" clear? Show five people the screen and ask what it means.
