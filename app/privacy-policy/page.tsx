import type { Metadata } from "next";
import { getPrivacy } from "@/lib/content";
import { PageHero } from "@/components/layout/PageHero";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "What Path Logicity collects through its enquiry form, how it is used and how to have it corrected or deleted.",
};

export default function PrivacyPolicyPage() {
  const privacy = getPrivacy();
  return (
    <div data-inner>
      <PageHero kicker="Privacy Policy" lines={["Privacy", "*Policy*"]} intro="How Path Logicity handles the details you send through the enquiry form." />
      <section aria-label="Privacy policy" className="bg-porcelain section-pad">
        <div className="shell grid-12">
          <div className="col-span-4 sm:col-span-8 lg:col-span-8">
            {privacy.sections.map((s) => (
              <div key={s.heading} className="border-t border-ink/15 py-8">
                <h2 className="t-m text-ink">{s.heading}</h2>
                <p className="mt-3 max-w-[64ch] text-[1.0625rem] leading-relaxed text-steel-700">{s.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
