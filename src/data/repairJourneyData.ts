export interface DetailedRepairStep {
  id: "intake" | "diagnostics" | "execution" | "handover";
  step: string;
  title: string;
  subtitle: string;
  duration: string;
  description: string;
  deliverable: string;
  highlights: string[];
  whatsappLabel: string;
  whatsappMessage: string;
}

export const REPAIR_DESK = {
  displayNumber: "094404 55087",
  formattedNumber: "+91 94404 55087",
  telHref: "tel:+919440455087",
  whatsappDigits: "919440455087",
  defaultMessage:
    "Hi JK Computers Repair Desk, I need help with a laptop, desktop, or printer repair.",
  hours: "Mon – Sat • 10:00 AM – 8:30 PM",
  responseNote: "Direct Senior Technician Desk • Nellore",
};

export function buildRepairWhatsAppUrl(message: string): string {
  return `https://wa.me/${REPAIR_DESK.whatsappDigits}?text=${encodeURIComponent(
    message
  )}`;
}

export const DETAILED_REPAIR_STEPS: DetailedRepairStep[] = [
  {
    id: "intake",
    step: "01",
    title: "Drop-Off or Instant Booking",
    subtitle: "Zero-Friction Intake",
    duration: "Avg. 5 Mins",
    description:
      "Walk into any of our 3 Nellore branches or share your issue on WhatsApp. We log your exact device serial number, accessories, and condition into a tamper-proof digital job card.",
    deliverable: "Signed Digital Job Sheet & Tracking ID",
    highlights: [
      "Zero upfront diagnostic fee on walk-ins",
      "RAM, SSD & battery serials logged openly",
      "Instant WhatsApp job confirmation sent to you",
    ],
    whatsappLabel: "Book Drop-Off",
    whatsappMessage:
      "Hi JK Computers (094404 55087), I want to book a quick device drop-off and get a digital job card.",
  },
  {
    id: "diagnostics",
    step: "02",
    title: "Board-Level Diagnostics",
    subtitle: "Schematic & Power-Rail Inspection",
    duration: "1 – 2 Hours",
    description:
      "Instead of blindly replacing whole boards, our engineers inspect power rails, thermal hotspots, and board schematics to isolate the exact shorted IC or component.",
    deliverable: "Clear Written Cost & Time Estimate",
    highlights: [
      "Thermal camera & multimeter fault tracing",
      "Exact part vs. chip-level repair options",
      "Zero work starts without your WhatsApp approval",
    ],
    whatsappLabel: "Get Fault Estimate",
    whatsappMessage:
      "Hi JK Computers (094404 55087), can I share my device issue for a quick diagnostic estimate?",
  },
  {
    id: "execution",
    step: "03",
    title: "OEM & Chip-Level Execution",
    subtitle: "ESD-Safe Lab Engineering",
    duration: "Same Day – 48 Hrs",
    description:
      "Repairs happen inside our static-free Nellore lab using precision BGA rework stations, genuine OEM displays/batteries, and clean thermal paste repasting.",
    deliverable: "Genuine Spares + Live Lab Updates",
    highlights: [
      "Micro-soldering, BGA & MacBook logic boards",
      "100% genuine OEM screens, hinges & batteries",
      "Photo & status updates directly on WhatsApp",
    ],
    whatsappLabel: "Check Lab Status",
    whatsappMessage:
      "Hi JK Computers (094404 55087), I would like to check the live lab repair status of my device.",
  },
  {
    id: "handover",
    step: "04",
    title: "Stress-Test & Warranty Handover",
    subtitle: "72-Point Quality Sign-Off",
    duration: "Verified Delivery",
    description:
      "Before handover, every laptop, PC, or printer passes load, charging, port, display, and thermal benchmarks—delivered clean with clear part and service warranty.",
    deliverable: "QA Passed Device + Warranty Invoice",
    highlights: [
      "CPU/GPU thermal & battery calibration test",
      "Ports, Wi-Fi, speakers & hinge check",
      "Up to 1-year warranty on genuine OEM parts",
    ],
    whatsappLabel: "Warranty & Support",
    whatsappMessage:
      "Hi JK Computers (094404 55087), I need post-repair assistance or warranty support for my device.",
  },
];
