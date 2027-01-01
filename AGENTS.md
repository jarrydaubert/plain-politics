# Plain Politics

Plain Politics is an independent British political information and education publication. Start with the [product direction](docs/product/direction.md) and [editorial standard](docs/methodology/editorial.md). Use the [documentation map](docs/README.md) for specific tasks.

## Authority

- Linear is the sole delivery authority. Use Plain Politics in the JGF Projects workspace for unresolved scope, priorities, dependencies and acceptance. If unavailable, use the explicit authorising discussion and flag the gap. Never create a parallel queue.
- Source, tests and configuration establish behaviour. Check primary sources for every factual claim. No source, no claim. Apply neutrality and accessibility checks to content and interfaces.
- Keep plans, unpublished drafts, private evidence and personal data out of public branches, commits, issues, PRs and previews. Use only the public implementation and safe verification details in GitHub. Follow the [privacy rules](docs/methodology/privacy-baseline.md).

## Delivery

1. Check current `origin/main`, working state, relevant guidance and affected paths. Define a bounded outcome with observable acceptance. Get independent challenge in a separate review context, resolve material findings and obtain explicit maintainer scope approval before editing. Record the decision in Linear or the authorising discussion.
2. Use a short-lived branch. Preserve existing safeguards. Revisit review and approval for material changes. The publisher retains final editorial responsibility.
3. Verify the outcome and obtain independent review of the final substantive diff. Use Claude for Codex-led work and a different model for Claude-led work. Resolve findings and repeat review after substantive fixes. Open a focused PR and check the final head and required checks.
4. Stop for explicit maintainer merge approval. Keep auto-merge off. Respect repository protections and required reviews. Pause for failing checks, unresolved safety or accessibility issues, disputed evidence, destructive changes or unclear authority.
5. After an approved merge, verify the merged revision and reconcile Linear. Confirm production separately when relevant. Delete only merged short-lived branches whose work is retained and prune stale remote references. Preserve open PRs, unique commits and long-lived branches.

## Verification

- Use `bun run fix-all` for TS, JS or CSS changes. Run `bun run test:no-coverage` or the smallest relevant tests. Add a regression test for a reproducible bug where appropriate.
- Run `bun run check:repo` for repository checks, `bun run build` for production and `bun run test:e2e` for deterministic journeys. Live-source checks are separate. Report gaps explicitly.
- Check source links, dates, accuracy, neutrality, privacy and failure states. For affected UI verify WCAG 2.2 AA, mobile and keyboard use, and measure relevant performance. Validate input, check for hardcoded secrets in `src/` and keep server variables private.

## Browser QA

- Prefer the Codex Chrome Extension through the `chrome:control-chrome` skill for rendered QA when it is registered. It can control the existing Chrome profile and is not desktop-app-only.
- On the first Chrome-backed task, verify the extension connection and read the Chrome troubleshooting guidance before falling back.
- Do not bypass a failed extension handshake with AppleScript or unrelated browser control. Use repository Playwright only as an explicit fallback and record why.
- Use `tests/e2e/fixtures/upstream-server.ts` for deterministic Parliament data during local visual checks.
- After global overflow or header changes, verify the sticky header after scrolling and confirm root width equals viewport width at 390px.

## Tools

Use relevant skills in `.claude/skills/` and follow the repository rules over generic examples. Use Vercel skills for deployment, configuration, verification, Next.js and security as needed. Require a concrete approved need for new services, accounts or AI product features. GBrain is optional local memory only. Never use it as evidence or as a delivery tracker.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->
