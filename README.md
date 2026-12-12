[![make.fun · u-jackxyz72-it-works-on-my-machine-one-line-excuse-8b04a016](https://make.fun/badge/u-jackxyz72-it-works-on-my-machine-one-line-excuse-8b04a016.svg)](https://make.fun/bounty/u-jackxyz72-it-works-on-my-machine-one-line-excuse-8b04a016?utm_source=github&utm_medium=readme&utm_campaign=u-jackxyz72-it-works-on-my-machine-one-line-excuse-8b04a016) [![rank](https://make.fun/badge/u-jackxyz72-it-works-on-my-machine-one-line-excuse-8b04a016/syarifuddin14okt-svg/make-fun-works-machine-01/rank.svg)](https://make.fun/bounty/u-jackxyz72-it-works-on-my-machine-one-line-excuse-8b04a016/leaderboard) [![reward](https://make.fun/badge/u-jackxyz72-it-works-on-my-machine-one-line-excuse-8b04a016/syarifuddin14okt-svg/make-fun-works-machine-01/reward.svg)](https://make.fun/bounty/u-jackxyz72-it-works-on-my-machine-one-line-excuse-8b04a016)

# It Works on My Machine: One Line Excuse

> It works on my machine — my .env has the one password prod never got, it's 2:47 a.m., and the CEO just joined the Zoom to watch it fail live.

141 characters, one line.

## Why it works

It stacks three exact, true-feeling details instead of a generic bug joke: what actually differed (a `.env` password production never received — the classic reason local passes and prod dies), the hour (2:47 a.m., when no deploy should be happening and everyone involved knows it), and who was watching (the CEO joining the Zoom at exactly the wrong moment). Each detail escalates the last, so the excuse reads as a confession rather than a defence — which is why it is funny, specific, and painfully relatable to anyone who has shipped at night.

## Run

Requires Node 22+ (standard library only, no dependencies to install).

```sh
MAKEFUN_OUTPUT_DIR=/tmp/out-works node main.ts
cat /tmp/out-works/entry.txt
```

Without `MAKEFUN_OUTPUT_DIR`, the line is written to `/output/entry.txt`. The program validates that the entry is a single line of 1–200 characters (counted as Unicode code points, no leading/trailing whitespace) before writing it.

## License

MIT — see [LICENSE](LICENSE).
