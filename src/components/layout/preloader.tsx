"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { Monogram } from "@/components/brand/monogram";
import { MOTION_EASE } from "@/lib/motion-presets";
import { useReducedMotion } from "@/hooks/use-reduced-motion";
import { siteConfig } from "@/config/site";

const SESSION_KEY = "ck_preloader_seen";

export function Preloader() {
  const reduced = useReducedMotion();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (reduced) return;

    try {
      if (sessionStorage.getItem(SESSION_KEY) === "1") {
        return;
      }
      setVisible(true);
      sessionStorage.setItem(SESSION_KEY, "1");

      const timer = window.setTimeout(() => {
        setVisible(false);
      }, 1350);

      return () => window.clearTimeout(timer);
    } catch {
      return;
    }
  }, [reduced]);

  return (
    <AnimatePresence>
      {visible ? (
        <motion.div
          role="presentation"
          aria-hidden="true"
          initial={{ y: "0%" }}
          exit={{
            y: "-100%",
            transition: { duration: 0.7, ease: MOTION_EASE.curtain },
          }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[var(--navy-950)] text-[var(--ivory-100)]"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.45, ease: MOTION_EASE.editorial }}
            className="flex flex-col items-center gap-5"
          >
            <Monogram size={76} tone="gold" animated />
            <motion.p
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.45, duration: 0.45, ease: MOTION_EASE.editorial }}
              className="eyebrow text-[var(--gold-200)]"
            >
              {siteConfig.brandName}
            </motion.p>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
