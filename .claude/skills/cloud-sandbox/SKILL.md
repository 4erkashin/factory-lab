---
name: cloud-sandbox
description: Run a pull request in the cloud and get a public link to it. Use when someone should try a change without running it themselves.
---

`pnpm dev:cloud-sandbox --pr 1` runs what is on GitHub, so push first.
It prints the commit and the link.
If the commit is an old one, wait a few seconds and start over.

- Only the top pull request of a stack gets a sandbox.
  Start its description with the link and the time it stops.
- A sandbox stops after 45 minutes, the longest a free Vercel account allows.
- To start over while it is still up, run it once with `--delete` added,
  then again without.
  Otherwise the old server keeps answering.
- It uses `VERCEL_TOKEN`, `VERCEL_TEAM_ID` and `VERCEL_PROJECT_ID`,
  and the project has to be `factory-lab` in the owner's personal account.
  The `factory-lab` cloud environment has the right values.
  Never run it from another one: its keys can belong to another project.
- A hydration error that names `__gcrremoteframetoken`
  comes from Chrome on a phone, not from the code.
