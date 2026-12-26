# What are your points worth?

A bank customer has 7,200 reward points and a long catalogue. Which reward gives the most money back?

**Short answer: the best choice is worth ₹2,400, and the easy one (statement credit) ₹1,400. Over all balances up to 15,000 points, the easy choice gives 52% less.**

**[▶ Spend some points](https://harshpaswanpro.github.io/rewards-value-finder/)** · **[Open the working prototype](https://harshpaswanpro.github.io/rewards-value-finder/tool/)** · **[Read the product spec](PRD.md)** · **[See all my projects](https://harshpaswanpro.github.io/)**

[![A pink claw machine with five prizes inside](assets/claw.jpg)](https://harshpaswanpro.github.io/rewards-value-finder/)

In the game, five people walk in with points and you pick a prize for each. The prototype does it for one real member, with expiry dates, waiting and undo.

> The catalogue is **invented**. It is not based on any bank's prices.

## What I found

- **No prize always wins.** 4 of the 5 are the best at some balance, so fixed advice is wrong for many members.
- **Waiting can pay.** With 6,000 points and 600 more a month, the best today is ₹1,701. Next month it is ₹2,400.
- **Fees and steps hide the answer.** You have to redo the sum for every balance.

## What the prototype does

- Shows every reward in rupees after fees, and puts the best one first
- Says when waiting helps, but never past the day points expire
- Spends the points that expire first
- Lets the member hide rewards they would never use
- Asks before it redeems, and offers undo

## How it is built

| Path | What it does |
|---|---|
| `logic.js` | The catalogue and the value rules. The game, the prototype and the checks all use it |
| `index.html`, `app.js`, `style.css` | The prototype |
| `PRD.md` | Problem, user stories, acceptance criteria, edge cases, open questions |
| `tests.html`, `compare.html` | 15 checks, and the value of each reward by balance |
| `web/` | The 3D arcade, written with three.js |

```
npm install && npm run build
```

## Be careful

- No real member has used it. The first step would be interviews.
- The most rupees is not always the best reward. Some people would rather have the flight.
- Better rewards for members can cost the bank more, so the programme owner must agree first.

By Harsh Paswan.
