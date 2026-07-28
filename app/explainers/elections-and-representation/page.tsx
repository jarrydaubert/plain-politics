import { ArrowDown, ArrowRight, BookOpenText, Landmark, MapPin, Scale, Users } from "lucide-react";
import Link from "next/link";
import { EvidenceDisclosure } from "@/components/evidence-disclosure";
import { PageHeader } from "@/components/page-header";
import { SourceLinkList } from "@/components/source-link-list";
import { StructuredData } from "@/components/structured-data";
import { formatUkDate } from "@/lib/format";
import { buildBreadcrumbJsonLd, buildWebPageJsonLd, createMetadata } from "@/lib/seo";

const SOURCE_REVIEWED_AT = "2026-07-27T12:00:00.000Z";

const pageMetadata = {
  description:
    "A plain-English, source-backed guide to UK general elections: constituencies, First Past the Post, MPs, Commons seats, Government formation and the appointment of a Prime Minister.",
  path: "/explainers/elections-and-representation",
  title: "Elections and representation - Plain Politics"
} as const;

export const metadata = createMetadata(pageMetadata);

const sharedEvidence = {
  checkedAt: SOURCE_REVIEWED_AT,
  checkedAtLabel: "Editorial source review completed",
  sourceTier: "Tier 1 — official public source"
} as const;

const sources = {
  cabinetManual: {
    name: "Cabinet Office — The Cabinet Manual",
    url: "https://assets.publishing.service.gov.uk/media/5a79d5d7e5274a18ba50f2b6/cabinet-manual.pdf"
  },
  contactMp: {
    name: "UK Parliament — Contact your MP",
    url: "https://www.parliament.uk/get-involved/contact-an-mp-or-lord/contact-your-mp/"
  },
  countingVotes: {
    name: "Electoral Commission — How votes are counted",
    url: "https://www.electoralcommission.org.uk/voting-and-elections/how-elections-work/how-votes-are-counted"
  },
  electingMps: {
    name: "UK Parliament — How MPs are elected",
    url: "https://www.parliament.uk/about/mps-and-lords/members/electing-mps/"
  },
  electoralCommissionElections: {
    name: "Electoral Commission — UK Parliament elections",
    url: "https://www.electoralcommission.org.uk/voting-and-elections/how-elections-work/types-elections/uk-parliament"
  },
  partySystem: {
    name: "UK Parliament — MPs and political parties",
    url: "https://www.parliament.uk/about/mps-and-lords/members/partysystem/"
  },
  votingSystems: {
    name: "UK Parliament — Voting systems in the UK",
    url: "https://www.parliament.uk/about/how/elections-and-voting/voting-systems/"
  },
  whatMpsDo: {
    name: "UK Parliament — What do MPs do?",
    url: "https://www.parliament.uk/about/mps-and-lords/members/mps/"
  }
} as const;

const electionFlow = [
  {
    description: "The UK is divided into local areas, each represented by one Commons MP.",
    href: "/glossary/constituency",
    title: "Constituency"
  },
  {
    description:
      "Political-party and independent candidates can stand to represent that constituency.",
    href: null,
    title: "Candidates"
  },
  {
    description:
      "At a general election, a voter has one vote and marks one candidate on the ballot.",
    href: null,
    title: "Ballot"
  },
  {
    description:
      "The candidate with the most votes wins, becomes the constituency's MP and joins the House of Commons.",
    href: "/glossary/mp",
    title: "Winning MP"
  },
  {
    description:
      "Each local winner adds one seat to the new House of Commons. Parties' seat totals come from those constituency results.",
    href: "/parliament",
    title: "Commons seats"
  },
  {
    description:
      "The Commons result shapes who can form a Government because a Government needs enough support from MPs to govern, especially on key votes.",
    href: "/glossary/government",
    title: "Government formation"
  }
] as const;

const exampleCandidates = [
  { candidate: "Candidate Alder", result: "Elected", share: "42%", votes: "4,200" },
  { candidate: "Candidate Birch", result: "Not elected", share: "36%", votes: "3,600" },
  { candidate: "Candidate Cedar", result: "Not elected", share: "22%", votes: "2,200" }
] as const;

