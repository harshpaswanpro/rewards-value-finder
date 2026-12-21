# Rewards Value Finder

`JavaScript · HTML · CSS · product spec`

A bank customer has 7,200 reward points and a long catalogue. **This working prototype shows, in rupees, what those points are worth and which reward gives the most.**

![Demo](assets/demo.gif)

*Five members with different balances.*

> The catalogue is invented. It is not based on any real bank's prices.

## What it does

- Turns every reward into **rupees after fees** and paise a point.
- Suggests the highest-value reward the member can afford now.
- Says when **waiting** a little would unlock something better, but never past the date points expire.
- Marks rewards that are out of reach and shows the points still needed.
- Asks for confirmation, shows what will be left, and offers undo.
- Lets the member hide types of reward they would never use.

![The prototype](assets/1_app.png)

## Does the choice matter?

![Value by balance](assets/2_results.png)

- With 7,200 points, the best choice is worth **₹2,400** and statement credit is worth **₹1,400**.
- Across balances from 500 to 15,000 points, always taking statement credit gives **52% less value** than the best choice.
- No single reward always wins. 4 of the 5 are best at some balance, so fixed advice would be wrong for many members.

These numbers follow from the invented catalogue. A real one would give different results.

## Try it

Open `index.html` in a browser. There is nothing to install, and nothing you type leaves the page.

- `compare.html` rebuilds the chart above.
- `tests.html` runs the 15 checks.

To put it online, turn on GitHub Pages for this repository.

## How it was planned

[PRD.md](PRD.md) has the problem, user journey, user stories, acceptance criteria, edge cases, success measures and open questions.

## Checks

- Points are used in whole steps, and fees are taken off
- The top choice is never beaten, for any balance up to 50,000
- Waiting is never suggested past expiry
- Expiring points are spent first
- Bad input is refused with a clear message

## Limits and assumptions

- No real member has used it. The first step would be interviews.
- Most rupees is not always best: some members would rather have something they enjoy.
- Rewards that are better for members can cost the bank more, so the programme owner must agree first.
- It suggests one reward at a time and does not combine them.

## Files

| File | What it holds |
|---|---|
| `index.html`, `app.js`, `style.css` | The prototype |
| `logic.js` | Catalogue and value rules, shared by the app, tests and chart |
| `PRD.md` | The product spec |
| `compare.html` | Value of each reward by balance |
| `tests.html` | Automated checks |
| `assets/`, `results/` | Images and the numbers above |
