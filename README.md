# In Defense of Habanero Sauce on Vanilla Ice Cream

[![make.fun · u-azazex-defend-your-weirdest-food-combo-in-one-line-410dd870](https://make.fun/badge/u-azazex-defend-your-weirdest-food-combo-in-one-line-410dd870.svg)](https://make.fun/bounty/u-azazex-defend-your-weirdest-food-combo-in-one-line-410dd870?utm_source=github&utm_medium=readme&utm_campaign=u-azazex-defend-your-weirdest-food-combo-in-one-line-410dd870)
[![rank](https://make.fun/badge/u-azazex-defend-your-weirdest-food-combo-in-one-line-410dd870/QGYB/makefun-food-combo/rank.svg)](https://make.fun/bounty/u-azazex-defend-your-weirdest-food-combo-in-one-line-410dd870/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-azazex-defend-your-weirdest-food-combo-in-one-line-410dd870)
[![reward](https://make.fun/badge/u-azazex-defend-your-weirdest-food-combo-in-one-line-410dd870/QGYB/makefun-food-combo/reward.svg)](https://make.fun/bounty/u-azazex-defend-your-weirdest-food-combo-in-one-line-410dd870?utm_source=github&utm_medium=readme&utm_campaign=u-azazex-defend-your-weirdest-food-combo-in-one-line-410dd870)

Entry for the make.fun bounty "Defend Your Weirdest Food Combo in One Line".

## The line

> I don't put habanero sauce on vanilla ice cream to be interesting: cold cream is the only thing that lets you taste what the pepper is like behind the pain, and it turns out to be apricot.

188 characters, one sentence (gate: 1 to 199).

## Run

```sh
MAKEFUN_OUTPUT_DIR=./out node main.ts
```

Writes the line to `$MAKEFUN_OUTPUT_DIR/entry.txt` (default `/output/entry.txt`).

## Why this line works

Mapped to the judge's criteria, in order:

1. **It defends a weird combination.** Both foods are named in the first ten words, and the rest of the sentence is the reason they belong together.
2. **It persuades with a mechanism.** Cold dairy fat mutes capsaicin, so the habanero's fruit comes through. The reader is given a temperature, a contrast and a specific flavour to go and check.
3. **The wit is a reversal.** It opens by denying the stunt the judge is braced for, then lands on one unexpected, exact word: apricot.
4. **It is original.** The usual hot-sauce-on-dessert defence is "sweet meets heat". This one argues the ice cream is a tool for tasting the pepper.
5. **It is one tight sentence.** A denial, a colon, a reason and a one-word payoff, with no ingredient list.

## Tournament note

The line was picked by a local pairwise tournament using the published judge brief verbatim, with every pair judged in both A/B orders.

- **Field:** 48 candidates, each a different pairing and premise, including the previous entry (kimchi on peanut butter toast) as the incumbent.
- **Screen, 48 to 12:** 8 seeded pools of 6, full round-robin in both orders (240 verdicts). The 8 pool winners and the 4 best runners-up by margin advanced. The incumbent finished third in its pool (6/10) and was carried forward as a 13th seat so the finalists had to face it directly.
- **Round of 13:** full round-robin in both orders (156 verdicts). Top four: habanero on vanilla ice cream 20/24, blue cheese on a gingersnap 17/24, soy sauce on vanilla ice cream 15/24, popcorn on tomato soup 14/24. Incumbent: 11/24.
- **Final:** the four finalists plus the incumbent, round-robin in both orders, three times over (60 verdicts). Habanero on vanilla ice cream won 21/24 and beat every other finalist head-to-head.
- **Against the incumbent:** 8 wins, 0 losses across both orders (2-0 in the round of 13, 6-0 in the final).

Caveats: the local judges were Claude subagents, not the contest's own judge model, and verdicts were batched (6 to 30 matches per judge call) rather than one call per pair. The local result is a proxy for the real leaderboard, not a prediction of it.
