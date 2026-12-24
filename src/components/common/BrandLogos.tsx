import type { ReactNode } from "react";

export function BrandLogoSvg({ name }: { name: string }): ReactNode {
  switch (name) {
    case "DELL":
      return (
        <svg viewBox="0 0 120 38" className="h-10 sm:h-12 w-auto" fill="currentColor" aria-hidden="true">
          <text
            x="60"
            y="29"
            textAnchor="middle"
            fontFamily="system-ui, -apple-system, sans-serif"
            fontWeight="900"
            fontSize="30"
            letterSpacing="3"
          >
            DELL
          </text>
        </svg>
      );

    case "ALIENWARE":
      return (
        <svg viewBox="0 0 48 56" className="h-12 sm:h-14 w-auto" fill="currentColor" aria-hidden="true">
          <path d="M24 2C11.2 2 3 11.4 3 24.4c0 12.2 10.7 26.8 21 29.6 10.3-2.8 21-17.4 21-29.6C45 11.4 36.8 2 24 2Zm-8.8 28.4c-3.8-1.4-6.4-4.7-6.7-8.4 3.9-.4 7.7 1.3 9.7 4.4.8 1.3 1.2 2.7 1.1 4.1-1.4.4-2.8.3-4.1-.1Zm17.6 0c-1.3.4-2.7.5-4.1.1-.1-1.4.3-2.8 1.1-4.1 2-3.1 5.8-4.8 9.7-4.4-.3 3.7-2.9 7-6.7 8.4Z" />
        </svg>
      );

    case "Apple":
      return (
        <svg viewBox="0 0 384 512" className="h-11 sm:h-14 w-auto" fill="currentColor" aria-hidden="true">
          <path d="M318.7 268.7c-.2-36.7 16.4-64.4 50-84.8-18.8-26.9-47.2-41.7-84.7-44.6-35.5-2.8-74.3 20.7-88.5 20.7-15 0-49.4-19.7-76.4-19.7C63.3 141.2 4 184.8 4 273.5q0 39.3 14.4 81.2c12.8 36.7 59 126.7 107.2 125.2 25.2-.6 43-17.9 75.8-17.9 31.8 0 48.3 17.9 76.4 17.9 48.6-.7 90.4-82.5 102.6-119.3-65.2-30.7-61.7-90-61.7-91.9zm-56.6-164.2c27.3-32.4 24.8-61.9 24-72.5-24.1 1.4-52 16.4-67.9 34.9-17.5 19.8-27.8 44.3-25.6 71.9 26.1 2 49.9-11.4 69.5-34.3z" />
        </svg>
      );

    case "HP":
      return (
        <svg viewBox="0 0 64 64" className="h-12 sm:h-14 w-auto" fill="currentColor" aria-hidden="true">
          <circle cx="32" cy="32" r="29" fill="none" stroke="currentColor" strokeWidth="4" />
          <path d="M23.5 13 15 47h5.8l4.1-16.4h4.7L25.5 47h5.8l4.5-18c.8-3.1-1.1-5.8-4.4-5.8h-5.3l2.6-10.2h-5.2Zm15.3 10.2L32.4 51h5.8l2.5-10h5.4c4.9 0 8.5-3.1 9.7-8l.8-3.2c1-4-1.4-6.6-5.7-6.6H38.8Zm4.4 5.2h4.2c1.4 0 2.1.8 1.8 2.2l-.7 2.8c-.3 1.4-1.4 2.4-2.9 2.4h-4.2l1.8-7.4Z" />
        </svg>
      );

    case "Lenovo":
      return (
        <svg viewBox="0 0 144 38" className="h-10 sm:h-12 w-auto" fill="currentColor" aria-hidden="true">
          <rect x="2" y="4" width="140" height="30" rx="6" fill="currentColor" fillOpacity="0.1" stroke="currentColor" strokeWidth="1.8" />
          <text
            x="72"
            y="25"
            textAnchor="middle"
            fontFamily="system-ui, -apple-system, sans-serif"
            fontWeight="800"
            fontSize="21"
            letterSpacing="0.8"
          >
            Lenovo
          </text>
        </svg>
      );

    case "ASUS":
      return (
        <svg viewBox="0 0 132 34" className="h-9 sm:h-11 w-auto" fill="currentColor" aria-hidden="true">
          <text
            x="66"
            y="26"
            textAnchor="middle"
            fontFamily="system-ui, -apple-system, sans-serif"
            fontWeight="900"
            fontStyle="italic"
            fontSize="26"
            letterSpacing="5"
          >
            ASUS
          </text>
        </svg>
      );

    case "MSI":
      return (
        <svg viewBox="0 0 110 38" className="h-10 sm:h-12 w-auto" fill="currentColor" aria-hidden="true">
          <path d="M12 6h14l8 26h-7l-5.5-18-5.5 18H9l8-26Z" opacity="0.22" />
          <text
            x="55"
            y="28"
            textAnchor="middle"
            fontFamily="system-ui, -apple-system, sans-serif"
            fontWeight="900"
            fontStyle="italic"
            fontSize="28"
            letterSpacing="4"
          >
            MSI
          </text>
        </svg>
      );

    case "intel":
      return (
        <svg viewBox="0 0 112 38" className="h-10 sm:h-12 w-auto" fill="currentColor" aria-hidden="true">
          <rect x="14" y="7" width="6" height="6" rx="1" className="fill-blue-600" />
          <text
            x="60"
            y="30"
            textAnchor="middle"
            fontFamily="system-ui, -apple-system, sans-serif"
            fontWeight="800"
            fontSize="28"
            letterSpacing="-0.5"
          >
            intel
          </text>
        </svg>
      );

    case "AMD":
      return (
        <svg viewBox="0 0 132 40" className="h-10 sm:h-12 w-auto" fill="currentColor" aria-hidden="true">
          <text
            x="44"
            y="30"
            textAnchor="middle"
            fontFamily="system-ui, -apple-system, sans-serif"
            fontWeight="900"
            fontSize="27"
            letterSpacing="1"
          >
            AMD
          </text>
          <path d="M92 6h28v28l-9.5-9.5V15.5h-9L92 6Zm0 10.5L83 25.5V34h8.5l9-9h-8.5v-8.5Z" />
        </svg>
      );

    case "NVIDIA":
      return (
        <svg viewBox="0 0 154 40" className="h-10 sm:h-12 w-auto" fill="currentColor" aria-hidden="true">
          <path d="M19 10c-8.2 0-14.5 5.4-16.5 10 2.5 5.6 8.9 10 16.5 10 5.6 0 10.6-2.3 13.8-6-2.9 1.6-6.3 2.5-9.8 2.5-6.2 0-11.2-3-13.5-6.5 2.4-3.6 7.3-6.5 13.5-6.5 3.6 0 6.9 1.1 9.2 2.9-2.2 2.4-5.4 3.9-9.2 3.9-2.9 0-5.4-1-7-2.4 1.5-1.3 3.9-2.1 6.7-2.1 2.2 0 4.2.5 5.7 1.4-2.5-4.3-7.6-7.2-13.4-7.2h4Z" />
          <text
            x="96"
            y="27"
            textAnchor="middle"
            fontFamily="system-ui, -apple-system, sans-serif"
            fontWeight="900"
            fontSize="20"
            letterSpacing="2.5"
          >
            NVIDIA
          </text>
        </svg>
      );

    case "Canon":
      return (
        <svg viewBox="0 0 132 38" className="h-10 sm:h-12 w-auto" fill="currentColor" aria-hidden="true">
          <text
            x="66"
            y="28"
            textAnchor="middle"
            fontFamily="Georgia, 'Times New Roman', serif"
            fontWeight="900"
            fontSize="29"
            letterSpacing="0.5"
          >
            Canon
          </text>
        </svg>
      );

    case "EPSON":
      return (
        <svg viewBox="0 0 138 34" className="h-9 sm:h-11 w-auto" fill="currentColor" aria-hidden="true">
          <text
            x="69"
            y="26"
            textAnchor="middle"
            fontFamily="system-ui, -apple-system, sans-serif"
            fontWeight="900"
            fontSize="25"
            letterSpacing="4"
          >
            EPSON
          </text>
        </svg>
      );

    case "TP-Link Omada":
      return (
        <svg viewBox="0 0 144 40" className="h-10 sm:h-12 w-auto" fill="currentColor" aria-hidden="true">
          <path d="M18 8c-6.6 0-12 5.4-12 12v4h8v-4c0-2.2 1.8-4 4-4s4 1.8 4 4-1.8 4-4 4h-2v8h2c6.6 0 12-5.4 12-12S24.6 8 18 8Z" />
          <text
            x="88"
            y="27"
            textAnchor="middle"
            fontFamily="system-ui, -apple-system, sans-serif"
            fontWeight="800"
            fontSize="21"
            letterSpacing="0.5"
          >
            tp-link
          </text>
        </svg>
      );

    case "SanDisk":
      return (
        <svg viewBox="0 0 144 38" className="h-10 sm:h-12 w-auto" fill="currentColor" aria-hidden="true">
          <text
            x="72"
            y="27"
            textAnchor="middle"
            fontFamily="system-ui, -apple-system, sans-serif"
            fontWeight="900"
            fontSize="24"
            letterSpacing="0.5"
          >
            SanDisk
          </text>
        </svg>
      );

    default:
      return (
        <span className="text-2xl font-black tracking-tight">{name}</span>
      );
  }
}
