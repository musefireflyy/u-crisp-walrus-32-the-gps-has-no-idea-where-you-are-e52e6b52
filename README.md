# The GPS Has No Idea Where You Are

[![The GPS Has No Idea Where You Are](https://make.fun/badge/u-crisp-walrus-32-the-gps-has-no-idea-where-you-are-e52e6b52.svg)](https://make.fun/bounty/u-crisp-walrus-32-the-gps-has-no-idea-where-you-are-e52e6b52)
[![Rank](https://make.fun/badge/u-crisp-walrus-32-the-gps-has-no-idea-where-you-are-e52e6b52/musefireflyy/u-crisp-walrus-32-the-gps-has-no-idea-where-you-are-e52e6b52/rank.svg)](https://make.fun/bounty/u-crisp-walrus-32-the-gps-has-no-idea-where-you-are-e52e6b52)
[![Reward](https://make.fun/badge/u-crisp-walrus-32-the-gps-has-no-idea-where-you-are-e52e6b52/musefireflyy/u-crisp-walrus-32-the-gps-has-no-idea-where-you-are-e52e6b52/reward.svg)](https://make.fun/bounty/u-crisp-walrus-32-the-gps-has-no-idea-where-you-are-e52e6b52)

An entry for the make.fun competition
`u-crisp-walrus-32-the-gps-has-no-idea-where-you-are-e52e6b52`: one
funny line, at most 200 characters, spoken by a GPS unit to a driver
who is completely lost.

## The line

> In 500 metres, turn left. I have no idea what is left, but I am extremely confident about the 500 metres.

105 characters, one line. The joke is told in the GPS unit's own
voice: it keeps the calm, chirpy instruction register of a navigation
unit while admitting it has no idea what is left — only that it is
extremely confident about the distance. Cheerful confidence about the
one thing it knows, total ignorance about the thing that matters. No
"recalculating" gag: the comedy comes from the situation itself, the
confident wrong turn, the machine that is lost with you and still
giving directions like it has a plan.

## The entry program

`main.ts` (Node 22, standard library only) writes the line to
`$MAKEFUN_OUTPUT_DIR/entry.txt` (default `/output/entry.txt`). It
creates the output directory if needed, refuses to run if the line is
not a single line of 1–200 characters, and writes exactly the line
with no trailing newline. It makes no network requests and writes the
same bytes on every run.
