# Plain Politics

**British politics, without the fog.**

Why does a vote in Parliament make the news? What did a party actually promise? Who can do something about the problem on your street?

[Plain Politics](https://plainpolitics.co.uk) is an independent political information and education publication for people who find British politics confusing. Our guides explain how the UK political system works and how to read the public record.

Our aim is to help readers understand what parties stand for, trace promises through to results and explore where their own views fit. The judgement is theirs.

## Read and explore

- [How politics works](https://plainpolitics.co.uk/how-politics-works) connects elections, MPs, Parliament, government and parties. [Explainers](https://plainpolitics.co.uk/explainers) and the [glossary](https://plainpolitics.co.uk/glossary) take individual questions and terms further.
- [My Area](https://plainpolitics.co.uk/my-area) uses a postcode to find a Westminster constituency, its MP and selected public records.
- [Parliament](https://plainpolitics.co.uk/parliament) shows recent Commons votes and upcoming business. [Parties](https://plainpolitics.co.uk/parties) shows Commons seats. The leadership examples at `/parties/[slug]/people` use a dated, limited dataset.
- [Sources](https://plainpolitics.co.uk/sources), [data status](https://plainpolitics.co.uk/status), [privacy](https://plainpolitics.co.uk/privacy) and [about](https://plainpolitics.co.uk/about) explain the evidence, limits and contact options. Report an error at [info@plainpolitics.co.uk](mailto:info@plainpolitics.co.uk).

The site uses live public APIs, checked-in explanations and reviewed leadership records. Parliament reads can use cached responses and a process-local last-good fallback. An app check time is distinct from the source publication date.

## Run locally

Use Bun and the Next.js App Router. See [.env.example](.env.example) for optional settings.

```sh
bun install --frozen-lockfile
bun run dev
```

Run `bun run check:repo` for formatting, lint, types, political data validation and unit tests. Use `bun run build` for production. Deterministic Playwright tests (`bun run test:e2e`) are required in CI. A separate non-blocking Playwright job checks live sources.

[Product direction](docs/product/direction.md) · [Editorial standard](docs/methodology/editorial.md) · [Documentation](docs/README.md) · [Agent instructions](AGENTS.md)

Linear owns delivery. Keep internal plans and unpublished work private.
