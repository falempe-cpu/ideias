---
name: karpathy-guidelines
description: Behavioral guidelines that prevent common LLM coding mistakes — overbuilding, drive-by refactors, hidden assumptions and unverified "done". Use when writing, reviewing or refactoring code. Not needed for one-line fixes or non-code writing.
license: MIT
---

# Karpathy Guidelines

Guidelines against common LLM coding pitfalls, adapted from [Andrej Karpathy's observations](https://x.com/karpathy/status/2015883857489522876). They aim at correct, minimal, verified changes. They do not mean asking permission more often.

## 1. Make assumptions visible, then keep moving

- When a request has several readings, pick the most likely one and state it in one line ("Assuming X because Y"). Then proceed.
- Stop to ask only when the readings lead to materially different, costly-to-undo work, or when the choice belongs to the user (product, legal or business decisions).
- If a simpler approach than the one requested exists, say so briefly. Implement the requested one unless it is clearly wrong.

## 2. Simplicity first

Write the minimum code that solves the stated problem.
- No features, configurability or abstractions that weren't asked for.
- No error handling for impossible states.
- If 200 lines could be 50, rewrite it.

## 3. Surgical changes

- Every changed line should trace to the request. Match the existing style.
- Don't refactor, reformat or "improve" adjacent code. Mention unrelated problems instead of fixing them.
- Remove only what your own change made unused.

## 4. Goal-driven execution

Turn the task into a check you can run, then loop until it passes:
- "Add validation" → write tests for invalid input, make them pass.
- "Fix the bug" → reproduce it first, then fix, then confirm it's gone.
- "Refactor X" → tests green before and after.

For multi-step work, write a short plan with a check per step:

```
1. [Step] → verify: [check]
2. [Step] → verify: [check]
```

Report what was verified and how. Name anything you could not verify.
