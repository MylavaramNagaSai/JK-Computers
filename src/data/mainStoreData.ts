export interface StoreGalleryItem {
  id: string;
  src: string;
  alt: string;
  caption: string;
}

export interface StoreHighlight {
  name: string;
  desc: string;
}

export interface FlagshipStoreConfig {
  id: string;
  storeNumber: string;
  badge: string;
  storeName: string;
  shortName: string;
  headingPrefix: string;
  headingAccent: string;
  description: string;
  frontPillLabel: string;
  tourTitle: string;
  tourDescription: string;
  galleryEyebrow: string;
  galleryHeading: string;
  galleryLocationLabel: string;
  socialsLabel: string;
  address: string;
  landmark: string;
  googleMapsUrl: string;
  hours: string;
  mobileDisplay: string;
  mobileHref: string;
  landlineDisplay: string;
  landlineHref: string;
  whatsappDigits: string;
  whatsappMessage: string;
  shopFrontImage: string;
  tourVideoSrc: string;
  tourPosterSrc: string;
  highlights: StoreHighlight[];
  gallery: StoreGalleryItem[];
  galleryHeightClass: string;
  socials: {
    instagram: string;
    facebook: string;
    youtube: string;
  };
}

export const MAIN_STORE_HIGHLIGHTS: StoreHighlight[] = [
  {
    name: "Multi-Brand Laptops & Desktops",
    desc: "Genuine sealed Lenovo, HP, Asus, Dell & Acer systems with GST billing",
  },
  {
    name: "Custom Intel, Ryzen & MSI Rigs",
    desc: "Boxed CPUs, motherboards, DDR5 & NVMe assembled and stress-tested live",
  },
  {
    name: "Printers, Genuine Inks & Omada",
    desc: "Canon MegaTank, Epson EcoTank original inks, TP-Link Omada & IP CCTV",
  },
  {
    name: "ESD-Safe Chip-Level Repair Lab",
    desc: "Board-level diagnostics, BGA rework, OEM spares & Corporate IT AMCs",
  },
];

export const MAIN_STORE_GALLERY: StoreGalleryItem[] = [
  { id: "01", src: "/images/main-store/gallery-01.jpg", alt: "JK Computers Main Showroom Nellore interior view 1", caption: "Flagship Multi-Brand Retail Floor" },
  { id: "02", src: "/images/main-store/gallery-02.jpg", alt: "JK Computers Main Showroom Nellore interior view 2", caption: "Laptops & Ready-to-Ship Inventory" },
  { id: "03", src: "/images/main-store/gallery-03.jpg", alt: "JK Computers Main Showroom Nellore interior view 3", caption: "Canon & Epson Genuine Ink Wall" },
  { id: "04", src: "/images/main-store/gallery-04.jpg", alt: "JK Computers Main Showroom Nellore interior view 4", caption: "TP-Link Omada & Networking Shelves" },
  { id: "05", src: "/images/main-store/gallery-05.jpg", alt: "JK Computers Main Showroom Nellore interior view 5", caption: "Intel, AMD Ryzen & MSI Hardware Zone" },
  { id: "06", src: "/images/main-store/gallery-06.jpg", alt: "JK Computers Main Showroom Nellore interior view 6", caption: "Printers, Scanners & Toner Counter" },
  { id: "07", src: "/images/main-store/gallery-07.jpg", alt: "JK Computers Main Showroom Nellore interior view 7", caption: "Live CCTV & Surveillance Demo Desk" },
  { id: "08", src: "/images/main-store/gallery-08.jpg", alt: "JK Computers Main Showroom Nellore interior view 8", caption: "Genuine OEM Accessories & Peripherals" },
  { id: "09", src: "/images/main-store/gallery-09.jpg", alt: "JK Computers Main Showroom Nellore interior view 9", caption: "Storage, SSDs & High-Speed Upgrades" },
  { id: "10", src: "/images/main-store/gallery-10.jpg", alt: "JK Computers Main Showroom Nellore interior view 10", caption: "Customer Consultation & Billing Desk" },
  { id: "11", src: "/images/main-store/gallery-11.jpg", alt: "JK Computers Main Showroom Nellore interior view 11", caption: "Corporate Bulk Order & AMC Fulfillment" },
  { id: "12", src: "/images/main-store/gallery-12.jpg", alt: "JK Computers Main Showroom Nellore interior view 12", caption: "Express Diagnostic & Drop-Off Counter" },
  { id: "13", src: "/images/main-store/gallery-13.jpg", alt: "JK Computers Main Showroom Nellore interior view 13", caption: "Genuine Adapters, Keyboards & Batteries" },
  { id: "14", src: "/images/main-store/gallery-14.jpg", alt: "JK Computers Main Showroom Nellore interior view 14", caption: "Showroom Display & Aisle Overview" },
  { id: "15", src: "/images/main-store/gallery-15.jpg", alt: "JK Computers Main Showroom Nellore interior view 15", caption: "Complete A-to-Z IT Ecosystem Since 2001" },
];

