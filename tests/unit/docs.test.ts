import { describe, expect, test } from "bun:test";
import { existsSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { routeMetadata } from "@/lib/seo";

const skills = [...new Bun.Glob(".claude/skills/*/SKILL.md").scanSync({ dot: true })];
const guidance = ["README.md", "AGENTS.md", ...new Bun.Glob("docs/**/*.md").scanSync(), ...skills];

describe("documentation drift", () => {
  test("README lists every indexed top-level public route", async () => {
    const readme = await Bun.file("README.md").text();
    const documentedRoutes = routeMetadata
      .filter((route) => route.index && route.path !== "/")
      .map((route) => route.path);

    for (const path of documentedRoutes) {
      expect(readme).toContain(path);
    }
  });

  test("local guidance links resolve", async () => {
    expect(skills.length).toBeGreaterThan(0);
    for (const file of guidance) {
      const content = await Bun.file(file).text();
      for (const [, target] of content.matchAll(/\]\(([^)#\s]+)(?:#[^)]*)?\)/g)) {
        if (target.includes(":")) continue;
        expect(existsSync(resolve(dirname(file), target)), `${file} → ${target}`).toBe(true);
      }
    }
  });

  test("current product docs do not describe removed placeholder routes", async () => {
    const stalePatterns = [
      /policies placeholder/i,
      /polls placeholder/i,
      /current members sample/i,
      /non-blocking Playwright smoke/i,
      /UK date\/time.*navbar/i
    ];

    for (const path of [
      "README.md",
      "docs/product/direction.md",
      "docs/engineering/tech-stack.md"
    ]) {
      const content = await Bun.file(path).text();
      for (const pattern of stalePatterns) {
        expect(content).not.toMatch(pattern);
      }
    }
  });

  test("documents and config agree on blocking and live E2E modes", async () => {
    const readme = await Bun.file("README.md").text();
    const workflow = await Bun.file(".github/workflows/ci.yml").text();
    const deterministicJob = workflow.split("\n  e2e-live:")[0]?.split("\n  e2e:")[1] ?? "";
    const liveJob = workflow.split("\n  e2e-live:")[1] ?? "";

    expect(readme).toContain("Deterministic Playwright tests");
    expect(readme).toContain("separate non-blocking Playwright job");
    expect(deterministicJob).not.toContain("continue-on-error: true");
    expect(liveJob).toContain("continue-on-error: true");
  });

  test("current docs distinguish live source metadata from durable provenance", async () => {
    const readme = await Bun.file("README.md").text();
    const technical = await Bun.file("docs/engineering/tech-stack.md").text();

    expect(readme).not.toContain("in-memory provenance objects");
    expect(readme).toContain("process-local last-good fallback");
    expect(technical).toContain("process-local last-good records");
    expect(technical).toContain("Supabase migrations define database scaffolding");
    expect(technical).not.toContain("Snapshot hash");
    expect(technical).not.toContain("Source excerpt path");
  });

  test("delivery and editorial safeguards have explicit owners", async () => {
    for (const path of ["README.md", "AGENTS.md", "docs/README.md"]) {
      expect(await Bun.file(path).text()).toContain("Linear");
    }
    expect(existsSync("docs/project/backlog.md")).toBe(false);
    const standard = await Bun.file("docs/methodology/editorial.md").text();
    expect(standard).toContain("checked primary source");
    expect(standard).toContain("equal scrutiny");
    expect(standard).toContain("voting advice");
    expect(standard).toContain("publisher retains final editorial responsibility");
    expect(standard).toContain("second reviewer");
    expect(await Bun.file("docs/methodology/privacy-baseline.md").text()).toContain(
      "special-category data"
    );
  });
});
