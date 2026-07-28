import { expect, test } from "@playwright/test";

test("explainer follows a general-election vote through to representation", async ({ page }) => {
  await page.goto("/explainers/elections-and-representation");

  await expect(page).toHaveTitle("Elections and representation - Plain Politics");
  await expect(
    page.getByRole("heading", { exact: true, name: "Elections and representation" })
  ).toBeVisible();

  for (const heading of [
    "Why constituencies and representation matter",
    "From constituency to Government formation",
    "First Past the Post: most votes wins",
    "Four different outcomes",
    "Why vote share and seat share are different",
    "What an MP represents — and the roles they may hold"
  ]) {
    await expect(page.getByRole("heading", { exact: true, name: heading })).toBeVisible();
  }

  for (const step of [
    "Constituency",
    "Candidates",
    "Ballot",
    "Winning MP",
    "Commons seats",
    "Government formation"
  ]) {
    await expect(page.getByRole("heading", { exact: true, name: step })).toBeVisible();
  }

  await expect(page.getByText(/Candidate Alder wins because 4,200 is the highest/i)).toBeVisible();
  await expect(page.getByText(/does not require an absolute majority/i)).toBeVisible();
  await expect(page.getByText(/do not directly elect the Prime Minister/i)).toBeVisible();
  await expect(
    page.getByRole("row", { exact: true, name: "Candidate Alder 4,200 42% Elected" })
  ).toBeVisible();
  await expect(
    page.getByRole("row", { exact: true, name: "Candidate Birch 3,600 36% Not elected" })
  ).toBeVisible();
  await expect(
    page.getByRole("row", { exact: true, name: "Candidate Cedar 2,200 22% Not elected" })
  ).toBeVisible();
  const resultTableRegion = page.getByRole("region", {
    exact: true,
    name: "Fictional election result table"
  });
  await resultTableRegion.focus();
  await expect(resultTableRegion).toBeFocused();

  const formationEvidence = page.locator("summary", {
    hasText: "Evidence for Government formation"
  });
  await formationEvidence.click();
  await expect(
    page.getByRole("link", { name: /Cabinet Office — The Cabinet Manual/i }).first()
  ).toBeVisible();
  await expect(
    page.getByText(/most UK-wide votes automatically forms the Government/i)
  ).toBeVisible();

  await expect(page.getByRole("link", { name: /Find my constituency and MP/i })).toHaveAttribute(
    "href",
    "/my-area"
  );
  await expect(page.getByRole("link", { name: /Open Parliament records/i })).toHaveAttribute(
    "href",
    "/parliament"
  );
  await expect(page.getByRole("link", { name: /How does a proposal become law/i })).toHaveAttribute(
    "href",
    "/explainers/what-is-a-bill"
  );
  await expect(
    page.getByRole("link", { name: /open the current Commons party-seat view/i })
  ).toHaveAttribute("href", "/parties");
  await expect(page.getByRole("link", { name: "First Past the Post" })).toHaveAttribute(
    "href",
    "/glossary/first-past-the-post"
  );
});

test("explainer evidence is keyboard operable and headings remain semantic", async ({ page }) => {
  await page.goto("/explainers/elections-and-representation");

  const evidence = page.locator("summary", { hasText: "Evidence for First Past the Post" });
  await evidence.focus();
  await expect(evidence).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(
    page.getByRole("link", { name: /Electoral Commission — How votes are counted/i }).first()
  ).toBeVisible();

  const headingLevels = await page
    .locator("h1, h2, h3")
    .evaluateAll((headings) => headings.map((heading) => Number(heading.tagName.slice(1))));
  expect(headingLevels.filter((level) => level === 1)).toHaveLength(1);
  expect(
    headingLevels.every((level, index) => index === 0 || level <= headingLevels[index - 1] + 1)
  ).toBe(true);
});

test("explainer stays readable without horizontal overflow on mobile", async ({ page }) => {
  await page.setViewportSize({ height: 844, width: 390 });
  await page.goto("/explainers/elections-and-representation");

  await expect(
    page.getByRole("heading", { exact: true, name: "Elections and representation" })
  ).toBeVisible();
  await expect(
    page.getByRole("heading", { exact: true, name: "First Past the Post: most votes wins" })
  ).toBeVisible();
  await expect(page.getByRole("heading", { exact: true, name: "Where next?" })).toBeVisible();
  const resultTableRegion = page.getByRole("region", {
    exact: true,
    name: "Fictional election result table"
  });
  await resultTableRegion.focus();
  await page.keyboard.press("ArrowRight");
  await page.waitForTimeout(300);
  expect(await resultTableRegion.evaluate((region) => region.scrollLeft)).toBeGreaterThan(0);
  expect(
    await page.evaluate(() => ({
      rootWidth: document.documentElement.scrollWidth,
      viewportWidth: window.innerWidth
    }))
  ).toEqual({ rootWidth: 390, viewportWidth: 390 });
});
