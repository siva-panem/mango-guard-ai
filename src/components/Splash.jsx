import { useEffect, useMemo } from "react";
import { motion } from "framer-motion";
import Logo from "./Logo.jsx";
import { useApp } from "../context/AppContext.jsx";

export default function Splash() {
  const { setView, t } = useApp();

  useEffect(() => {
    const timer = setTimeout(() => setView("landing"), 3400);
    return () => clearTimeout(timer);
  }, [setView]);

  const leaves = useMemo(
    () =>
      Array.from({ length: 14 }, (_, i) => ({
        left: `${(i * 7.3 + 4) % 100}%`,
        delay: `${(i % 7) * 0.8}s`,
        duration: `${5 + (i % 5) * 1.4}s`,
        scale: 0.7 + ((i * 13) % 10) / 12,
        hue: i % 3,
      })),
    []
  );

  const title = t("appName");

  return (
    <div className="splash" onClick={() => setView("landing")}>
      <div className="rings" />
      <div className="rings r2" />
      <div className="rings r3" />

      {leaves.map((l, i) => (
        <span
          key={i}
          className="splash-leaf"
          style={{
            left: l.left,
            animationDelay: l.delay,
            animationDuration: l.duration,
            transform: `scale(${l.scale})`,
            background:
              l.hue === 0
                ? "linear-gradient(135deg,#4ade80,#15803d)"
                : l.hue === 1
                ? "linear-gradient(135deg,#86efac,#16a34a)"
                : "linear-gradient(135deg,#fbbf24,#d97706)",
          }}
        />
      ))}

      <div className="splash-inner">
        <motion.div
          className="logo-wrap"
          initial={{ scale: 0.2, rotate: -30, opacity: 0 }}
          animate={{ scale: 1, rotate: 0, opacity: 1 }}
          transition={{ type: "spring", stiffness: 160, damping: 14 }}
        >
          <Logo size={110} />
        </motion.div>

        <h1>
          {title.split(" ").map((word, i) => (
            <motion.span
              key={i}
              initial={{ opacity: 0, y: 34, filter: "blur(8px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              transition={{ delay: 0.35 + i * 0.16, duration: 0.7, ease: "easeOut" }}
              style={{ display: "inline-block", marginRight: "0.22em" }}
            >
              {word}
            </motion.span>
          ))}
        </h1>

        <motion.p
          className="tagline"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.85, duration: 0.7 }}
        >
          {t("splashSub")}
        </motion.p>

        <motion.p
          className="hint"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.4 }}
        >
          {t("splashHint")}
        </motion.p>
      </div>
    </div>
  );
}