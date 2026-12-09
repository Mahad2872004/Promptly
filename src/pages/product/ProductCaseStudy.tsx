import React from "react";
import { ArrowUpRight, Check, MessageSquare } from "lucide-react";
import {
  Badge,
  Button,
  Card,
  Eyebrow,
  Reveal,
  SectionHeader,
  Stagger,
  StaggerItem,
  Stat,
} from "../../components/ui";
import type { ProductDefinition } from "../../data/products";

const pad = (n: number) => String(n).padStart(2, "0");

function CheckList({ items, className }: { items: string[]; className?: string }) {
  return (
    <ul className={className}>
      {items.map((item) => (
        <li key={item} className="flex gap-3 text-fg-muted">
          <span
            aria-hidden
            className="mt-0.5 inline-flex size-5 shrink-0 items-center justify-center rounded-full bg-accent-tint text-accent-text"
          >
            <Check size={12} strokeWidth={3} />
          </span>
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

/** How we built one of our own products. Renders nothing without `caseStudy`. */
export function ProductCaseStudy({ product: p }: { product: ProductDefinition }) {
  const cs = p.caseStudy;
  if (!cs) return null;

  return (
    <>
      {/* Overview: summary, key facts, figures */}
      <section
        id="case-study"
        className="scroll-mt-20 border-t border-border bg-bg-sunken/40 section-y"
        aria-labelledby="case-study-title"
      >
        <div className="wrap">
          <SectionHeader
            id="case-study-title"
            eyebrow="Case study"
            marker="dash"
            title={`How we built ${p.name}.`}
            lead={cs.summary}
            align="split"
          />
          <Reveal>
            <dl className="mt-14 grid gap-px overflow-hidden rounded-card border border-border bg-border sm:grid-cols-2 lg:grid-cols-4">
              {cs.facts.map((f) => (
                <div key={f.label} className="bg-bg-raised p-6">
                  <dt className="font-mono text-eyebrow text-fg-subtle uppercase">{f.label}</dt>
                  <dd className="mt-2 font-medium text-fg">{f.value}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
          <Stagger className="mt-16 grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-4">
            {cs.stats.map((s, i) => (
              <StaggerItem key={s.label} className="border-t border-border pt-6">
                <Stat value={s.value} suffix={s.suffix} label={s.label} emphasis={i === 0} />
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      {/* The brief and how we approached it */}
      <section className="border-t border-border section-y" aria-labelledby="case-brief">
        <div className="wrap">
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
            <Reveal className="lg:col-span-5">
              <Eyebrow marker="dash">The brief</Eyebrow>
              <h3 id="case-brief" className="mt-4 text-[clamp(1.75rem,3vw,2.5rem)] leading-tight font-semibold tracking-[-0.025em] text-fg">
                Close the gaps where work gets lost.
              </h3>
            </Reveal>
            <Reveal delay={0.1} className="lg:col-span-7">
              <p className="text-lg text-fg">{cs.brief.text}</p>
              <p className="mt-8 font-mono text-eyebrow text-fg-subtle uppercase">LeadFlow had to</p>
              <CheckList items={cs.brief.goals} className="mt-4 grid gap-3 sm:grid-cols-2 sm:gap-x-8" />
            </Reveal>
          </div>

          <Reveal className="mt-20 md:mt-24">
            <Eyebrow marker="dash">Our approach</Eyebrow>
            <h3 className="mt-4 text-[clamp(1.75rem,3vw,2.5rem)] leading-tight font-semibold tracking-[-0.025em] text-fg">
              Four rules we built by.
            </h3>
          </Reveal>
          <Stagger as="ul" className="mt-10 grid gap-5 md:grid-cols-2">
            {cs.principles.map((pr, i) => (
              <StaggerItem as="li" key={pr.title} className="h-full">
                <Card className="h-full">
                  <span className="font-mono text-xs text-accent-text">{pad(i + 1)}</span>
                  <h4 className="mt-4 text-h3 text-fg">{pr.title}</h4>
                  <p className="mt-3 text-fg-muted">{pr.text}</p>
                </Card>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      {/* Build timeline */}
      <section className="border-t border-border bg-bg-sunken/40 section-y" aria-labelledby="case-timeline">
        <div className="wrap grid gap-12 lg:grid-cols-12 lg:gap-16">
          <Reveal className="lg:col-span-4">
            <div className="lg:sticky lg:top-28">
              <Eyebrow marker="dash">The build</Eyebrow>
              <h3 id="case-timeline" className="mt-4 text-[clamp(1.75rem,3vw,2.5rem)] leading-tight font-semibold tracking-[-0.025em] text-fg">
                From a lead list to a workflow engine.
              </h3>
              <p className="mt-4 text-fg-muted">
                Each milestone added one part of the journey and kept everything before it working.
              </p>
            </div>
          </Reveal>
          <ol className="relative border-l border-border pl-8 lg:col-span-8">
            {cs.timeline.map((t, i) => (
              <Reveal as="li" key={t.title} delay={0.05 * i} className="relative pb-12 last:pb-0">
                <span
                  aria-hidden
                  className="absolute top-1 -left-[calc(2rem+6px)] size-[11px] rounded-full border-2 border-accent bg-bg"
                />
                <div className="flex flex-wrap items-center gap-3">
                  <span className="font-mono text-xs text-fg-subtle">{t.dates}</span>
                  <Badge variant="teal">{t.milestones}</Badge>
                </div>
                <h4 className="mt-3 text-h3 text-fg">{t.title}</h4>
                <p className="mt-2 max-w-2xl text-fg-muted">{t.text}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* Stack, testing and where it stands */}
      <section className="border-t border-border section-y" aria-labelledby="case-stack">
        <div className="wrap">
          <div className="grid gap-5 lg:grid-cols-2">
            <Reveal className="h-full">
              <Card size="panel" className="h-full">
                <Eyebrow>Built with</Eyebrow>
                <h3 id="case-stack" className="mt-4 text-h3 text-fg">
                  A small, dependable stack.
                </h3>
                <dl className="mt-8 space-y-6">
                  {cs.stack.map((g) => (
                    <div key={g.group}>
                      <dt className="font-mono text-eyebrow text-fg-subtle uppercase">{g.group}</dt>
                      <dd className="mt-3 flex flex-wrap gap-2">
                        {g.items.map((item) => (
                          <span
                            key={item}
                            className="rounded-full border border-border bg-bg-sunken px-3 py-1 text-sm text-fg"
                          >
                            {item}
                          </span>
                        ))}
                      </dd>
                    </div>
                  ))}
                </dl>
              </Card>
            </Reveal>
            <Reveal delay={0.1} className="h-full">
              <Card size="panel" className="h-full">
                <Eyebrow>Quality</Eyebrow>
                <h3 className="mt-4 text-h3 text-fg">Tested at every milestone.</h3>
                <p className="mt-3 text-fg-muted">{cs.quality.text}</p>
                <CheckList items={cs.quality.points} className="mt-8 space-y-4" />
              </Card>
            </Reveal>
          </div>

          <Reveal className="mt-5">
            <Card size="panel" className="grid gap-10 lg:grid-cols-12 lg:gap-12">
              <div className="lg:col-span-5">
                <Eyebrow marker="dash">Where it stands</Eyebrow>
                <h3 className="mt-4 text-[clamp(1.75rem,3vw,2.5rem)] leading-tight font-semibold tracking-[-0.025em] text-fg">
                  {p.status}.
                </h3>
                <p className="mt-4 text-fg-muted">{cs.outcome.text}</p>
              </div>
              <div className="lg:col-span-7">
                <CheckList items={cs.outcome.points} className="space-y-4" />
                <div className="mt-8 flex flex-wrap gap-3">
                  <Button href={p.url} iconRight={<ArrowUpRight size={16} />}>
                    Open {p.name}
                  </Button>
                  <Button
                    to={`/contact?product=${p.id}`}
                    variant="secondary"
                    iconLeft={<MessageSquare size={16} />}
                  >
                    Talk to us
                  </Button>
                </div>
              </div>
            </Card>
          </Reveal>
        </div>
      </section>
    </>
  );
}
