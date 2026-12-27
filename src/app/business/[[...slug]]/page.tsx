import type { Metadata } from "next";
import { SERVICE_PAGES } from "@/data/subPagesData";
import ServicePageClient from "@/components/modules/services/ServicePageClient";

function resolveBusinessService(slugParts?: string[]) {
  const joined = (slugParts ?? []).join("/").toLowerCase();
  if (
    joined.includes("net") ||
    joined.includes("cctv") ||
    joined.includes("wifi") ||
    joined.includes("omada")
  ) {
    return SERVICE_PAGES["networking"];
  }
  return SERVICE_PAGES["it-amc"];
}

export async function generateStaticParams() {
  return [
    { slug: [] },
    { slug: ["it-amc"] },
    { slug: ["amc"] },
    { slug: ["networking"] },
    { slug: ["cctv"] },
    { slug: ["bulk-supply"] },
  ];
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug?: string[] }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const svc = resolveBusinessService(slug);
  return {
    title: `${svc.breadcrumb} | JK Computers Nellore`,
    description: svc.description,
  };
}

export default async function BusinessPage({
  params,
}: {
  params: Promise<{ slug?: string[] }>;
}) {
  const { slug } = await params;
  return <ServicePageClient service={resolveBusinessService(slug)} />;
}
