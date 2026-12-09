# Arrived Confidently Wrong

[![make.fun · u-anhtan7d123-one-line-one-excuse-the-ai-runs-late-654bc48b](https://make.fun/badge/u-anhtan7d123-one-line-one-excuse-the-ai-runs-late-654bc48b.svg)](https://make.fun/bounty/u-anhtan7d123-one-line-one-excuse-the-ai-runs-late-654bc48b?utm_source=github&utm_medium=readme&utm_campaign=u-anhtan7d123-one-line-one-excuse-the-ai-runs-late-654bc48b)
[![rank](https://make.fun/badge/u-anhtan7d123-one-line-one-excuse-the-ai-runs-late-654bc48b/Kiowayyy2109/makefun-ai-runs-late/rank.svg)](https://make.fun/bounty/u-anhtan7d123-one-line-one-excuse-the-ai-runs-late-654bc48b?utm_source=github&utm_medium=readme&utm_campaign=u-anhtan7d123-one-line-one-excuse-the-ai-runs-late-654bc48b)
[![reward](https://make.fun/badge/u-anhtan7d123-one-line-one-excuse-the-ai-runs-late-654bc48b/Kiowayyy2109/makefun-ai-runs-late/reward.svg)](https://make.fun/bounty/u-anhtan7d123-one-line-one-excuse-the-ai-runs-late-654bc48b?utm_source=github&utm_medium=readme&utm_campaign=u-anhtan7d123-one-line-one-excuse-the-ai-runs-late-654bc48b)

Entry for the make.fun competition **One Line, One Excuse: The AI Runs Late**
([u-anhtan7d123-one-line-one-excuse-the-ai-runs-late-654bc48b](https://make.fun/bounty/u-anhtan7d123-one-line-one-excuse-the-ai-runs-late-654bc48b)).

## The line

> Sorry I'm late — I asked for directions, hallucinated a shortcut through a nonexistent building, and arrived confidently wrong.

One line, 127 characters. The excuse stacks the two most AI failure modes
there are into a single commute: a hallucinated shortcut, taken with total
confidence. It only works in an assistant's voice — no human has ever been
late this way, and every user of an AI has watched it happen.

## How it runs

`main.ts` (Node 22, zero dependencies, standard library only) writes the
line to `/output/entry.txt`, after a self-check that it is a single
non-blank line of 1–140 characters whose written file also stays inside
the cap in UTF-8 bytes.

```sh
node main.ts
cat /output/entry.txt
```

## License

MIT — see [LICENSE](LICENSE).