const distinctOutcomes = [
  {
    description:
      "A constituency result chooses one local representative. The candidate with the most votes wins that seat.",
    label: "Electing an MP"
  },
  {
    description:
      "A party's Commons seat total is the number of constituencies won by its candidates, not a direct allocation from its UK-wide vote share.",
    label: "Winning seats"
  },
  {
    description:
      "A Government must command Commons confidence: in plain terms, it needs enough support from MPs to govern. An overall majority of Commons seats usually makes that clear. Without one, support can come from more than one party and a minority Government is possible.",
    label: "Forming a Government"
  },
  {
    description:
      "The Sovereign formally appoints the person best placed to command Commons confidence. The general-election ballot does not directly elect a Prime Minister.",
    label: "Appointing a Prime Minister"
  }
] as const;

const mpRoles = [
  {
    description:
      "MPs speak for local people, raise constituency concerns and take part in the Commons' work on debate, scrutiny, taxation and legislation.",
    href: "/glossary/mp",
    label: "Constituency representative"
  },
  {
    description:
      "An MP who is not a Government minister or an opposition frontbench spokesperson is a backbencher. Backbenchers can still question, debate, vote and scrutinise.",
    href: "/glossary/backbencher",
    label: "Backbencher"
  },
  {
    description:
      "MPs from parties outside Government sit in opposition. Some are frontbench spokespeople; others are opposition backbenchers.",
    href: "/glossary/opposition",
    label: "Opposition MP"
  },
  {
    description:
      "Some MPs are appointed as ministers and take on a Government role. Most MPs are not ministers.",
    href: "/glossary/minister",
    label: "Minister"
  }
] as const;

const relatedTerms = [
  { label: "Constituency", slug: "constituency" },
  { label: "First Past the Post", slug: "first-past-the-post" },
  { label: "MP", slug: "mp" },
  { label: "House of Commons", slug: "house-of-commons" },
  { label: "Government", slug: "government" },
  { label: "Prime Minister", slug: "prime-minister" },
  { label: "Backbencher", slug: "backbencher" },
  { label: "Opposition", slug: "opposition" }
] as const;

const nextSteps = [
  {
    description: "Use your postcode to identify your constituency and current MP from live data.",
    href: "/my-area",
    icon: MapPin,
    label: "Find my MP"
  },
  {
    description: "Inspect current Commons seats, upcoming business and recent recorded votes.",
    href: "/parliament",
    icon: Landmark,
    label: "Open Parliament records"
  },
  {
    description: "Follow what happens after a proposal is introduced to Parliament as a bill.",
    href: "/explainers/what-is-a-bill",
    icon: BookOpenText,
    label: "How does a proposal become law?"
  }
] as const;

const pageSources = [
  sources.electoralCommissionElections,
  sources.countingVotes,
  sources.electingMps,
  sources.votingSystems,
  sources.cabinetManual,
  sources.whatMpsDo,
  sources.contactMp,
  sources.partySystem
];

