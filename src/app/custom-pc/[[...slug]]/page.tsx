import type { Metadata } from "next";
import CustomPcClient, {
  type CustomPcView,
} from "@/components/modules/custom-pc/CustomPcClient";

function resolveCustomPcView(slugParts?: string[]): CustomPcView {
  const joined = (slugParts ?? []).join("/").toLowerCase();
  if (joined.includes("build") || joined.includes("config")) return "builder";
  if (joined.includes("gam") || joined.includes("rtx")) return "gaming";
  if (joined.includes("work") || joined.includes("studio") || joined.includes("ai")) {
    return "workstation";
  }
  if (joined.includes("comp") || joined.includes("part")) return "components";
  return "overview";
}

export async function generateStaticParams() {
  return [
    { slug: [] },
    { slug: ["builder"] },
    { slug: ["build"] },
    { slug: ["gaming"] },
    { slug: ["workstations"] },
    { slug: ["components"] },
  ];
}

export const metadata: Metadata = {
  title: "Custom Gaming & Studio PCs | JK Computers Nellore",
  description:
    "Configure your Custom Intel, AMD Ryzen, or NVIDIA RTX PC, download your PDF spec sheet, and send it to JK Computers Nellore for sealed-box assembly & warranty.",
};

export default async function CustomPcPage({
  params,
}: {
  params: Promise<{ slug?: string[] }>;
}) {
  const { slug } = await params;
  return <CustomPcClient initialView={resolveCustomPcView(slug)} />;
}
