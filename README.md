# Test Profiling Dojo

A workshop playground for learning how to profile slow tests using CPU profiling and [Speedscope](https://www.speedscope.app/).

This repo contains three intentionally slow test suites. Your goal: figure out **why** each one is slow using a CPU profile, then fix it.

---

## Setup

Recommended Node version : >= 24 (works with v24.7.0)

```bash
pnpm install
```

## Running Tests

```bash
# Run all tests with Jest
pnpm test:jest

# Run a specific case
pnpm test:jest:case1
pnpm test:jest:case2
pnpm test:jest:case3
```

## Your Mission

1. Generate a CPU profile for each case (look into Node's `--cpu-prof` flag)
2. Open it in [speedscope.app](https://www.speedscope.app/)
3. Find the bottleneck — try both the **Time Order** and **Left Heavy** views
4. Fix it

Good luck!
