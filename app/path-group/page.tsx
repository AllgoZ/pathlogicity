import type { Metadata } from "next";
import { getHomepage } from "@/lib/content";
import { PageHero } from "@/components/layout/PageHero";
import { PathGroup } from "@/components/path-group/PathGroup";

export const metadata: Metadata = {
  title: "PATH Group",
  description: "The infrastructure experience behind Path Logicity: from building India's infrastructure to connecting its supply chains.",
};

export default function PathGroupPage() {
  const home = getHomepage();
  return (
    <div data-inner>
      <PageHero kicker="PATH Group" lines={["The Group Behind *Path Logicity*"]} intro={home.pathGroup.intro} wide />
      <PathGroup data={home.pathGroup} standalone />
    </div>
  );
}
