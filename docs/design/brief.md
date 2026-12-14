# Product brief (Alt+Shift)

This file describes the product at a high level: what it is, who it is for, and why. It sets no technical rules: the code enforces those.

Self-contained: this folder (`docs/design/`) must survive a restart of the repo. Do not link to issues, PRs or other files in this repo.

Origin: the "FullStack Developer Test Assignment — Variant Group" Notion page, in Russian, read on 2026-12-14. URL: https://variantnet.notion.site/FullStack-Developer-Test-Assignment-Variant-Group-d7a1e3460dc643958eb57a0518ce84b2

The mockups and their values are in `spec.md`, in this folder.

## Product

A small HR-tech app that writes cover letters for job seekers.

It has two screens:

- Dashboard: the letters the user created.
- Generator: a form for a new letter.

## The idea

- The app motivates the user to create at least 5 letters. Until then, a banner shows how many the user has.
- Letters stay in the user's browser. When the user comes back, the letters are still there.
- A model writes each letter, and the text streams in as it is written.
- While the app waits for the first words, it shows a waiting animation.

## Open design areas

The mockups do not cover these. We design them ourselves:

- the dashboard empty state
- the mobile version
- the streaming state, while the model writes the letter

## Context

The product started as a test assignment from Variant Group. These points come from it:

- Variant Group provides a Generation API for the letters. The assignment asks candidates to use it, so that everyone has the same conditions.
- The mockups use no design system on purpose. Building one from them is a key part of the work.
- The assignment asks for React and TypeScript, and preferably no Tailwind.
- The font is Fixel (https://github.com/MacPaw/Fixel).
- Reviewers use the app as a product, not as a demo. They look at the match with the mockups, code quality, the design system, responsive layout, edge cases and product decisions.
- The assignment asks for a short README section on the AI workflow: the tools, where they helped, and three places where we disagreed with the agent.
- The assignment asks for a GitHub repo and a deployed demo.
