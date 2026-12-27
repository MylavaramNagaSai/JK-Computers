import type { Metadata } from "next";
import { SERVICE_PAGES, SERVICE_SLUG_ALIASES } from "@/data/subPagesData";
import ServicePageClient from "@/components/modules/services/ServicePageClient";

function resolveService(slug: string) {
  const canonical = SERVICE_SLUG_ALIASES[slug.toLowerCase()] ?? "laptop-repair";
  return SERVICE_PAGES[canonical] ?? SERVICE_PAGES["laptop-repair"];
}

export async function generateStaticParams() {
  return Object.keys(SERVICE_SLUG_ALIASES).map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = resolveService(slug);
  return {
    title: `${service.breadcrumb} | JK Computers Nellore`,
    description: service.description,
  };
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = resolveService(slug);
  return <ServicePageClient service={service} />;
}
