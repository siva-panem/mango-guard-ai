import { motion } from "framer-motion";
import { ScanLine, Leaf, Bug, Gauge, Camera, Cpu, Sprout } from "lucide-react";
import { useApp } from "../context/AppContext.jsx";
import { diseaseInfo } from "../lib/diseases.js";

export default function HomePage({ goTo }) {
  const { t, user, scans, language } = useApp();

  const healthyCount = scans.filter((s) => s.resultId === "healthy").length;
  const diseaseCount = scans.length - healthyCount;
  const avgConf = scans.length
    ? Math.round(scans.reduce((a, s) => a + s.confidence, 0) / scans.length)
    : 0;

  const stats = [
    { icon: ScanLine, color: "#22c55e", bg: "rgba(34,197,94,0.14)", value: scans.length, label: t("totalScans") },
    { icon: Leaf, color: "#16a34a", bg: "rgba(22,163,74,0.14)", value: healthyCount, label: t("healthyLeaves") },
    { icon: Bug, color: "#f59e0b", bg: "rgba(245,158,11,0.14)", value: diseaseCount, label: t("diseasesFound") },
    { icon: Gauge, color: "#0ea5e9", bg: "rgba(14,165,233,0.14)", value: `${avgConf}%`, label: t("avgConfidence") },
  ];

  const steps = [
    { icon: Camera, title: t("step1t"), desc: t("step1d") },
    { icon: Cpu, title: t("step2t"), desc: t("step2d") },
    { icon: Sprout, title: t("step3t"), desc: t("step3d") },
  ];

  return (
    <div>
      <div className="greet">
        <div>
          <h1>
            {t("hello")}, {user?.name}!
          </h1>
          <p>{t("greetSub")}</p>
        </div>
      </div>

      <motion.div className="stat-grid" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }}>
        {stats.map((s, i) => (
          <motion.div
            key={i}
            className="card stat-card card-hover"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.08, duration: 0.4 }}
          >
            <div className="stat-icon" style={{ background: s.bg, color: s.color }}>
              <s.icon size={25} />
            </div>
            <div>
              <b>{s.value}</b>
              <span>{s.label}</span>
            </div>
          </motion.div>
        ))}
      </motion.div>

      <div className="home-grid">
        <motion.div className="card scan-cta" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.25, duration: 0.4 }}>
          <h3>{t("scanCtaTitle")}</h3>
          <p>{t("scanCtaBody")}</p>
          <button className="btn btn-primary" onClick={() => goTo("scan")}>
            <ScanLine size={19} />
            {t("startScan")}
          </button>
        </motion.div>

        <motion.div className="card" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.35, duration: 0.4 }}>
          <h3 style={{ marginBottom: 18, fontSize: "1.05rem" }}>{t("howItWorks")}</h3>
          <div className="steps">
            {steps.map((s, i) => (
              <div className="step" key={i}>
                <div className="num">{i + 1}</div>
                <div>
                  <b>
                    <s.icon size={13} style={{ marginRight: 5, verticalAlign: -2 }} />
                    {s.title}
                  </b>
                  <span>{s.desc}</span>
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>

      <motion.div className="card" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.45, duration: 0.4 }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16, flexWrap: "wrap", gap: 10 }}>
          <h3 style={{ fontSize: "1.05rem" }}>{t("recentScans")}</h3>
          <button className="btn btn-ghost" style={{ padding: "9px 18px", fontSize: "0.88rem" }} onClick={() => goTo("history")}>
            {t("viewAll")}
          </button>
        </div>

        {scans.length === 0 ? (
          <div className="empty-state" style={{ padding: "30px 10px" }}>
            <div className="big-icon">
              <Leaf size={40} />
            </div>
            <h3>{t("noScansYet")}</h3>
            <button className="btn btn-primary" style={{ marginTop: 16 }} onClick={() => goTo("scan")}>
              <ScanLine size={18} />
              {t("startScan")}
            </button>
          </div>
        ) : (
          <div className="recent-list">
            {scans.slice(0, 3).map((s) => {
              const info = diseaseInfo(language, s.resultId);
              return (
                <div className="recent-item" key={s.id} onClick={() => goTo("history")} style={{ cursor: "pointer" }}>
                  <img src={s.image} alt={info.text.name} />
                  <div className="meta">
                    <b>{info.text.name}</b>
                    <span>
                      {new Date(s.date).toLocaleString()} · {s.confidence}%
                    </span>
                  </div>
                  <span className={`badge ${s.resultId === "healthy" ? "badge-green" : "badge-red"}`}>
                    {s.resultId === "healthy" ? t("resultHealthy") : t("resultDisease")}
                  </span>
                </div>
              );
            })}
          </div>
        )}
      </motion.div>
    </div>
  );
}