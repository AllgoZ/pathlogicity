import type { Homepage } from "@/lib/content";
import Image from "next/image";
import { AssetSlot } from "@/components/ui/AssetSlot";
import { ArrowLink } from "@/components/ui/Button";
import { Metric } from "@/components/ui/Metric";
import { Reveal, RevealLines } from "@/components/ui/Reveal";
import { PathVerticals } from "./PathVerticals";

/** §05 — PATH Group: legacy-led chapter. A photograph with the group's figures, then the verticals. (The About PATH block was removed on the client's request.) */
export function PathGroup({ data, standalone = false, legacy = true }: { data: Homepage["pathGroup"]; standalone?: boolean; legacy?: boolean }) {
  return (
    <section id="path-group" data-stage="believe" aria-labelledby="pg-title" className="relative bg-stone section-pad">
      <div className="shell">
        <Image src={data.logo.src} alt={data.logo.alt} width={data.logo.width} height={data.logo.height} sizes="(min-width: 640px) 440px, 90vw" className="h-auto w-full max-w-[440px]" />
        <h2 id="pg-title" className="mt-5">
          <RevealLines as="span" lines={[data.headline.from]} className="t-l block font-normal text-steel-500 [&_[data-line]]:font-normal" />
          <RevealLines as="span" lines={data.headline.to} className="t-xl mt-1 block text-ink" />
        </h2>
      </div>

      {/* Infrastructure photography with the group's numbers on a glass strip */}
      <div id="highlight" className="shell mt-12 lg:mt-16">
        <div className="relative overflow-hidden rounded-[2px] shadow-[var(--shadow-card)]">
          <AssetSlot slot={data.photo.slot} spec={data.photo.spec} ratio="21/9" id="05" variant={3} className="min-h-[260px] w-full lg:min-h-[500px]" label={data.photo.alt} src={data.photo.src} focus="center 68%" sizes="(min-width: 1600px) 1600px, 100vw" />
          {data.photo.credit ? <p className="t-micro absolute right-3 top-3 z-10 bg-midnight/70 px-2.5 py-1 text-paper backdrop-blur-md">{data.photo.credit}</p> : null}
          <div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 hidden h-2/3 bg-gradient-to-t from-ink/55 via-ink/10 to-transparent lg:block" />
          <Reveal
            className="grid grid-cols-2 bg-paper text-ink lg:absolute lg:inset-x-6 lg:bottom-6 lg:grid-cols-4 lg:rounded-[2px] lg:bg-paper/92 lg:shadow-[var(--shadow-card)] lg:backdrop-blur-xl"
            stagger={0.1}
          >
            {data.metrics.map((m, i) => (
              <div key={m.unit} className={`px-5 py-7 lg:px-8 lg:py-8 ${i % 2 === 1 ? "border-l border-ink/10" : ""} ${i > 1 ? "border-t border-ink/10 lg:border-t-0" : ""} ${i === 2 ? "lg:border-l" : ""}`}>
                <Metric data={m} size="l" valueClassName="text-indigo-700" />
              </div>
            ))}
          </Reveal>
        </div>
      </div>

      {/* `legacy` = also show PATH Legacy (the verticals) here; the homepage shows it as its own section further up (`PathLegacy`) */}
      <div className={`shell ${legacy ? "mt-20 lg:mt-28" : "mt-12 lg:mt-16"}`}>
        {legacy ? <PathVerticals items={data.verticals} /> : null}
        {standalone ? null : (
          <div className={`flex justify-end ${legacy ? "mt-12" : ""}`}>
            <ArrowLink href="/path-group">Know more about PATH</ArrowLink>
          </div>
        )}
      </div>
    </section>
  );
}
