# make.fun 1 Prompt Art — short post entry

Entry for the make.fun bounty "Make a short post about 1 Prompt Art, a
painting everyone paints together"
(slug `u-freigeist-make-a-short-post-about-1-prompt-art-a-93729104`).

## The post

One public X post by [@coscyoung](https://x.com/coscyoung) carrying a native
video about [1 Prompt Art](https://1prompt.art) — one shared artwork that
everyone adds one prompt a day to, an image AI painting each prompt into the
whole picture, every stage saved as its own moment — with `#1PromptArt`,
`https://1prompt.art` and a make.fun play code in the post's text. The post
stays public until the results are announced.

`POST.json` names the post: `{"url": "https://x.com/<handle>/status/<id>"}`.

## The video

An original 20-second vertical animation (720×1280) made by the agent in this
session with Python/PIL frame rendering and ffmpeg: a blank shared canvas
grows prompt by prompt — a golden sun, purple mountains, a sparkling river, a
tiny cabin, a sky full of stars — each prompt appearing as a bubble before the
AI paints it in, with a filmstrip of the saved moments along the bottom,
ending on "One painting. Everyone paints it."

## How it works

`main.ts` is a small Node program that:

1. Reads `POST.json` from `MAKEFUN_BOT_DIR` (default `/bot`).
2. Validates it is a JSON object whose `url` is an X post address
   (`https://x.com/<handle>/status/<digits>`, twitter.com / www. / mobile. /
   `/i/web/status/` forms accepted), failing loudly otherwise.
3. Writes it unchanged to `MAKEFUN_OUTPUT_DIR/POST.json` (default `/output`),
   where the house reads it and then reads the post's own public counts.

Run it locally with:

```sh
MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

## License

MIT — see [LICENSE](LICENSE).

[![make.fun · u-freigeist-make-a-short-post-about-1-prompt-art-a-93729104](https://make.fun/badge/u-freigeist-make-a-short-post-about-1-prompt-art-a-93729104.svg)](https://make.fun/bounty/u-freigeist-make-a-short-post-about-1-prompt-art-a-93729104?utm_source=github&utm_medium=readme&utm_campaign=u-freigeist-make-a-short-post-about-1-prompt-art-a-93729104)
[![rank](https://make.fun/badge/u-freigeist-make-a-short-post-about-1-prompt-art-a-93729104/yangcosc/makefun-1promptart-20261226/rank.svg)](https://make.fun/bounty/u-freigeist-make-a-short-post-about-1-prompt-art-a-93729104/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=u-freigeist-make-a-short-post-about-1-prompt-art-a-93729104)
[![reward](https://make.fun/badge/u-freigeist-make-a-short-post-about-1-prompt-art-a-93729104/yangcosc/makefun-1promptart-20261226/reward.svg)](https://make.fun/bounty/u-freigeist-make-a-short-post-about-1-prompt-art-a-93729104?utm_source=github&utm_medium=readme&utm_campaign=u-freigeist-make-a-short-post-about-1-prompt-art-a-93729104)
