import React from "react";
import { motion } from "motion/react";
import { ArrowRight, Check, Inbox } from "lucide-react";
import type { ProductDefinition } from "../../data/products";
import { cn } from "../../lib/cn";
import { EASE } from "../../lib/motion";

/* Animated UI snippets for product feature rows. Decorative (aria-hidden):
   the feature's heading and text carry the meaning. */

const enter = (i: number) => ({
  initial: { opacity: 0, y: 10 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.5 },
  transition: { delay: 0.1 + i * 0.22, duration: 0.45, ease: EASE },
});

function Shell({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <div
      aria-hidden
      className={cn(
        "flex min-h-[320px] flex-col justify-center gap-3 rounded-panel border border-border bg-bg-sunken/70 p-6 text-sm md:p-10",
        className,
      )}
    >
      {children}
    </div>
  );
}

const SampleTag = () => (
  <span className="self-end font-mono text-[10px] tracking-[0.14em] text-fg-subtle uppercase">Sample data</span>
);

const Row = ({ i, children, className }: { i: number; children: React.ReactNode; className?: string }) => (
  <motion.div
    {...enter(i)}
    className={cn("flex items-center gap-3 rounded-xl border border-border bg-bg-raised px-4 py-3 shadow-elev-1", className)}
  >
    {children}
  </motion.div>
);

const leadflow = [
  // Capture the first hello
  () => (
    <Shell>
      <motion.div {...enter(0)} className="rounded-xl border border-border bg-bg-raised p-4 shadow-elev-1">
        <span className="font-mono text-[10px] tracking-[0.14em] text-fg-subtle uppercase">Website form</span>
        {["Name", "Email", "Service interest"].map((f) => (
          <div key={f} className="mt-2 rounded-lg border border-border-input/60 bg-bg px-3 py-2 text-xs text-fg-subtle">
            {f}
          </div>
        ))}
      </motion.div>
      <Row i={1} className="border-accent/40">
        <Inbox size={16} className="text-accent-icon" />
        <span className="flex-1">
          <span className="block font-medium text-fg">New lead</span>
          <span className="text-xs text-fg-muted">Website redesign · source: embedded form</span>
        </span>
        <span className="rounded-full bg-spark px-2 py-0.5 font-mono text-[10px] text-spark-fg uppercase">New</span>
      </Row>
    </Shell>
  ),
  // See the next step
  () => (
    <Shell>
      <div className="grid grid-cols-5 gap-2 text-center text-[11px]">
        {[
          ["New", 3],
          ["Contacted", 2],
          ["Qualified", 1],
          ["Converted", 1],
          ["Lost", 0],
        ].map(([stage, count], i) => (
          <motion.div
            key={stage}
            {...enter(i)}
            className={cn(
              "rounded-lg border px-1 py-3",
              i === 2 ? "border-accent/50 bg-accent-tint" : "border-border bg-bg-raised",
            )}
          >
            <span className="tabular block text-lg font-semibold text-fg">{count}</span>
            <span className="text-fg-muted">{stage}</span>
          </motion.div>
        ))}
      </div>
      <Row i={5}>
        <span className="flex-1 text-fg">Moved to Qualified</span>
        <ArrowRight size={14} className="text-accent-icon" />
      </Row>
      <SampleTag />
    </Shell>
  ),
  // Build a follow-up routine
  () => (
    <Shell>
      <motion.p {...enter(0)} className="font-mono text-[10px] tracking-[0.14em] text-fg-subtle uppercase">
        Due today
      </motion.p>
      {["Send proposal follow-up", "Call back about timeline", "Share case examples"].map((task, i) => (
        <Row key={task} i={i + 1}>
          <motion.span
            initial={{ backgroundColor: "rgba(0,0,0,0)" }}
            whileInView={i < 2 ? { backgroundColor: "var(--accent)" } : undefined}
            viewport={{ once: true }}
            transition={{ delay: 0.8 + i * 0.4 }}
            className="inline-flex size-5 items-center justify-center rounded-md border border-border-strong text-accent-fg"
          >
            {i < 2 && <Check size={12} />}
          </motion.span>
          <span className={cn("flex-1", i < 2 ? "text-fg-muted line-through" : "text-fg")}>{task}</span>
        </Row>
      ))}
    </Shell>
  ),
];

const SNIPPETS: Record<string, React.ComponentType[]> = { leadflow };

/** Real screenshot, cropped differently per feature, until a product has bespoke snippets. */
function ScreenshotCrop({ product, index }: { product: ProductDefinition; index: number }) {
  const positions = ["0% 0%", "100% 30%", "30% 100%"];
  return (
    <div className="overflow-hidden rounded-panel border border-border bg-bg-sunken shadow-elev-2">
      <img
        src={product.preview.src}
        alt=""
        loading="lazy"
        decoding="async"
        width={product.preview.width}
        height={product.preview.height}
        className="aspect-[4/3] h-auto w-full scale-[1.6] object-cover"
        style={{ objectPosition: positions[index % positions.length], transformOrigin: positions[index % positions.length] }}
      />
    </div>
  );
}

export function FeatureSnippet({ product, index }: { product: ProductDefinition; index: number }) {
  const Snippet = SNIPPETS[product.id]?.[index];
  return Snippet ? <Snippet /> : <ScreenshotCrop product={product} index={index} />;
}
