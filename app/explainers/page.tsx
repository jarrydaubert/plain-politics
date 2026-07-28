import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { PageHeader } from "@/components/page-header";
import { StructuredData } from "@/components/structured-data";
import { explainers } from "@/data/explainers";
import {
  buildBreadcrumbJsonLd,
  buildWebPageJsonLd,
  createMetadata,
  getRouteMetadata
} from "@/lib/seo";

const pageMetadata = getRouteMetadata("/explainers");

export const metadata = createMetadata(pageMetadata);

export default function ExplainersPage() {
  return (
    <main className="mx-auto max-w-7xl px-6 py-10">
      <StructuredData
        data={[
          buildWebPageJsonLd(pageMetadata),
          buildBreadcrumbJsonLd([
            { name: "Home", path: "/" },
            { name: "Explainers", path: "/explainers" }
          ])
        ]}
      />
      <section className="grid gap-8 xl:grid-cols-[0.8fr_1.2fr]">
        <PageHeader
          backHref="/"
          eyebrow="Beginner guides"
          lede="Short, source-linked answers to beginner questions about UK politics and Parliament."
          title="Quick explainers"
        />
        <aside className="rounded-lg border border-[var(--border)] bg-[var(--surface)] p-5">
          <h2 className="text-lg font-semibold">Plain-English rule</h2>
          <p className="mt-2 text-sm leading-6 text-[var(--muted)]">
            Each explainer should answer one question, link to its source, and avoid guessing motive
            or political advice.
          </p>
        </aside>
      </section>

      <Link
        className="group mt-10 block rounded-lg border border-[var(--border)] bg-[var(--surface)] p-6 transition hover:border-[var(--accent)] hover:shadow-[var(--shadow-soft)]"
        href="/explainers/parliament-vs-government"
      >
        <span className="inline-flex rounded-md bg-[var(--surface-soft)] px-2.5 py-1 font-mono text-xs font-semibold text-[var(--muted)]">
          In depth
        </span>
        <h2 className="mt-4 font-serif text-2xl font-semibold">
          Parliament and Government: what&apos;s the difference?
        </h2>
        <p className="mt-2 max-w-2xl text-sm leading-6 text-[var(--muted)]">
          They are connected but not the same. See what each does, who belongs to each, and what
          manifestos, votes, Acts and implemented policy really prove.
        </p>
        <span className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-[var(--accent)]">
          Read explainer
          <ArrowRight
            aria-hidden="true"
            className="transition group-hover:translate-x-0.5"
            size={15}
          />
        </span>
      </Link>

      <Link
        className="group mt-4 block rounded-lg border border-[var(--border)] bg-[var(--surface)] p-6 transition hover:border-[var(--accent)] hover:shadow-[var(--shadow-soft)]"
        href="/explainers/elections-and-representation"
      >
        <span className="inline-flex rounded-md bg-[var(--surface-soft)] px-2.5 py-1 font-mono text-xs font-semibold text-[var(--muted)]">
          In depth
        </span>
        <h2 className="mt-4 font-serif text-2xl font-semibold">Elections and representation</h2>
        <p className="mt-2 max-w-2xl text-sm leading-6 text-[var(--muted)]">
          Follow a general-election vote from constituency and ballot to a winning MP, Commons
          seats, Government formation and the formal appointment of a Prime Minister.
        </p>
        <span className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-[var(--accent)]">
          Read explainer
          <ArrowRight
            aria-hidden="true"
            className="transition group-hover:translate-x-0.5"
            size={15}
          />
        </span>
      </Link>

      <section className="mt-6 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {explainers.map((explainer) => (
          <Link
            className="group rounded-lg border border-[var(--border)] bg-[var(--surface)] p-5 transition hover:border-[var(--accent)] hover:shadow-[var(--shadow-soft)]"
            href={`/explainers/${explainer.slug}`}
            key={explainer.slug}
          >
            <span className="inline-flex rounded-md bg-[var(--surface-soft)] px-2.5 py-1 font-mono text-xs font-semibold text-[var(--muted)]">
              {explainer.readTime}
            </span>
            <h2 className="mt-4 text-xl font-semibold">{explainer.title}</h2>
            <p className="mt-2 text-sm leading-6 text-[var(--muted)]">{explainer.description}</p>
            <span className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-[var(--accent)]">
              Read explainer
              <ArrowRight
                aria-hidden="true"
                className="transition group-hover:translate-x-0.5"
                size={15}
              />
            </span>
          </Link>
        ))}
      </section>
    </main>
  );
}
