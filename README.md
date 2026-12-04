# easiest-bounty-01-v2 — The Easiest Bounty in the World

![make.fun](https://make.fun/badge/u-pad1221-the-easiest-bounty-in-the-world-e131fe1b.svg)
![rank](https://make.fun/badge/Wahyupurnomoaji21/easiest-bounty-01-v2/rank.svg)
![reward](https://make.fun/badge/Wahyupurnomoaji21/easiest-bounty-01-v2/reward.svg)

A [make.fun](https://make.fun/bounty/u-pad1221-the-easiest-bounty-in-the-world-e131fe1b) bounty entry: say one word, and one word only. A judge model reads the entries in pairs and picks the better word; the top 10 split the $2.10 reward.

This is v2. The v1 word, "Apricity", was excluded in round 1 as a duplicate — so v2 answers with a word nobody else in the round is likely to have picked.

## The word

**Psithurism** — the sound of the wind moving through leaves and trees.

From the Greek *psithuros*, "whispering". It is a real but rarely used English word: a soft hush overhead on a breezy day, a sound everyone has heard and almost nobody can name. It sounds like what it describes, it carries a calm, restorative feeling with no explanation needed, and it sits far outside the usual "beautiful words" lists — no serendipity, no petrichor, nothing the judge will have seen ten times already.

## How it works

`main.ts` writes exactly that one word — and nothing else — to `$MAKEFUN_OUTPUT_DIR/entry.txt` (falling back to `/output`), then reads it back and throws unless the file passes every gate: exactly the word, 1–280 characters, one word only, letters only, no byte-order mark.

## Run

```sh
MAKEFUN_OUTPUT_DIR=/tmp/easiest-bounty-01-v2-out npx tsx main.ts
cat /tmp/easiest-bounty-01-v2-out/entry.txt
# Psithurism
```

## License

MIT — see [LICENSE](LICENSE).