export default function ElectionsAndRepresentationPage() {
  return (
    <main className="mx-auto max-w-4xl px-6 py-10">
      <StructuredData
        data={[
          buildWebPageJsonLd(pageMetadata),
          buildBreadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: "Explainers", path: "/explainers" },
            { name: "Elections and representation", path: pageMetadata.path }
          ])
        ]}
      />

      <PageHeader
        backHref="/how-politics-works"
        backLabel="How UK politics works"
        eyebrow="Politics basics"
        lede="At a UK general election, you choose one candidate in your constituency. The local winners become MPs, and the new House of Commons shapes who can form a Government. You do not directly elect the Prime Minister."
        title="Elections and representation"
      >
        <p className="font-mono text-xs leading-5 text-[var(--muted)]">
          Evergreen explanation · Sources reviewed {formatUkDate(SOURCE_REVIEWED_AT)}
        </p>
      </PageHeader>

      <section aria-labelledby="why-heading" className="mt-10">
        <h2 className="font-serif text-3xl font-semibold" id="why-heading">
          Why constituencies and representation matter
        </h2>
        <p className="mt-3 max-w-3xl leading-7 text-[var(--ink-soft)]">
          A general election is not one UK-wide contest for a Prime Minister. It is a set of local
          contests for seats in the House of Commons. Each constituency chooses one MP, who then
          represents everyone in that local area — whether they voted for the winner, another
          candidate or did not vote.
        </p>
        <div className="mt-2 flex flex-col items-start gap-0">
          <EvidenceDisclosure
            {...sharedEvidence}
            caveat="This is an institutional description of UK Parliamentary general elections. It does not describe every election in the UK, which uses several different voting systems."
            label="Evidence for constituencies and MPs"
            rawRecordContext="UK Parliament explains that eligible voters in each constituency choose one candidate and that the candidate with the most votes becomes the MP for that area."
            sourceName={sources.electingMps.name}
            sourceUrl={sources.electingMps.url}
          />
          <EvidenceDisclosure
            {...sharedEvidence}
            caveat="Representation is not limited to people who supported the winning candidate. This does not mean an MP must agree with every constituent or can resolve every kind of local problem."
            label="Evidence for whom an MP represents"
            rawRecordContext="UK Parliament states that MPs represent all the people in their local area, whether they voted for them or not."
            sourceName={sources.contactMp.name}
            sourceUrl={sources.contactMp.url}
          />
        </div>
      </section>

      <section
        aria-labelledby="flow-heading"
        className="ground-ink mt-12 rounded-lg border border-[var(--ink-border)] p-6 sm:p-8"
      >
        <p className="font-mono text-xs font-semibold uppercase text-[var(--stop-red)]">
          Simplified flow
        </p>
        <h2 className="mt-3 font-serif text-3xl font-semibold" id="flow-heading">
          From constituency to Government formation
        </h2>
        <p className="mt-3 max-w-3xl leading-7 text-[var(--muted-on-ink)]">
          Follow the unit that the election actually decides: one constituency seat at a time.
        </p>

        <ol className="mt-7 grid gap-3 md:grid-cols-2">
          {electionFlow.map((step, index) => (
            <li className="relative flex min-w-0 flex-col" key={step.title}>
              <div className="flex h-full min-h-36 flex-col rounded-md border border-[var(--ink-border)] bg-[var(--ink-panel)] p-4">
                <span className="font-mono text-xs font-semibold text-[var(--focus-on-ink)]">
                  Step {String(index + 1)}
                </span>
                <h3 className="mt-3 font-serif text-lg font-semibold text-[var(--paper-on-ink)]">
                  {step.href ? (
                    <Link
                      className="underline decoration-[var(--focus-on-ink)] underline-offset-4"
                      href={step.href}
                    >
                      {step.title}
                    </Link>
                  ) : (
                    step.title
                  )}
                </h3>
                <p className="mt-2 text-sm leading-6 text-[var(--muted-on-ink)]">
                  {step.description}
                </p>
              </div>
              {index < electionFlow.length - 1 ? (
                <>
                  <ArrowDown
                    aria-hidden="true"
                    className="mx-auto my-1 text-[var(--focus-on-ink)] md:hidden"
                    size={18}
                  />
                  {index % 2 === 0 ? (
                    <ArrowRight
                      aria-hidden="true"
                      className="absolute -right-3 top-16 z-10 hidden rounded-full bg-[var(--ink-bg)] text-[var(--focus-on-ink)] md:block"
                      size={20}
                    />
                  ) : null}
                </>
              ) : null}
            </li>
          ))}
        </ol>

        <div className="mt-4 flex flex-col items-start gap-0">
          <EvidenceDisclosure
            {...sharedEvidence}
            caveat="This supports what a voter chooses on a UK general-election ballot. Government formation and the appointment of a Prime Minister happen after the constituency results and need separate constitutional evidence."
            label="Evidence for what the ballot chooses"
            rawRecordContext="The Electoral Commission explains that a general-election voter has one vote to choose a candidate to represent their constituency in the House of Commons."
            sourceName={sources.electoralCommissionElections.name}
            sourceUrl={sources.electoralCommissionElections.url}
            tone="ink"
          />
          <EvidenceDisclosure
            {...sharedEvidence}
            caveat="This is a deliberate first model of the sequence. It does not imply that the party with the most UK-wide votes automatically forms the Government, or that Commons confidence requires winning every vote. If no party has an overall majority, the incumbent Government remains in office during the formation process."
            label="Evidence for Government formation"
            rawRecordContext="Cabinet Manual chapter 2, paragraphs 2.7–2.12, explains that Commons confidence is central to governing authority and covers formation with and without an overall majority."
            sourceName={sources.cabinetManual.name}
            sourceUrl={sources.cabinetManual.url}
            tone="ink"
          />
        </div>
      </section>

      <section aria-labelledby="fptp-heading" className="mt-12">
        <h2 className="font-serif text-3xl font-semibold" id="fptp-heading">
          First Past the Post: most votes wins
        </h2>
        <p className="mt-3 max-w-3xl leading-7 text-[var(--ink-soft)]">
          The House of Commons uses First Past the Post. Voters choose a candidate, and the
          candidate with more votes than any other candidate wins. The winner does not need more
          than 50% of all votes cast.
        </p>

        <div className="mt-6 overflow-hidden rounded-lg border border-[var(--border)] bg-[var(--surface)]">
          <div className="border-b border-[var(--border)] p-5">
            <p className="font-mono text-xs font-semibold uppercase text-[var(--stop-red)]">
              Invented example
            </p>
            <h3 className="mt-2 font-serif text-xl font-semibold">One fictional constituency</h3>
          </div>
          <section
            aria-label="Fictional election result table"
            className="overflow-x-auto"
            // biome-ignore lint/a11y/noNoninteractiveTabindex: the horizontally scrollable table needs a keyboard focus target
            tabIndex={0}
          >
            <table className="w-full min-w-[32rem] border-collapse text-left text-sm">
              <caption className="sr-only">
                Fictional First Past the Post result showing Candidate Alder winning with 42 per
                cent of the vote.
              </caption>
              <thead className="bg-[var(--surface-soft)]">
                <tr>
                  <th className="px-4 py-3 font-semibold" scope="col">
                    Candidate
                  </th>
                  <th className="px-4 py-3 font-semibold" scope="col">
                    Votes
                  </th>
                  <th className="px-4 py-3 font-semibold" scope="col">
                    Share
                  </th>
                  <th className="px-4 py-3 font-semibold" scope="col">
                    Result
                  </th>
                </tr>
              </thead>
              <tbody>
                {exampleCandidates.map((candidate) => (
                  <tr className="border-t border-[var(--border)]" key={candidate.candidate}>
                    <th className="px-4 py-3 font-medium" scope="row">
                      {candidate.candidate}
                    </th>
                    <td className="px-4 py-3">{candidate.votes}</td>
                    <td className="px-4 py-3">{candidate.share}</td>
                    <td className="px-4 py-3 font-semibold text-[var(--accent-strong)]">
                      {candidate.result}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </section>
          <p className="border-t border-[var(--border)] p-5 text-sm leading-6 text-[var(--muted)]">
            Candidate Alder wins because 4,200 is the highest vote total. Their 42% is less than
            half of the votes, but First Past the Post does not require an absolute majority.
          </p>
        </div>

        <EvidenceDisclosure
          {...sharedEvidence}
          caveat="This is the election rule for the House of Commons. It is not a claim that all UK elections use First Past the Post; devolved and local elections use several systems."
          label="Evidence for First Past the Post"
          rawRecordContext="The Electoral Commission states that, in a First Past the Post UK Parliamentary election, the candidate who receives the most votes in the constituency wins."
          sourceName={sources.countingVotes.name}
          sourceUrl={sources.countingVotes.url}
        />
      </section>

      <section aria-labelledby="outcomes-heading" className="mt-12">
        <h2 className="font-serif text-3xl font-semibold" id="outcomes-heading">
          Four different outcomes
        </h2>
        <p className="mt-3 max-w-3xl leading-7 text-[var(--muted)]">
          These steps are connected, but none is a substitute for the next.
        </p>

        <ol className="mt-6 grid gap-4 sm:grid-cols-2">
          {distinctOutcomes.map((outcome, index) => (
            <li
              className="rounded-lg border border-[var(--border)] bg-[var(--surface)] p-5"
              key={outcome.label}
            >
              <p className="font-mono text-xs font-semibold text-[var(--stop-red)]">
                {String(index + 1).padStart(2, "0")}
              </p>
              <h3 className="mt-2 font-serif text-xl font-semibold">{outcome.label}</h3>
              <p className="mt-2 text-sm leading-6 text-[var(--muted)]">{outcome.description}</p>
            </li>
          ))}
        </ol>

        <EvidenceDisclosure
          {...sharedEvidence}
          caveat="Appointment by the Sovereign is the formal constitutional step. Convention keeps the Sovereign out of party politics and makes the political process responsible for establishing who is most likely to command Commons confidence."
          label="Evidence for appointing a Prime Minister"
          rawRecordContext="The Cabinet Manual explains that the Sovereign appoints the Prime Minister and, when a Prime Minister resigns, invites the person most likely to command Commons confidence to form a Government."
          sourceName={sources.cabinetManual.name}
          sourceUrl={sources.cabinetManual.url}
        />
      </section>

      <section aria-labelledby="votes-seats-heading" className="mt-12">
        <h2 className="font-serif text-3xl font-semibold" id="votes-seats-heading">
          Why vote share and seat share are different
        </h2>
        <div className="mt-5 grid gap-4 sm:grid-cols-2">
          <div className="rounded-lg border border-[var(--border)] bg-[var(--surface)] p-5">
            <h3 className="font-serif text-xl font-semibold">National vote share</h3>
            <p className="mt-2 text-sm leading-6 text-[var(--muted)]">
              The percentage of valid votes cast across the UK that went to a party&apos;s
              candidates.
            </p>
          </div>
          <div className="rounded-lg border border-[var(--border)] bg-[var(--surface)] p-5">
            <h3 className="font-serif text-xl font-semibold">Commons seat share</h3>
            <p className="mt-2 text-sm leading-6 text-[var(--muted)]">
              The percentage of Commons constituencies won by that party&apos;s candidates.
            </p>
          </div>
        </div>
        <p className="mt-4 max-w-3xl leading-7 text-[var(--ink-soft)]">
          First Past the Post awards each seat to the local candidate with the most votes. It does
          not pool UK-wide votes and then distribute Commons seats in the same proportions. A party
          can therefore receive votes in many places without winning those seats, or win many seats
          by coming first locally. Vote share and seat share measure different things and need not
          match.
        </p>
        <p className="mt-3 max-w-3xl text-sm leading-6 text-[var(--muted)]">
          To inspect the live record rather than a historical result,{" "}
          <Link className="font-semibold text-[var(--accent)]" href="/parties">
            open the current Commons party-seat view
          </Link>
          .
        </p>
        <EvidenceDisclosure
          {...sharedEvidence}
          caveat="This is a neutral inference from the constituency-by-constituency election rule, not an argument for or against any voting system. The page does not compare current parties or results."
          label="Evidence for votes and seats"
          rawRecordContext="UK Parliament explains that First Past the Post elects the preferred candidate with the most votes in each Commons constituency, while other UK elections use different allocation rules."
          sourceName={sources.votingSystems.name}
          sourceUrl={sources.votingSystems.url}
        />
      </section>

      <section aria-labelledby="representation-heading" className="mt-12">
        <h2 className="font-serif text-3xl font-semibold" id="representation-heading">
          What an MP represents — and the roles they may hold
        </h2>
        <p className="mt-3 max-w-3xl leading-7 text-[var(--ink-soft)]">
          Every MP is elected to represent a constituency as a member of the House of Commons. An MP
          may also hold another political or parliamentary role, but that extra role does not
          replace their constituency link.
        </p>

        <div className="mt-6 grid gap-4 sm:grid-cols-2">
          {mpRoles.map((role) => (
            <article
              className="rounded-lg border border-[var(--border)] bg-[var(--surface)] p-5"
              key={role.label}
            >
              <h3 className="font-serif text-xl font-semibold">
                <Link className="text-[var(--accent)] hover:underline" href={role.href}>
                  {role.label}
                </Link>
              </h3>
              <p className="mt-2 text-sm leading-6 text-[var(--muted)]">{role.description}</p>
            </article>
          ))}
        </div>

        <div className="mt-2 flex flex-col items-start gap-0">
          <EvidenceDisclosure
            {...sharedEvidence}
            caveat="UK Parliament describes the role at a high level and notes that MPs have no statutory job description, so individual MPs may divide their work differently."
            label="Evidence for an MP's work"
            rawRecordContext="UK Parliament describes MPs as representing local people, working in their constituencies and carrying out Commons work including legislation, taxation, scrutiny and debate."
            sourceName={sources.whatMpsDo.name}
            sourceUrl={sources.whatMpsDo.url}
          />
          <EvidenceDisclosure
            {...sharedEvidence}
            caveat="These role labels overlap: an opposition MP may also be a backbencher, while an MP who becomes a minister is both an MP and a member of Government. Other ministers may be members of the House of Lords. Most MPs are not ministers."
            label="Evidence for MP roles"
            rawRecordContext="UK Parliament distinguishes ministers, opposition frontbenchers and backbenchers, and explains that MPs who are not ministers or spokespeople are backbenchers."
            sourceName={sources.partySystem.name}
            sourceUrl={sources.partySystem.url}
          />
        </div>
      </section>

      <section
        aria-labelledby="find-heading"
        className="mt-12 rounded-lg border border-[var(--border)] bg-[var(--surface)] p-6"
      >
        <div className="flex items-start gap-3">
          <MapPin aria-hidden="true" className="mt-1 shrink-0 text-[var(--accent)]" size={24} />
          <div>
            <h2 className="font-serif text-2xl font-semibold" id="find-heading">
              Find the representation that applies to you
            </h2>
            <p className="mt-3 max-w-2xl text-sm leading-6 text-[var(--muted)]">
              My Area checks your postcode against public constituency data, then asks the live UK
              Parliament member service for the current Commons MP. Plain Politics does not store
              the postcode you enter.
            </p>
            <Link
              className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-[var(--accent)]"
              href="/my-area"
            >
              Find my constituency and MP
              <ArrowRight aria-hidden="true" size={16} />
            </Link>
          </div>
        </div>
      </section>

      <section aria-labelledby="terms-heading" className="mt-12">
        <h2 className="font-serif text-2xl font-semibold" id="terms-heading">
          Related glossary terms
        </h2>
        <div className="mt-4 flex flex-wrap gap-3">
          {relatedTerms.map((term) => (
            <Link
              className="rounded-md border border-[var(--border)] px-3 py-2 text-sm font-semibold transition hover:border-[var(--accent)]"
              href={`/glossary/${term.slug}`}
              key={term.slug}
            >
              {term.label}
            </Link>
          ))}
        </div>
      </section>

      <section aria-labelledby="next-heading" className="mt-12">
        <div className="flex items-start gap-3">
          <Scale aria-hidden="true" className="mt-1 text-[var(--accent)]" size={24} />
          <div>
            <h2 className="font-serif text-3xl font-semibold" id="next-heading">
              Where next?
            </h2>
            <p className="mt-2 text-sm leading-6 text-[var(--muted)]">
              Find your own MP, inspect the Commons record, or follow the next part of the basics
              path: how Parliament considers a proposed law.
            </p>
          </div>
        </div>

        <div className="mt-6 grid gap-4 md:grid-cols-3">
          {nextSteps.map((step) => {
            const Icon = step.icon;

            return (
              <Link
                className="group rounded-lg border border-[var(--border)] bg-[var(--surface)] p-5 transition hover:border-[var(--record-blue)]"
                href={step.href}
                key={step.href}
              >
                <Icon aria-hidden="true" className="text-[var(--accent)]" size={22} />
                <h3 className="mt-4 font-serif text-xl font-semibold">{step.label}</h3>
                <p className="mt-2 text-sm leading-6 text-[var(--muted)]">{step.description}</p>
                <span className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-[var(--record-blue)]">
                  Continue
                  <ArrowRight
                    aria-hidden="true"
                    className="transition group-hover:translate-x-0.5"
                    size={15}
                  />
                </span>
              </Link>
            );
          })}
        </div>

        <p className="mt-6 text-sm leading-6 text-[var(--muted)]">
          Need the short map again?{" "}
          <Link className="font-semibold text-[var(--accent)]" href="/how-politics-works">
            Return to How UK politics works
          </Link>
          .
        </p>
      </section>

      <section
        aria-labelledby="sources-heading"
        className="mt-12 rounded-lg border border-[var(--border)] bg-[var(--surface)] p-5"
      >
        <div className="flex items-start gap-3">
          <Users aria-hidden="true" className="mt-1 text-[var(--accent)]" size={22} />
          <div className="min-w-0">
            <h2 className="text-xl font-semibold" id="sources-heading">
              Sources for this explainer
            </h2>
            <SourceLinkList sources={pageSources} />
          </div>
        </div>
      </section>
    </main>
  );
}
