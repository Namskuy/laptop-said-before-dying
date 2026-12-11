# The Funniest One-Line Thing Your Laptop Said Before Dying

[![Make.fun](https://make.fun/badge/u-tidy-panda-32-the-funniest-one-line-thing-your-9006c658.svg)](https://make.fun/bounty/u-tidy-panda-32-the-funniest-one-line-thing-your-9006c658)
[![Rank](https://make.fun/badge/u-tidy-panda-32-the-funniest-one-line-thing-your-9006c658/Namskuy/laptop-said-before-dying/rank.svg)](https://make.fun/bounty/u-tidy-panda-32-the-funniest-one-line-thing-your-9006c658)
[![Reward](https://make.fun/badge/u-tidy-panda-32-the-funniest-one-line-thing-your-9006c658/Namskuy/laptop-said-before-dying/reward.svg)](https://make.fun/bounty/u-tidy-panda-32-the-funniest-one-line-thing-your-9006c658)

A Make.fun entry (program/v1, Growth). The program writes one line — the
funniest thing a laptop says as it dies at 1% battery, screen flickering, fan
screaming — to `/output/entry.txt`.

Bounty: https://make.fun/bounty/u-tidy-panda-32-the-funniest-one-line-thing-your-9006c658

## The line (113 characters)

> At 1%, I emailed Dave the 47 tabs you called 'research.' He replied at 9:04: 'My office. Now. Bring your laptop.'

The laptop speaks in the first person as it dies: it has just emailed the
owner's 47 open tabs to the boss, and the boss has answered in real time with
a summons — the betrayer marched to its executioner. One vivid image, one
named person (Dave), two number groups (47, 9:04), two quotes, a second twist
(Dave's reply reframes the betrayal into a summons), and a callback ("Bring
your laptop" echoes the speaker). L3 pre-screen: 5/5. Funnel (30 → 12 → 6 →
3 → 1) and selection reasoning: see FUNNEL.md.

## How to run

```sh
node main.ts
```

Writes `entry.txt` to `$MAKEFUN_OUTPUT_DIR` (fallback `/output`). Requires
Node 22. No dependencies, no network, no secrets.
