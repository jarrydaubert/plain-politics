# Technical notes

Next.js App Router, React, TypeScript and Tailwind run on Vercel. Bun, Biome and Playwright support local checks. Use the package scripts and CI workflows for the exact commands and versions.

## Data ownership

- `src/data` holds glossary entries, short explainers and the source catalogue. Longer guides live in `app`. The public directory selects active sources from the catalogue.
- My Area queries postcodes.io and Parliament from the browser. Check constituency agreement before presenting an MP. Treat a missing activity feed as distinct from an empty record.
- `src/sources/uk-parliament.ts` validates server responses and keeps process-local last-good records. Show cache checks, record dates and fallback states accurately. A new process may have no fallback. `src/status` checks source health separately.
- The [leadership decision](canonical-political-data-adr.md) defines the checked-in store. Supabase migrations define database scaffolding. The publication reads its leadership data from the repository.

## Changes to evidence or feeds

Use the [editorial standard](../methodology/editorial.md) for claims. For structured records, retain stable source identities, provenance, retrieval time, relevant excerpts and review history. Where a parser or snapshot is used, record its version or hash. Check access terms, licensing, freshness and failure behaviour. Test malformed, missing and stale inputs. Keep one write path per dataset.

Use durable storage when a verified need depends on history or resilience across deployments. Match refresh and alerting to the source. Keep pages fast, with useful failure states and accessible tables. Review public endpoints for abuse controls, rate limits and safe handling of user input.
