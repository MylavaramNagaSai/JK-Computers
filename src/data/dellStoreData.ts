export interface DellGalleryItem {
  id: string;
  src: string;
  alt: string;
  caption: string;
}

export const DELL_STORE_DETAILS = {
  storeName: "Dell Exclusive Store — JK Computers",
  badge: "Authorized Dell Technologies Store",
  officialWebsiteUrl: "https://www.dell.com/en-in",
  officialWebsiteLabel: "Official Dell India Website",

  // Paste your exact Dell Exclusive Store address, Maps URL, mobile & landline below:
  address: "Madras Bus Stand Road, Nellore, Andhra Pradesh 524001",
  landmark: "Near Madras Bus Stand, Nellore",
  googleMapsUrl: "https://maps.google.com/?q=Dell+Exclusive+Store+Nellore", // <-- Paste exact Maps link here
  hours: "Mon – Sat: 10:00 AM – 9:00 PM • Sun: 11:00 AM – 7:00 PM",

  mobileDisplay: "+91 98480 00002", // <-- Paste Dell store mobile number here
  mobileHref: "tel:+919848000002",
  landlineDisplay: "0861-2300002", // <-- Paste Dell store landline number here
  landlineHref: "tel:08612300002",
  whatsappDigits: "919848000002",
  whatsappMessage:
    "Hi Dell Exclusive Store (JK Computers Nellore), I want to check live Dell & Alienware laptop models and in-store offers.",

  // Media assets generated from ~/Mylavaram_Dwns/DellPIcs
  shopFrontImage: "/images/dell/shop-front.jpg", // IMG_0306.heic
  tourVideoSrc: "/videos/dell-tour-boomerang.mp4", // IMG_0336.mov (Forward -> Reverse seamless loop)
  tourPosterSrc: "/videos/dell-tour-poster.jpg",
};

export const DELL_LINEUP = [
  { name: "Dell XPS", desc: "Precision CNC ultrabooks for executives & creators" },
  { name: "Alienware", desc: "Flagship RTX gaming laptops & high-refresh rigs" },
  { name: "Latitude", desc: "Enterprise business fleets with GST invoicing" },
  { name: "Inspiron & Vostro", desc: "Everyday student, home & office performance" },
];

export const DELL_GALLERY: DellGalleryItem[] = [
  { id: "01", src: "/images/dell/gallery-01.jpg", alt: "Dell Exclusive Store Nellore interior showcase 1", caption: "Live Laptop Experience Zone" },
  { id: "02", src: "/images/dell/gallery-02.jpg", alt: "Dell Exclusive Store Nellore interior showcase 2", caption: "Dell & Alienware Display Wall" },
  { id: "03", src: "/images/dell/gallery-03.jpg", alt: "Dell Exclusive Store Nellore interior showcase 3", caption: "Hands-On Demo Counters" },
  { id: "04", src: "/images/dell/gallery-04.jpg", alt: "Dell Exclusive Store Nellore interior showcase 4", caption: "Gaming & Performance Lineup" },
  { id: "05", src: "/images/dell/gallery-05.jpg", alt: "Dell Exclusive Store Nellore interior showcase 5", caption: "Official Dell Accessories" },
  { id: "06", src: "/images/dell/gallery-06.jpg", alt: "Dell Exclusive Store Nellore interior showcase 6", caption: "Customer Consultation Desk" },
  { id: "07", src: "/images/dell/gallery-07.jpg", alt: "Dell Exclusive Store Nellore interior showcase 7", caption: "Latest Generation Processors" },
  { id: "08", src: "/images/dell/gallery-08.jpg", alt: "Dell Exclusive Store Nellore interior showcase 8", caption: "Sealed Authentic Inventory" },
  { id: "09", src: "/images/dell/gallery-09.jpg", alt: "Dell Exclusive Store Nellore interior showcase 9", caption: "Showroom Walkthrough View" },
  { id: "10", src: "/images/dell/gallery-10.jpg", alt: "Dell Exclusive Store Nellore interior showcase 10", caption: "Dedicated Support & Setup Desk" },
];
