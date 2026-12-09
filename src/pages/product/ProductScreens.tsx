import React from "react";
import {
  DeviceFrame,
  Reveal,
  SectionHeader,
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from "../../components/ui";
import type { ProductDefinition } from "../../data/products";

const pad = (n: number) => String(n).padStart(2, "0");

/** Tabbed tour of a product's real screens. Renders nothing without `screens`. */
export function ProductScreens({ product: p }: { product: ProductDefinition }) {
  const screens = p.screens;
  if (!screens?.length) return null;
  const host = new URL(p.url).host;

  return (
    <section
      id="preview"
      className="scroll-mt-20 border-t border-border section-y"
      aria-labelledby="preview-title"
    >
      <div className="wrap-wide">
        <SectionHeader
          id="preview-title"
          eyebrow="Preview"
          marker="dash"
          title={`A look inside ${p.name}.`}
          lead={`${screens.length} screens from the working product, from the first lead to an automated workflow.`}
          align="split"
        />
        <Reveal className="mt-12 md:mt-14">
          <Tabs defaultValue={screens[0].id}>
            <TabsList label={`${p.name} screens`}>
              {screens.map((s) => (
                <TabsTrigger key={s.id} value={s.id}>
                  {s.label}
                </TabsTrigger>
              ))}
            </TabsList>
            {screens.map((s, i) => (
              <TabsContent key={s.id} value={s.id} className="pt-10 focus-visible:outline-none">
                <div className="grid gap-8 lg:grid-cols-12 lg:items-center lg:gap-12">
                  <div className="lg:col-span-4">
                    <span className="font-mono text-xs text-accent-text">
                      {pad(i + 1)} / {pad(screens.length)}
                    </span>
                    <h3 className="mt-4 text-[clamp(1.5rem,2.4vw,2rem)] leading-tight font-semibold tracking-[-0.025em] text-fg">
                      {s.title}
                    </h3>
                    <p className="mt-4 max-w-md text-lg text-fg-muted">{s.text}</p>
                  </div>
                  <div className="lg:col-span-8">
                    <DeviceFrame url={`${host}${s.path ?? ""}`} className="shadow-elev-2">
                      <img
                        src={s.src}
                        srcSet={s.srcSet}
                        sizes="(min-width: 1320px) 860px, (min-width: 1024px) 66vw, 100vw"
                        alt={s.alt}
                        width={s.width}
                        height={s.height}
                        loading="lazy"
                        decoding="async"
                        className="block h-auto w-full"
                      />
                    </DeviceFrame>
                  </div>
                </div>
              </TabsContent>
            ))}
          </Tabs>
          <p className="mt-8 text-sm text-fg-subtle">
            Captured from {p.name} with fictional sample data. No real contacts or clients are shown.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
