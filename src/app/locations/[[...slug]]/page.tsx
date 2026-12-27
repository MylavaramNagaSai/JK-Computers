import type { Metadata } from "next";
import LocationsClient, {
  type LocationSectionKey,
} from "@/components/modules/locations/LocationsClient";

function resolveLocationSection(slugParts?: string[]): LocationSectionKey {
  const joined = (slugParts ?? []).join("/").toLowerCase();
  if (joined.includes("vrc") || joined.includes("spare")) return "vrc-centre";
  if (joined.includes("dell") || joined.includes("madras")) return "madras-bus-stand";
  if (joined.includes("hour") || joined.includes("map") || joined.includes("live")) {
    return "hours-maps";
  }
  return "trunk-road";
}

export async function generateStaticParams() {
  return [
    { slug: [] },
    { slug: ["trunk-road"] },
    { slug: ["main"] },
    { slug: ["vrc-centre"] },
    { slug: ["dell-exclusive"] },
    { slug: ["madras-bus-stand"] },
    { slug: ["hours"] },
    { slug: ["maps"] },
    { slug: ["hours-maps"] },
  ];
}

export const metadata: Metadata = {
  title: "Our 3 Nellore Branches, Live Hours & Maps | JK Computers",
  description:
    "Visit JK Computers at Trunk Road (Main), VRC Centre (Spares), and Madras Bus Stand (Dell Exclusive) in Nellore—check live IST store hours, tours, and Google Maps.",
};

export default async function LocationsPage({
  params,
}: {
  params: Promise<{ slug?: string[] }>;
}) {
  const { slug } = await params;
  return <LocationsClient initialSection={resolveLocationSection(slug)} />;
}
