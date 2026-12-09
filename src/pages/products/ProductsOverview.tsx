import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight, ArrowUpRight, Check } from "lucide-react";
import {
  Badge,
  Button,
  DeviceFrame,
  Eyebrow,
  GlowOrb,
  GridBackground,
  LineReveal,
  Reveal,
  Rise,
  SectionHeader,
} from "../../components/ui";
import { ClosingCTA } from "../../components/site/ClosingCTA";
import { products } from "../../data/products";
import { cn } from "../../lib/cn";

export default function ProductsOverview() {
  return (
    <>
      <section className="relative isolate overflow-hidden pt-28 pb-20 md:pt-36 md:pb-28">
        <GridBackground fade="radial" noise />
        <GlowOrb color="teal" size={820} className="top-[40%] left-[30%] -translate-x-1/2" />
        <GlowOrb color="orange" size={420} className="top-[55%] right-[10%] [--orb-strength:0.14]" />
        <div className="wrap flex flex-col items-center text-center">
          <Rise>
            <Eyebrow>Our products</Eyebrow>
          </Rise>
          <h1 className="mt-6 text-display text-fg">
            <LineReveal lines={["Products we build", <>and run<span className="text-spark">.</span></>]} />
          </h1>
          <Rise delay={0.3}>
            <p className="mt-6 max-w-2xl text-lead text-fg-muted">
              Explore the software we build and the problem it addresses.
            </p>
          </Rise>
        </div>
      </section>

      <section className="section-y border-t border-border" aria-labelledby="portfolio">
        <div className="wrap">
          <SectionHeader
            id="portfolio"
            index="01"
            eyebrow="The portfolio"
            title="Built around an everyday problem."
            align="split"
            lead="A working application you can explore today."
          />
          <div className="mt-16 space-y-24 md:space-y-32">
            {products.map((p, i) => (
              <article key={p.id} id={p.id} className="grid scroll-mt-24 items-center gap-10 lg:grid-cols-2 lg:gap-16">
                <Reveal className={cn(i % 2 === 1 && "lg:order-2")}>
                  <div className="flex flex-wrap items-center gap-3">
                    <span className="font-mono text-eyebrow text-fg-subtle uppercase">{p.category}</span>
                    {p.embeddableDemo ? <Badge variant="live">Live demo</Badge> : <Badge variant="teal">Available</Badge>}
                  </div>
                  <h3 className="mt-4 text-[clamp(2rem,3.6vw,3rem)] leading-none font-semibold tracking-[-0.035em] text-fg">
                    {p.name}
                  </h3>
                  <p className="mt-3 text-h3 font-medium text-fg-muted">{p.description}</p>
                  <ul className="mt-8 space-y-3">
                    {p.features.map((f) => (
                      <li key={f.title} className="flex items-start gap-3">
                        <span className="mt-0.5 inline-flex size-5 shrink-0 items-center justify-center rounded-full bg-accent-tint text-accent-icon">
                          <Check size={12} />
                        </span>
                        <span>
                          <span className="font-medium text-fg">{f.title}</span>
                          <span className="block text-sm text-fg-muted">{f.text}</span>
                        </span>
                      </li>
                    ))}
                  </ul>
                  <div className="mt-10 flex flex-wrap gap-3">
                    <Button to={p.path} iconRight>
                      Explore {p.name}
                    </Button>
                    <Button href={p.url} variant="secondary" iconRight={<ArrowUpRight size={16} />}>
                      Visit website
                    </Button>
                  </div>
                </Reveal>
                <Reveal delay={0.1}>
                  <Link to={p.path} aria-label={`Explore ${p.name}`} className="group block rounded-panel">
                    <DeviceFrame url={new URL(p.url).host} className="transition-transform duration-500 ease-brand group-hover:-translate-y-1">
                      <img
                        src={p.preview.src}
                    srcSet={p.preview.srcSet}
                    sizes="(min-width: 1024px) 600px, 100vw"
                        alt={p.preview.alt}
                        width={p.preview.width}
                        height={p.preview.height}
                        loading="lazy"
                        decoding="async"
                        className="block h-auto w-full"
                      />
                    </DeviceFrame>
                  </Link>
                  <p className="mt-3 text-center text-xs text-fg-subtle">{p.preview.caption}</p>
                </Reveal>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-border bg-bg-sunken/40 py-16 md:py-20">
        <Reveal className="wrap flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <div>
            <Eyebrow index="02" marker="none">
              Same standards, your product
            </Eyebrow>
            <p className="mt-4 max-w-2xl text-h3 text-fg">
              Built with the same standards we bring to client work — and the other way around.
            </p>
          </div>
          <Button to="/services" variant="secondary" iconRight={<ArrowRight size={16} />}>
            Explore our services
          </Button>
        </Reveal>
      </section>

      <ClosingCTA
        tone="spark"
        eyebrow="Built by Promptly"
        title="Want this built around your business?"
        lead="Tell us which workflow you want to own. We’ll shape the software around it."
      />
    </>
  );
}
