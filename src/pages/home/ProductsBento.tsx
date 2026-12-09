import React from "react";
import { ArrowUpRight } from "lucide-react";
import { products, type ProductDefinition } from "../../data/products";
import {
  Badge,
  Button,
  Card,
  GlowOrb,
  GridBackground,
  SectionHeader,
  Stagger,
  StaggerItem,
  ThemeScope,
} from "../../components/ui";
import { cn } from "../../lib/cn";

function Screenshot({ product, className }: { product: ProductDefinition; className?: string }) {
  return (
    <div
      className={cn(
        "overflow-hidden rounded-t-xl border border-b-0 border-border bg-bg-sunken shadow-elev-2 transition-transform duration-500 ease-brand group-hover:-translate-y-1.5",
        className,
      )}
    >
      <img
        src={product.preview.src}
                    srcSet={product.preview.srcSet}
                    sizes="(min-width: 1024px) 840px, 100vw"
        alt={product.preview.alt}
        width={product.preview.width}
        height={product.preview.height}
        loading="lazy"
        decoding="async"
        className="block h-auto w-full"
      />
    </div>
  );
}

export function ProductsBento() {
  return (
    <ThemeScope theme="dark" as="section" aria-labelledby="our-products" className="relative isolate overflow-hidden">
      <GridBackground fade="bottom" noise />
      <GlowOrb color="teal" size={700} className="-top-80 -left-40" />
      <div className="wrap-wide section-y">
        <SectionHeader
          id="our-products"
          index="02"
          eyebrow="Our own products"
          title={
            <>
              We don’t just build for others.
              <br />
              We build what we believe in.
            </>
          }
          action={
            <Button variant="link" to="/products" iconRight>
              Our products
            </Button>
          }
          align="split"
        />

        <Stagger className="mt-16 grid gap-5">
          {products.map((p) => (
            <StaggerItem key={p.id}>
              <Card
                as="article"
                size="panel"
                padded={false}
                interactive
                className="group relative flex h-full flex-col overflow-hidden lg:grid lg:grid-cols-[1fr_1.35fr] lg:items-end"
              >
                <div className="p-8 md:p-10 lg:self-center">
                  <div className="flex flex-wrap items-center gap-3">
                    <span className="font-mono text-eyebrow text-fg-subtle uppercase">
                      Built by Promptly · {p.category}
                    </span>
                    {p.embeddableDemo ? <Badge variant="live">Live demo</Badge> : <Badge variant="teal">Available</Badge>}
                  </div>
                  <h3 className="mt-5 text-[clamp(2rem,4vw,3rem)] leading-none font-semibold tracking-[-0.035em] text-fg">
                    {p.name}
                  </h3>
                  <p className="mt-4 text-h3 text-fg">{p.description}</p>
                  <p className="mt-3 max-w-lg text-fg-muted">{p.detail}</p>
                  <div className="mt-8 flex flex-wrap gap-3">
                    <Button to={p.path} iconRight>
                      Meet {p.name}
                    </Button>
                    <Button href={p.url} variant="secondary" iconRight={<ArrowUpRight size={16} />}>
                      {p.embeddableDemo ? "Try the live demo" : "Visit website"}
                    </Button>
                  </div>
                  {p.caseStudy && (
                    <Button to={`${p.path}#case-study`} variant="link" iconRight className="mt-6">
                      Read the case study
                    </Button>
                  )}
                </div>
                <div className="mt-auto px-8 md:px-10 lg:pt-10 lg:pl-0">
                  <Screenshot product={p} />
                </div>
              </Card>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </ThemeScope>
  );
}
