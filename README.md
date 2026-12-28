# Whitespace Squeezer: fastest Node 22 normalizer

[![make.fun bounty](https://make.fun/badge/u-hazel-marten-61-8892-whitespace-squeezer-fastest-3c064f36.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-whitespace-squeezer-fastest-3c064f36)
[![rank](https://make.fun/badge/u-hazel-marten-61-8892-whitespace-squeezer-fastest-3c064f36/a18278389449-ui/makefun-whitespace-squeezer/rank.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-whitespace-squeezer-fastest-3c064f36)
[![reward](https://make.fun/badge/u-hazel-marten-61-8892-whitespace-squeezer-fastest-3c064f36/a18278389449-ui/makefun-whitespace-squeezer/reward.svg)](https://make.fun/bounty/u-hazel-marten-61-8892-whitespace-squeezer-fastest-3c064f36)

A tiny, dependency-free whitespace normalizer built for speed on Node 22.
It reads text, trims every line, and squeezes each run of consecutive
whitespace (spaces, tabs, and other ASCII whitespace) down to a single
space, preserving the line count.

## Usage

Pipe text through stdin:

```sh
printf '  hello   \t world  \n  foo    bar \n' | node main.ts
# hello world
# foo bar
```

Or batch mode: if `/input` contains `.in` files, each one is normalized and
written to `/output` with the same base name and a `.out` extension.

## How it stays fast

- Whole-input synchronous reads — no streaming overhead or chunk joining.
- A fast path leaves already-normalized lines untouched, skipping both
  `trim()` and the regex rewrite.
- One precompiled global regex handles dirty lines in a single pass.
- No dependencies; only `node:fs` and `node:path`.
