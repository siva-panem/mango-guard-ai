import { Suspense, lazy } from "react";
import { motion } from "framer-motion";
import { ScanLine, Radar, FileText, Languages, MessageCircleMore, WifiOff } from "lucide-react";
import Logo from "./Logo.jsx";
import { useApp } from "../context/AppContext.jsx";

const MangoScene = lazy(() => import("./three/MangoScene.jsx"));

const fadeUp = {
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
  transition: { duration: 0.6, ease: "easeOut" },
};

export default function Landing() {
  const { setView, t } = useApp();

  const features = [
    { icon: ScanLine, label: t("f1") },
    { icon: Radar, label: t("f2") },
    { icon: FileText, label: t("f3") },
    { icon: Languages, label: t("f4") },
    { icon: MessageCircleMore, label: t("f5") },
    { icon: WifiOff, label: t("f6") },
  ];

  return (
    <div className="landing">
      <div className="canvas-wrap">
        <Suspense fallback={null}>
          <MangoScene />
        </Suspense>
      </div>
      <div className="scrim" />

      <div className="container" style={{ display: "flex", flexDirection: "column", minHeight: "100vh" }}>
        <nav>
          <div className="nav-brand">
            <Logo size={46} />
            <span>{t("appName")}</span>
          </div>
          <button className="btn btn-primary" onClick={() => setView("login")}>
            {t("getStarted")}
          </button>
        </nav>

        <div className="hero">
          <motion.div
            className="hero-eyebrow"
            initial={{ opacity: 0, y: -14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1, duration: 0.5 }}
          >
            <span style={{ color: "#22c55e" }}>●</span>
            {t("liveDemo")}
          </motion.div>

          <motion.h1 initial={{ opacity: 0, y: 34 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2, duration: 0.7 }}>
            {t("heroTitle1")} <span className="grad-text">{t("heroTitle2")}</span>
          </motion.h1>

          <motion.p className="lead" initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4, duration: 0.7 }}>
            {t("heroLead")}
          </motion.p>

          <motion.div className="feature-chips" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.55, duration: 0.6 }}>
            {features.map((f, i) => (
              <span className="chip" key={i}>
                <f.icon size={15} style={{ color: "#22c55e" }} />
                {f.label}
              </span>
            ))}
          </motion.div>

          <motion.div className="hero-cta" initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.7, duration: 0.6 }}>
            <button className="btn btn-primary" onClick={() => setView("login")}>
              <ScanLine size={19} />
              {t("startScan")}
            </button>
            <button className="btn btn-ghost" onClick={() => setView("login")}>
              {t("howItWorks")}
            </button>
          </motion.div>

          <motion.div className="hero-stats" {...fadeUp} transition={{ delay: 0.9, duration: 0.7 }}>
            <div className="stat">
              <b>2.4K+</b>
              <span>{t("stat1")}</span>
            </div>
            <div className="stat">
              <b>7</b>
              <span>{t("stat2")}</span>
            </div>
            <div className="stat">
              <b>98.7%</b>
              <span>{t("stat3")}</span>
            </div>
            <div className="stat">
              <b>4</b>
              <span>{t("stat4")}</span>
            </div>
          </motion.div>
        </div>

        <footer>
          <span>{t("footerMade")}</span>
          <span>© 2026 {t("appName")} · {t("footerRights")}</span>
        </footer>
      </div>
    </div>
  );
}