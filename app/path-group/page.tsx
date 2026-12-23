import type { Metadata } from "next";
import { getHomepage } from "@/lib/content";
import { PageHero } from "@/components/layout/PageHero";
import { PathGroup } from "@/components/path-group/PathGroup";

export const metadata: Metadata = {
  title: "About PATH",
  description: "The infrastructure experience behind Path Logicity: from building India's infrastructure to connecting its supply chains.",
};

export default function PathGroupPage() {
  const home = getHomepage();
  return (
    <div data-inner>
      <PageHero kicker="About PATH" lines={["The Group Behind", "*Path Logicity*"]} intro="The experience and credibility behind India's largest multimodal logistics hub." links={home.pathGroup.onPage} />
      <PathGroup data={home.pathGroup} standalone />
    </div>
  );
}
