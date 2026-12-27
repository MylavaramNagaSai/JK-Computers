import type { Metadata } from "next";
import ContactClient, {
  type ContactSectionKey,
} from "@/components/modules/contact/ContactClient";

function resolveContactSection(slugParts?: string[]): ContactSectionKey {
  const joined = (slugParts ?? []).join("/").toLowerCase();
  if (joined.includes("sale") || joined.includes("bulk") || joined.includes("quote")) {
    return "sales";
  }
  if (joined.includes("repair") || joined.includes("lab")) {
    return "repair";
  }
  if (joined.includes("form") || joined.includes("general")) {
    return "form";
  }
  return "whatsapp";
}

export async function generateStaticParams() {
  return [
    { slug: [] },
    { slug: ["whatsapp"] },
    { slug: ["sales"] },
    { slug: ["repair"] },
    { slug: ["form"] },
    { slug: ["general"] },
    { slug: ["quote"] },
    { slug: ["bulk-quotes"] },
    { slug: ["support"] },
  ];
}

export const metadata: Metadata = {
  title: "Contact, Smart WhatsApp Support, Sales & Repair | JK Computers Nellore",
  description:
    "Connect directly with JK Computers Nellore via Smart WhatsApp Support, Sales Inquiries, Repair Lab Support (094404 55087), or our General Contact Form.",
};

export default async function ContactPage({
  params,
}: {
  params: Promise<{ slug?: string[] }>;
}) {
  const { slug } = await params;
  const joined = (slug ?? []).join("/").toLowerCase();
  const initialSection = resolveContactSection(slug);
  const initialTopic =
    joined.includes("bulk") || joined.includes("quote")
      ? "Corporate IT AMC / Bulk GST Supply"
      : undefined;

  return (
    <ContactClient
      initialSection={initialSection}
      initialTopic={initialTopic}
    />
  );
}
