import type { Metadata } from "next";
import { DELL_TABS, resolveDellSection } from "@/data/dellPagesData";
import DellExclusiveClient from "@/components/modules/dell/DellExclusiveClient";

export async function generateStaticParams() {
  return [
    { slug: [] },
    { slug: ["showcase"] },
    { slug: ["laptops"] },
    { slug: ["products"] },
    { slug: ["desktops"] },
    { slug: ["accessories"] },
    { slug: ["oem-accessories"] },
    { slug: ["offers"] },
    { slug: ["outlet"] },
    { slug: ["madras-bus-stand"] },
  ];
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug?: string[] }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const section = resolveDellSection(slug);
  const meta = DELL_TABS.find((t) => t.key === section) ?? DELL_TABS[0];

  return {
    title: `${meta.label} | Dell Exclusive Store Nellore — JK Computers`,
    description: meta.description,
  };
}

export default async function DellExclusivePage({
  params,
}: {
  params: Promise<{ slug?: string[] }>;
}) {
  const { slug } = await params;
  const activeSection = resolveDellSection(slug);

  return <DellExclusiveClient activeSection={activeSection} />;
}
