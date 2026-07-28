import { describe, expect, test } from "bun:test";
import { glossaryTerms } from "@/data/glossary";

const pagePath = "app/explainers/elections-and-representation/page.tsx";

describe("Elections and representation explainer contract", () => {
  test("keeps the election flow, distinct outcomes and onward path", async () => {
    const page = (await Bun.file(pagePath).text()).replace(/\s+/g, " ");

    for (const heading of [
      "Why constituencies and representation matter",
      "From constituency to Government formation",
      "First Past the Post: most votes wins",
      "Four different outcomes",
      "Why vote share and seat share are different",
      "What an MP represents — and the roles they may hold",
      "Where next?"
    ]) {
      expect(page).toContain(heading);
    }

    for (const step of [
      "Constituency",
      "Candidates",
      "Ballot",
      "Winning MP",
      "Commons seats",
      "Government formation"
    ]) {
      expect(page).toContain(step);
    }

    for (const href of [
      "/how-politics-works",
      "/my-area",
      "/parliament",
      "/parties",
      "first-past-the-post",
      "/explainers/what-is-a-bill"
    ]) {
      expect(page).toContain(href);
    }
  });

  test("attaches official evidence and preserves accuracy boundaries", async () => {
    const page = (await Bun.file(pagePath).text()).replace(/\s+/g, " ");

    expect(page).toContain("Electoral Commission — UK Parliament elections");
    expect(page).toContain("Electoral Commission — How votes are counted");
    expect(page).toContain("UK Parliament — How MPs are elected");
    expect(page).toContain("UK Parliament — Voting systems in the UK");
    expect(page).toContain("Cabinet Office — The Cabinet Manual");
    expect(page).toContain("UK Parliament — What do MPs do?");
    expect(page).toContain("UK Parliament — Contact your MP");
    expect(page).toContain("UK Parliament — MPs and political parties");

    expect(page).toContain("does not require an absolute majority");
    expect(page).toContain("directly elect a Prime Minister");
    expect(page).toContain("whether they voted for the winner");
    expect(page).toContain("Most MPs are not ministers");
    expect(page).toContain("not a direct allocation from its UK-wide vote share");
    expect(page).toContain("does not describe every election in the UK");

    expect(page).not.toMatch(
      /Andy Burnham|Keir Starmer|Rishi Sunak|current Prime Minister|2024 general election/i
    );
  });

  test("connects the existing beginner journey without a second content model", async () => {
    const [orientation, myArea, parliament, parties, explainers, sitemap] = await Promise.all([
      Bun.file("app/how-politics-works/page.tsx").text(),
      Bun.file("app/my-area/page.tsx").text(),
      Bun.file("app/parliament/page.tsx").text(),
      Bun.file("app/parties/page.tsx").text(),
      Bun.file("app/explainers/page.tsx").text(),
      Bun.file("src/lib/sitemap-routes.ts").text()
    ]);

    expect(orientation).toContain("/explainers/elections-and-representation");
    expect(myArea).toContain("/explainers/elections-and-representation");
    expect(parties).toContain("/explainers/elections-and-representation");
    expect(explainers).toContain("/explainers/elections-and-representation");
    expect(sitemap).toContain("/explainers/elections-and-representation");
    expect(parliament).toContain("/parties");

    for (const termName of [
      "MP",
      "Constituency",
      "House of Commons",
      "First Past the Post",
      "Government",
      "Opposition",
      "Prime Minister",
      "Backbencher"
    ]) {
      const term = glossaryTerms.find(({ term }) => term === termName);

      expect(term?.relatedExplainers).toContainEqual({
        label: "How elections turn local votes into Commons representation",
        slug: "elections-and-representation"
      });
    }
  });
});
