import Image from "next/image";
import type { Homepage } from "@/lib/content";
import type { Destination, Partner } from "@/lib/content/types";
import { ArrowLink } from "@/components/ui/Button";
import { Flow } from "@/components/ui/Flow";
import { Metric } from "@/components/ui/Metric";
import { EcosystemBuilder } from "./EcosystemBuilder";
import { GatiShaktiMap } from "./GatiShaktiMap";
import { PartnerLogos } from "@/components/ui/PartnerLogos";
import { Reveal, RevealLines } from "@/components/ui/Reveal";

/** §07b — PM Gati Shakti: the national programme, a typographic equation, and the authorities behind it. Light, with brand-colour numerals. */
export function GatiShaktiBand({ data, partners, destinations }: { data: Homepage["gatiShakti"]; partners: Partner[]; destinations: Destination[] }) {
  return (
    <section id="pm-gati-shakti" data-stage="understand" aria-labelledby="gs-title" className="relative overflow-hidden bg-stone text-ink section-pad">
      <div aria-hidden className="pinwheel-stripe absolute inset-x-0 top-0 h-[3px]" />
      <div className="shell">
        <div className="grid-12 gap-y-6">
          <div className="col-span-4 sm:col-span-8 lg:col-span-7">
            <p className="t-label flex items-center gap-2.5 text-ink">
              <span aria-hidden className="text-indigo-700">•</span> PM Gati Shakti
            </p>
            <RevealLines id="gs-title" lines={data.headline} className="t-xl mt-5 text-ink" />
          </div>
          <div className="col-span-4 self-end sm:col-span-8 lg:col-span-4 lg:col-start-9">
            <Image src={data.logo.src} alt={data.logo.alt} width={data.logo.width} height={data.logo.height} sizes="220px" className="h-auto w-[220px] mix-blend-multiply" />
            <p className="t-body-l mt-5 text-steel-700">{data.tagline}</p>
          </div>
        </div>

        {/* National programme in numbers (pathlogicity.com) beside the network it describes */}
        <div className="mt-16 grid items-center gap-12 border-t border-ink/10 pt-10 lg:mt-20 lg:grid-cols-12 lg:gap-16 lg:pt-14">
          <Reveal className="grid gap-10 lg:col-span-5">
            {data.facts.map((f, i) => (
              <Metric key={f.unit} data={f} size="l" valueClassName={i === 0 ? "text-indigo-700" : "text-blue-500"} />
            ))}
            <div className="border-l-[3px] border-yellow-400 pl-5">
              <p className="text-[clamp(1.125rem,1.4vw,1.375rem)] font-semibold leading-snug text-ink">{data.mmlp}</p>
              <ArrowLink href="/logicity-advantage#pm-gati-shakti" className="mt-2">
                PM Gati Shakti
              </ArrowLink>
            </div>
          </Reveal>
          <div className="lg:col-span-7">
            <GatiShaktiMap destinations={destinations} mmlps={data.mmlps} />
          </div>
        </div>

        {/* ROAD + RAIL + WAREHOUSING + COMMERCIAL + ICD = ONE ECOSYSTEM, built by the visitor (round 11) */}
        <EcosystemBuilder parts={data.equation} />

        {/* Contributing to India's growth story */}
        <p className="t-label mt-16 text-ink lg:mt-20">Contributing to India&apos;s growth story</p>
        {/* each point lights in turn, and under a mouse */}
        <Flow step={1600}>
          <Reveal as="ol" className="mt-4 grid gap-x-[var(--gutter)] sm:grid-cols-2 lg:grid-cols-3">
            {data.points.map((p) => (
              <li key={p} data-flow className="group relative flex gap-4 border-t border-ink/10 py-5">
                <span aria-hidden className="absolute -top-px left-0 h-[3px] w-full origin-left scale-x-0 bg-yellow-400 transition-transform duration-700 ease-[var(--ease-out-expo)] group-hover:scale-x-100 group-data-[lit=true]:scale-x-100" />
                <span aria-hidden className="t-micro tnum pt-1 text-indigo-700">•</span>
                <p className="text-[1rem] leading-relaxed text-steel-700 transition-colors duration-300 group-hover:text-ink group-data-[lit=true]:text-ink">{p}</p>
              </li>
            ))}
          </Reveal>
        </Flow>

        <Reveal className="mt-10 border-l-[3px] border-yellow-400 pl-6 lg:mt-14">
          <p className="t-label text-indigo-700">The impact</p>
          <p className="mt-2 text-[clamp(1.25rem,1.9vw,1.75rem)] font-semibold leading-snug tracking-[-0.01em] text-ink">{data.impact}</p>
        </Reveal>

        {/* Authorities + certification — the logos from the client's site */}
        <div className="mt-16 lg:mt-24">
          <p className="t-label text-steel-700">In association with</p>
          <PartnerLogos partners={partners} marquee className="mt-5" />
        </div>
      </div>
    </section>
  );
}
