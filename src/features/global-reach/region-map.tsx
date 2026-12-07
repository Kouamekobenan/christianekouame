"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { useLocale, useTranslations } from "next-intl";
import { regionProfiles, type RegionProfile } from "@/content/global-reach";
import { MOTION_EASE } from "@/lib/motion-presets";
import { useReducedMotion } from "@/hooks/use-reduced-motion";
import type { Locale } from "@/config/site";
import { cn } from "@/lib/utils";

interface RegionMapProps {
  compact?: boolean;
}

export function RegionMap({ compact = false }: RegionMapProps) {
  const locale = useLocale() as Locale;
  const t = useTranslations("globalReachPage");
  const reduced = useReducedMotion();
  const [selectedId, setSelectedId] = useState<RegionProfile["id"]>("europe");

  const activeRegion =
    regionProfiles.find((r) => r.id === selectedId) ?? regionProfiles[0]!;

  return (
    <div className="space-y-8">
      {/* Interactive Stylized Transcontinental SVG Map */}
      <div className="relative overflow-hidden rounded-[var(--radius-sm)] border border-[var(--border-dark)] bg-[var(--navy-950)] p-4 sm:p-8">
        <svg
          viewBox="0 0 800 380"
          className="w-full h-auto"
          role="img"
          aria-label="Global Reach: Africa, Europe, USA"
        >
          <defs>
            <linearGradient id="arcGrad" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#D1B27B" stopOpacity="0.25" />
              <stop offset="50%" stopColor="#E6D3A8" stopOpacity="0.95" />
              <stop offset="100%" stopColor="#D1B27B" stopOpacity="0.25" />
            </linearGradient>
          </defs>

          {/* Subtle latitude / longitude grid */}
          {[80, 150, 220, 290].map((y) => (
            <line
              key={y}
              x1="30"
              y1={y}
              x2="770"
              y2={y}
              stroke="#D1B27B"
              strokeOpacity="0.08"
              strokeDasharray="3 6"
            />
          ))}
          {[160, 320, 480, 640].map((x) => (
            <line
              key={x}
              x1={x}
              y1="25"
              x2={x}
              y2="355"
              stroke="#D1B27B"
              strokeOpacity="0.08"
              strokeDasharray="3 6"
            />
          ))}

          {/* Stylized continent silhouettes */}
          {/* North America / USA */}
          <path
            d="M115 110 L265 95 L298 145 L278 202 L222 215 L178 196 L128 165 Z"
            fill={selectedId === "usa" ? "#2B4665" : "#1A2E46"}
            stroke="#D1B27B"
            strokeOpacity={selectedId === "usa" ? "0.7" : "0.24"}
            strokeWidth="1.2"
            className="transition-all duration-500 cursor-pointer"
            onClick={() => setSelectedId("usa")}
          />

          {/* Europe */}
          <path
            d="M440 90 L552 82 L585 130 L552 175 L468 172 L436 140 Z"
            fill={selectedId === "europe" ? "#2B4665" : "#1A2E46"}
            stroke="#D1B27B"
            strokeOpacity={selectedId === "europe" ? "0.7" : "0.24"}
            strokeWidth="1.2"
            className="transition-all duration-500 cursor-pointer"
            onClick={() => setSelectedId("europe")}
          />

          {/* Africa */}
          <path
            d="M452 195 L562 196 L608 250 L566 335 L506 346 L468 292 L442 238 Z"
            fill={selectedId === "africa" ? "#2B4665" : "#1A2E46"}
            stroke="#D1B27B"
            strokeOpacity={selectedId === "africa" ? "0.7" : "0.24"}
            strokeWidth="1.2"
            className="transition-all duration-500 cursor-pointer"
            onClick={() => setSelectedId("africa")}
          />

          {/* Animated Curved Connecting Arcs */}
          {/* USA <-> Europe */}
          <motion.path
            d="M225 168 Q362 72 500 145"
            fill="none"
            stroke="url(#arcGrad)"
            strokeWidth="1.6"
            initial={reduced ? false : { pathLength: 0, opacity: 0.4 }}
            animate={{ pathLength: 1, opacity: 1 }}
            transition={{ duration: 1.4, ease: MOTION_EASE.editorial }}
          />
          {/* Europe <-> Africa */}
          <motion.path
            d="M500 145 Q555 205 520 265"
            fill="none"
            stroke="url(#arcGrad)"
            strokeWidth="1.6"
            initial={reduced ? false : { pathLength: 0, opacity: 0.4 }}
            animate={{ pathLength: 1, opacity: 1 }}
            transition={{
              duration: 1.2,
              delay: 0.25,
              ease: MOTION_EASE.editorial,
            }}
          />
          {/* USA <-> Africa */}
          <motion.path
            d="M225 168 Q360 288 520 265"
            fill="none"
            stroke="url(#arcGrad)"
            strokeWidth="1.2"
            strokeDasharray="4 4"
            initial={reduced ? false : { pathLength: 0, opacity: 0.2 }}
            animate={{ pathLength: 1, opacity: 0.75 }}
            transition={{
              duration: 1.5,
              delay: 0.4,
              ease: MOTION_EASE.editorial,
            }}
          />

          {/* Pulsing Region Nodes */}
          {regionProfiles.map((region) => {
            const active = region.id === selectedId;
            return (
              <g
                key={region.id}
                className="cursor-pointer"
                onClick={() => setSelectedId(region.id)}
              >
                {!reduced ? (
                  <motion.circle
                    cx={region.coordinates.x}
                    cy={region.coordinates.y}
                    r={active ? 18 : 12}
                    fill="none"
                    stroke="#D1B27B"
                    strokeWidth="1"
                    animate={{
                      r: active ? [10, 24] : [8, 16],
                      opacity: [0.75, 0],
                    }}
                    transition={{
                      repeat: Infinity,
                      duration: 2.4,
                      ease: "easeOut",
                    }}
                  />
                ) : null}
                <circle
                  cx={region.coordinates.x}
                  cy={region.coordinates.y}
                  r={active ? 7 : 5}
                  fill={active ? "#E6D3A8" : "#D1B27B"}
                />
                <text
                  x={region.coordinates.x}
                  y={region.coordinates.y - 16}
                  textAnchor="middle"
                  fill={active ? "#F4F1EA" : "#AFC1D4"}
                  fontSize="11"
                  fontWeight="600"
                  letterSpacing="2.4"
                >
                  {region.label[locale].toUpperCase()}
                </text>
              </g>
            );
          })}
        </svg>
      </div>

      {/* Region Tabs */}
      <div
        role="tablist"
        aria-label={t("selectRegion")}
        className="flex flex-wrap gap-3"
      >
        {regionProfiles.map((region) => {
          const active = region.id === selectedId;
          return (
            <button
              key={region.id}
              role="tab"
              type="button"
              aria-selected={active}
              onClick={() => setSelectedId(region.id)}
              className={cn(
                "relative rounded-[var(--radius-xs)] border px-6 py-3 font-sans text-xs font-semibold uppercase tracking-[0.2em] transition-all cursor-pointer",
                active
                  ? "border-[var(--gold-500)] bg-[var(--gold-500)] text-[var(--navy-950)]"
                  : "border-[var(--border-dark-strong)] bg-transparent text-[var(--ivory-100)] hover:border-[var(--gold-500)] hover:text-[var(--gold-200)]"
              )}
            >
              {region.label[locale]}
            </button>
          );
        })}
      </div>

      {/* Animated Region Details Panel */}
      <AnimatePresence mode="wait">
        <motion.div
          key={activeRegion.id}
          role="tabpanel"
          initial={reduced ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={reduced ? undefined : { opacity: 0, y: -8 }}
          transition={{ duration: 0.4, ease: MOTION_EASE.editorial }}
          className="rounded-[var(--radius-sm)] border border-[var(--border-dark)] bg-[var(--navy-800)]/65 p-7 sm:p-9 space-y-6"
        >
          <div className="space-y-2">
            <p className="eyebrow text-[var(--gold-500)]">
              {activeRegion.label[locale]}
            </p>
            <h3 className="font-serif text-2xl sm:text-3xl text-[var(--ivory-100)]">
              {activeRegion.headline[locale]}
            </h3>
            <p className="text-sm sm:text-base leading-relaxed text-[var(--ink-on-dark-muted)] max-w-3xl">
              {activeRegion.overview[locale]}
            </p>
          </div>

          {!compact ? (
            <div className="grid gap-8 md:grid-cols-2 pt-4 border-t border-[var(--border-dark)]">
              <div className="space-y-3">
                <h4 className="eyebrow text-[var(--gold-200)]">
                  {t("challengesTitle")}
                </h4>
                <ul className="space-y-2.5 text-sm text-[var(--ivory-100)]/85">
                  {activeRegion.challenges[locale].map((item) => (
                    <li key={item} className="flex items-start gap-3">
                      <span
                        aria-hidden="true"
                        className="mt-2 h-1.5 w-1.5 shrink-0 rotate-45 bg-[var(--gold-500)]"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="space-y-3">
                <h4 className="eyebrow text-[var(--gold-200)]">
                  {t("focusTitle")}
                </h4>
                <ul className="space-y-2.5 text-sm text-[var(--ivory-100)]/85">
                  {activeRegion.focusAreas[locale].map((item) => (
                    <li key={item} className="flex items-start gap-3">
                      <span
                        aria-hidden="true"
                        className="mt-2 h-1.5 w-1.5 shrink-0 rotate-45 bg-[var(--gold-500)]"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ) : null}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