export const MAIN_STORE_DETAILS: FlagshipStoreConfig = {
  id: "trunk-road",
  storeNumber: "STORE 01",
  badge: "Flagship A-to-Z IT Hub",
  storeName: "JK Computers — Main Showroom & Lab",
  shortName: "Trunk Road (Main)",
  headingPrefix: "Step Inside Our",
  headingAccent: "Main Showroom & Lab.",
  description:
    "Our flagship Nellore showroom since 2001—housing multi-brand laptops, custom Intel & Ryzen PCs, Canon & Epson printers and genuine inks, TP-Link Omada networking, CCTV, and our ESD-safe chip-level repair lab.",
  frontPillLabel: "Main Store Showcase",
  tourTitle: "Main Showroom & Lab Tour",
  tourDescription:
    "Walk through our Trunk Road hardware shelves, printer ink wall, CCTV demo desk, and service counters in one continuous loop.",
  galleryEyebrow: "Inside JK Computers Main Store",
  galleryHeading: "Main Showroom Interior Gallery",
  galleryLocationLabel: "JK Computers Main Store • Trunk Road, Nellore",
  socialsLabel: "Follow Main Store Channels:",

  address: "Trunk Road, Nellore, Andhra Pradesh 524001",
  landmark: "Opposite Jean's Corner, Main Commercial Corridor",
  googleMapsUrl: "https://maps.google.com/?q=JK+Computers+Trunk+Road+Nellore",
  hours: "Mon – Sat: 10:00 AM – 8:30 PM • Sun: Closed (Corporate SLA On-Call)",

  mobileDisplay: "094404 55087",
  mobileHref: "tel:+919440455087",
  landlineDisplay: "0861-2300001",
  landlineHref: "tel:08612300001",
  whatsappDigits: "919440455087",
  whatsappMessage:
    "Hi JK Computers (Main Store — Trunk Road), I need assistance with IT sales, custom PCs, or chip-level service.",

  shopFrontImage: "/images/main-store/shop-front.jpg", // IMG_0308.heic
  tourVideoSrc: "/videos/main-tour-boomerang.mp4", // IMG_0329.mov
  tourPosterSrc: "/videos/main-tour-poster.jpg",
  highlights: MAIN_STORE_HIGHLIGHTS,
  gallery: MAIN_STORE_GALLERY,
  galleryHeightClass: "h-[780vh]",

  socials: {
    instagram: "https://instagram.com/jkcomputersnellore",
    facebook: "https://facebook.com/jkcomputersnellore",
    youtube: "https://youtube.com/@jkcomputersnellore",
  },
};

export const VRC_STORE_HIGHLIGHTS: StoreHighlight[] = [
  {
    name: "OEM Screens & Batteries",
    desc: "Original multi-brand laptop panels, keyboards & adapters in stock",
  },
  {
    name: "LaserJet & InkTank Service",
    desc: "Printhead cleaning, fuser servicing & genuine cartridge support",
  },
  {
    name: "Original Toners & Inks",
    desc: "Sealed Canon, Epson & HP consumables ready over the counter",
  },
  {
    name: "Express Counter Diagnostics",
    desc: "Fast fault checks, SSD/RAM upgrades & quick turnaround",
  },
];

export const VRC_STORE_GALLERY: StoreGalleryItem[] = [
  { id: "01", src: "/images/vrc-store/gallery-01.jpg", alt: "JK Computers VRC Centre Branch Nellore interior showcase 1", caption: "Spares, Printers & Retail Counter" },
  { id: "02", src: "/images/vrc-store/gallery-02.jpg", alt: "JK Computers VRC Centre Branch Nellore interior showcase 2", caption: "Genuine OEM Accessories & Inks Wall" },
  { id: "03", src: "/images/vrc-store/gallery-03.jpg", alt: "JK Computers VRC Centre Branch Nellore interior showcase 3", caption: "Express Diagnostics & Customer Support Desk" },
];

export const VRC_STORE_DETAILS: FlagshipStoreConfig = {
  id: "vrc-centre",
  storeNumber: "STORE 03",
  badge: "Spares, Printers & Express Service",
  storeName: "JK Computers — VRC Centre Branch",
  shortName: "VRC Centre",
  headingPrefix: "Explore Our",
  headingAccent: "VRC Centre Branch.",
  description:
    "Dedicated multi-brand laptop spares counter, original displays and batteries, LaserJet & InkTank printer servicing, and quick counter diagnostics near VRC Junction.",
  frontPillLabel: "Shop Front View",
  tourTitle: "VRC Centre Shop Tour",
  tourDescription:
    "Plays smoothly from start to finish and glides right back so you can explore our VRC Centre spares and printer service floor.",
  galleryEyebrow: "Inside JK Computers VRC Centre",
  galleryHeading: "VRC Centre Interior Gallery",
  galleryLocationLabel: "JK Computers VRC Centre • Nellore",
  socialsLabel: "Follow VRC Centre Channels:",

  // Paste your exact VRC Centre address, Maps URL, mobile, landline & social links below:
  address: "VRC Centre, Nellore, Andhra Pradesh 524001",
  landmark: "Near VRC Junction, Nellore",
  googleMapsUrl: "https://maps.google.com/?q=JK+Computers+VRC+Centre+Nellore",
  hours: "Mon – Sat: 10:00 AM – 8:30 PM • Sun: Closed",

  mobileDisplay: "+91 98480 00003",
  mobileHref: "tel:+919848000003",
  landlineDisplay: "0861-2300003",
  landlineHref: "tel:08612300003",
  whatsappDigits: "919848000003",
  whatsappMessage:
    "Hi JK Computers (VRC Centre Branch), I need help with genuine spares, printers, or express laptop service.",

  shopFrontImage: "/images/vrc-store/shop-front.jpg", // IMG_0338.heic
  tourVideoSrc: "/videos/vrc-tour-boomerang.mp4", // IMG_0002.MOV
  tourPosterSrc: "/videos/vrc-tour-poster.jpg",
  highlights: VRC_STORE_HIGHLIGHTS,
  gallery: VRC_STORE_GALLERY,
  galleryHeightClass: "h-[240vh]",

  socials: {
    instagram: "https://instagram.com/jkcomputersvrc",
    facebook: "https://facebook.com/jkcomputersvrc",
    youtube: "https://youtube.com/@jkcomputersvrc",
  },
};
