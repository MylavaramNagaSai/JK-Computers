"use client";

import { motion } from "framer-motion";
import type { DetailedRepairStep } from "@/data/repairJourneyData";

export function RepairStepVisual({
  type,
  isActive,
}: {
  type: DetailedRepairStep["id"];
  isActive: boolean;
}) {
  if (type === "intake") {
    return (
      <div className="relative w-full h-full min-h-[190px] sm:min-h-[240px] lg:min-h-[380px] rounded-[26px] bg-gradient-to-br from-blue-50 via-sky-50/70 to-white border border-blue-100/90 overflow-hidden flex items-center justify-center p-5 sm:p-8">
        <div
          aria-hidden="true"
          className="absolute inset-0 opacity-45"
          style={{
            backgroundImage: "radial-gradient(#93c5fd 1.2px, transparent 1.2px)",
            backgroundSize: "20px 20px",
          }}
        />

        <svg
          viewBox="0 0 260 150"
          className="relative z-10 w-full h-full max-w-[390px]"
          fill="none"
          aria-hidden="true"
        >
          <motion.g
            initial={{ y: 14, opacity: 0 }}
            animate={
              isActive
                ? { y: [0, -4, 0], opacity: 1 }
                : { y: 12, opacity: 0.45 }
            }
            transition={{
              opacity: { duration: 0.45 },
              y: { duration: 4, repeat: Infinity, ease: "easeInOut" },
            }}
          >
            <rect
              x="28"
              y="18"
              width="156"
              height="114"
              rx="16"
              fill="#ffffff"
              stroke="#bfdbfe"
              strokeWidth="2"
            />
            <rect x="44" y="34" width="62" height="11" rx="5.5" fill="#2563eb" />
            <rect x="114" y="34" width="54" height="11" rx="5.5" fill="#dbeafe" />

            {[60, 80, 100].map((yPos, i) => (
              <g key={yPos}>
                <motion.circle
                  cx="50"
                  cy={yPos}
                  r="5"
                  fill="#10b981"
                  initial={{ scale: 0 }}
                  animate={isActive ? { scale: 1 } : { scale: 0 }}
                  transition={{ delay: 0.15 + i * 0.12, duration: 0.35 }}
                />
                <motion.rect
                  x="63"
                  y={yPos - 4}
                  width={102 - i * 16}
                  height="8"
                  rx="4"
                  fill="#e2e8f0"
                  initial={{ scaleX: 0 }}
                  animate={isActive ? { scaleX: 1 } : { scaleX: 0 }}
                  style={{ transformOrigin: "63px center" }}
                  transition={{ delay: 0.2 + i * 0.12, duration: 0.45 }}
                />
              </g>
            ))}

            <g fill="#94a3b8" opacity="0.65">
              <rect x="44" y="114" width="3" height="9" rx="1" />
              <rect x="50" y="114" width="7" height="9" rx="1" />
              <rect x="60" y="114" width="2" height="9" rx="1" />
              <rect x="65" y="114" width="6" height="9" rx="1" />
              <rect x="74" y="114" width="3" height="9" rx="1" />
              <rect x="80" y="114" width="8" height="9" rx="1" />
            </g>

            {isActive && (
              <motion.rect
                x="34"
                y="26"
                width="144"
                height="2.8"
                rx="1.4"
                fill="#3b82f6"
                opacity="0.75"
                animate={{ y: [0, 94, 0] }}
                transition={{
                  duration: 3.1,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              />
            )}
          </motion.g>

          <motion.g
            initial={{ scale: 0.65, opacity: 0 }}
            animate={
              isActive
                ? { scale: 1, opacity: 1, y: [0, -5, 0] }
                : { scale: 0.65, opacity: 0.25 }
            }
            transition={{
              scale: { type: "spring", stiffness: 250, damping: 18, delay: 0.25 },
              opacity: { duration: 0.35, delay: 0.25 },
              y: { duration: 3.4, repeat: Infinity, ease: "easeInOut" },
            }}
          >
            <circle cx="208" cy="52" r="26" fill="#10b981" opacity="0.16" />
            <circle cx="208" cy="52" r="19" fill="#10b981" />
            <path
              d="M199 52.5l5.5 5.5 11.5-11.5"
              stroke="#ffffff"
              strokeWidth="3.2"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </motion.g>

          <motion.g
            initial={{ x: 16, opacity: 0 }}
            animate={isActive ? { x: 0, opacity: 1 } : { x: 12, opacity: 0.3 }}
            transition={{ duration: 0.45, delay: 0.32 }}
          >
            <rect x="156" y="98" width="82" height="28" rx="14" fill="#0f172a" />
            <text
              x="197"
              y="116"
              textAnchor="middle"
              fill="#38bdf8"
              fontSize="10.5"
              fontWeight="800"
              fontFamily="monospace"
            >
              #JK-2026
            </text>
          </motion.g>
        </svg>
      </div>
    );
  }

  if (type === "diagnostics") {
    return (
      <div className="relative w-full h-full min-h-[190px] sm:min-h-[240px] lg:min-h-[380px] rounded-[26px] bg-gradient-to-br from-sky-50 via-indigo-50/55 to-white border border-sky-100/90 overflow-hidden flex items-center justify-center p-5 sm:p-8">
        <svg
          viewBox="0 0 260 150"
          className="relative z-10 w-full h-full max-w-[390px]"
          fill="none"
          aria-hidden="true"
        >
          <g stroke="#cbd5e1" strokeWidth="2.2" strokeLinecap="round">
            <path d="M14 38 H74 L92 56" />
            <path d="M14 75 H88" />
            <path d="M14 112 H74 L92 94" />
            <path d="M246 38 H186 L168 56" />
            <path d="M246 75 H172" />
            <path d="M246 112 H186 L168 94" />
          </g>

          {isActive && (
            <g stroke="#2563eb" strokeWidth="2.8" strokeLinecap="round">
              <motion.path
                d="M14 38 H74 L92 56"
                strokeDasharray="18 82"
                animate={{ strokeDashoffset: [100, 0] }}
                transition={{ duration: 1.7, repeat: Infinity, ease: "linear" }}
              />
              <motion.path
                d="M14 75 H88"
                strokeDasharray="16 74"
                animate={{ strokeDashoffset: [90, 0] }}
                transition={{
                  duration: 1.45,
                  repeat: Infinity,
                  ease: "linear",
                  delay: 0.25,
                }}
              />
              <motion.path
                d="M246 112 H186 L168 94"
                strokeDasharray="18 82"
                animate={{ strokeDashoffset: [100, 0] }}
                transition={{
                  duration: 1.9,
                  repeat: Infinity,
                  ease: "linear",
                  delay: 0.45,
                }}
              />
            </g>
          )}

          <motion.g
            initial={{ scale: 0.88, opacity: 0 }}
            animate={
              isActive ? { scale: 1, opacity: 1 } : { scale: 0.88, opacity: 0.45 }
            }
            transition={{ duration: 0.45 }}
          >
            <rect
              x="90"
              y="35"
              width="80"
              height="80"
              rx="16"
              fill="#ffffff"
              stroke="#2563eb"
              strokeWidth="2.4"
            />
            <rect
              x="104"
              y="49"
              width="52"
              height="52"
              rx="10"
              fill="#eff6ff"
              stroke="#93c5fd"
              strokeWidth="1.6"
            />
            <motion.path
              d="M108 75 H117 L123 61 L130 89 L137 68 L143 75 H152"
              stroke="#2563eb"
              strokeWidth="2.8"
              strokeLinecap="round"
              strokeLinejoin="round"
              initial={{ pathLength: 0 }}
              animate={isActive ? { pathLength: [0, 1, 1] } : { pathLength: 0 }}
              transition={{
                duration: 2.1,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            />
          </motion.g>

          {isActive && (
            <motion.circle
              cx="130"
              cy="75"
              r="53"
              stroke="#38bdf8"
              strokeWidth="2"
              strokeDasharray="11 9"
              animate={{ rotate: 360 }}
              style={{ transformOrigin: "130px 75px" }}
              transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
            />
          )}

          <motion.g
            initial={{ y: 10, opacity: 0 }}
            animate={isActive ? { y: 0, opacity: 1 } : { y: 10, opacity: 0.3 }}
            transition={{ delay: 0.3, duration: 0.4 }}
          >
            <rect x="176" y="14" width="70" height="24" rx="12" fill="#2563eb" />
            <text
              x="211"
              y="29.5"
              textAnchor="middle"
              fill="#ffffff"
              fontSize="10"
              fontWeight="800"
              fontFamily="monospace"
            >
              19.5V OK
            </text>
          </motion.g>
        </svg>
      </div>
    );
  }

  if (type === "execution") {
    return (
      <div className="relative w-full h-full min-h-[190px] sm:min-h-[240px] lg:min-h-[380px] rounded-[26px] bg-gradient-to-br from-indigo-50/85 via-blue-50/65 to-white border border-indigo-100/90 overflow-hidden flex items-center justify-center p-5 sm:p-8">
        <svg
          viewBox="0 0 260 150"
          className="relative z-10 w-full h-full max-w-[390px]"
          fill="none"
          aria-hidden="true"
        >
          {isActive && (
            <motion.circle
              cx="130"
              cy="80"
              r="46"
              stroke="#6366f1"
              strokeWidth="1.8"
              initial={{ scale: 0.72, opacity: 0.6 }}
              animate={{ scale: 1.4, opacity: 0 }}
              style={{ transformOrigin: "130px 80px" }}
              transition={{ duration: 2.3, repeat: Infinity, ease: "easeOut" }}
            />
          )}

          <rect
            x="52"
            y="88"
            width="156"
            height="42"
            rx="14"
            fill="#ffffff"
            stroke="#c7d2fe"
            strokeWidth="2.2"
          />

          {[74, 93, 112, 130, 148, 167, 186].map((xPos, i) => (
            <motion.circle
              key={xPos}
              cx={xPos}
              cy="109"
              r="4"
              fill="#2563eb"
              animate={
                isActive
                  ? { opacity: [0.35, 1, 0.35], scale: [0.9, 1.3, 0.9] }
                  : { opacity: 0.35 }
              }
              transition={{
                duration: 1.7,
                repeat: Infinity,
                delay: i * 0.12,
              }}
            />
          ))}

          <motion.g
            animate={isActive ? { y: [0, 12, 0] } : { y: -8 }}
            transition={{
              duration: 3.2,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          >
            <path
              d="M88 36 V24 H172 V36"
              stroke="#94a3b8"
              strokeWidth="2.2"
              strokeDasharray="4 4"
            />
            <rect
              x="78"
              y="36"
              width="104"
              height="44"
              rx="12"
              fill="#1d4ed8"
              stroke="#93c5fd"
              strokeWidth="2.2"
            />
            <text
              x="130"
              y="55"
              textAnchor="middle"
              fill="#bfdbfe"
              fontSize="9"
              fontWeight="800"
              letterSpacing="1.6"
            >
              OEM BGA IC
            </text>
            <text
              x="130"
              y="70"
              textAnchor="middle"
              fill="#ffffff"
              fontSize="10.5"
              fontWeight="800"
              fontFamily="monospace"
            >
              ESD-SAFE LAB
            </text>
          </motion.g>

          <path
            d="M52 58 H68 M192 58 H208"
            stroke="#3b82f6"
            strokeWidth="2.2"
            strokeLinecap="round"
          />
        </svg>
      </div>
    );
  }

  return (
    <div className="relative w-full h-full min-h-[190px] sm:min-h-[240px] lg:min-h-[380px] rounded-[26px] bg-gradient-to-br from-emerald-50/80 via-sky-50/65 to-white border border-emerald-100/90 overflow-hidden flex items-center justify-center p-5 sm:p-8">
      <svg
        viewBox="0 0 260 150"
        className="relative z-10 w-full h-full max-w-[390px]"
        fill="none"
        aria-hidden="true"
      >
        <circle cx="80" cy="75" r="42" stroke="#e2e8f0" strokeWidth="9" />
        <motion.circle
          cx="80"
          cy="75"
          r="42"
          stroke="#10b981"
          strokeWidth="9"
          strokeLinecap="round"
          strokeDasharray="264"
          initial={{ strokeDashoffset: 264 }}
          animate={
            isActive ? { strokeDashoffset: 0 } : { strokeDashoffset: 264 }
          }
          transition={{ duration: 1.3, ease: [0.16, 1, 0.3, 1] }}
          transform="rotate(-90 80 75)"
        />
        <text
          x="80"
          y="72"
          textAnchor="middle"
          fill="#0f172a"
          fontSize="18"
          fontWeight="900"
        >
          72/72
        </text>
        <text
          x="80"
          y="88"
          textAnchor="middle"
          fill="#059669"
          fontSize="9"
          fontWeight="800"
          letterSpacing="0.8"
        >
          QA PASSED
        </text>

        <g>
          {[
            { label: "THERMAL", y: 36, w: 92, color: "#2563eb" },
            { label: "BATTERY", y: 62, w: 84, color: "#0ea5e9" },
            { label: "LOAD", y: 88, w: 98, color: "#10b981" },
          ].map((bar, idx) => (
            <g key={bar.label}>
              <text
                x="140"
                y={bar.y - 5}
                fill="#64748b"
                fontSize="8.5"
                fontWeight="800"
                letterSpacing="1"
              >
                {bar.label}
              </text>
              <rect x="140" y={bar.y} width="102" height="9" rx="4.5" fill="#e2e8f0" />
              <motion.rect
                x="140"
                y={bar.y}
                width={bar.w}
                height="9"
                rx="4.5"
                fill={bar.color}
                initial={{ scaleX: 0 }}
                animate={isActive ? { scaleX: 1 } : { scaleX: 0 }}
                style={{ transformOrigin: "140px center" }}
                transition={{
                  duration: 0.85,
                  delay: 0.2 + idx * 0.12,
                  ease: [0.16, 1, 0.3, 1],
                }}
              />
            </g>
          ))}

          <motion.g
            initial={{ scale: 0.85, opacity: 0 }}
            animate={
              isActive ? { scale: 1, opacity: 1 } : { scale: 0.85, opacity: 0.2 }
            }
            transition={{ delay: 0.45, duration: 0.45 }}
          >
            <rect x="140" y="108" width="102" height="24" rx="12" fill="#059669" />
            <text
              x="191"
              y="123"
              textAnchor="middle"
              fill="#ffffff"
              fontSize="9"
              fontWeight="800"
              letterSpacing="0.8"
            >
              WARRANTY SEALED
            </text>
          </motion.g>
        </g>
      </svg>
    </div>
  );
}
