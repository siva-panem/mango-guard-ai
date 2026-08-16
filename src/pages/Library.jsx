import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Leaf, CircleDot, CloudFog, Bug, Cloud, Flame, Circle, AlertTriangle, X } from "lucide-react";
import { useApp } from "../context/AppContext.jsx";
import { DISEASES, diseaseInfo } from "../lib/diseases.js";

const ICONS = {
  healthy: Leaf,
  anthracnose: CircleDot,
  powderyMildew: CloudFog,
  bacterialCanker: Bug,
  sootyMold: Cloud,
  redRust: Flame,
  mangoScab: Circle,
};

export default function LibraryPage() {
  const { t, language } = useApp();
  const [selected, setSelected] = useState(null);

  const list = Object.keys(DISEASES).map((id) => diseaseInfo(language, id));

  return (
    <div>
      <div className="greet">
        <div>
          <h1>{t("libraryTitle")}</h1>
          <p>{t("librarySub")}</p>
        </div>
      </div>

      <div className="library-grid">
        {list.map((d, i) => {
          const Icon = ICONS[d.id] || Circle;
          const isHealthy = d.id === "healthy";
          return (
            <motion.button
              key={d.id}
              className="card disease-card"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: Math.min(i * 0.05, 0.4), duration: 0.35 }}
              onClick={() => setSelected(d)}
            >
              <div className="disease-icon" style={{ background: isHealthy ? "rgba(34,197,94,0.14)" : "rgba(239,68,68,0.12)", color: isHealthy ? "#22c55e" : "#ef4444" }}>
                <Icon size={26} />
              </div>
              <h4>{d.text.name}</h4>
              <div className="latin">{d.latin}</div>
              <div className="disease-foot">
                <span className={`badge ${isHealthy ? "badge-green" : "badge-red"}`}>
                  {isHealthy ? t("resultHealthy") : t("resultDisease")}
                </span>
                <span style={{ fontSize: "0.78rem", color: "var(--muted)", display: "inline-flex", alignItems: "center", gap: 4 }}>
                  {t("details")} →
                </span>
              </div>
            </motion.button>
          );
        })}
      </div>

      <AnimatePresence>
        {selected && (
          <motion.div className="modal-backdrop" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setSelected(null)}>
            <motion.div
              className="modal disease-modal"
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              onClick={(e) => e.stopPropagation()}
            >
              <div className="disease-modal-head">
                <div className="disease-icon" style={{ background: selected.id === "healthy" ? "rgba(34,197,94,0.14)" : "rgba(239,68,68,0.12)", color: selected.id === "healthy" ? "#22c55e" : "#ef4444" }}>
                  {(() => {
                    const Icon = ICONS[selected.id] || Circle;
                    return <Icon size={28} />;
                  })()}
                </div>
                <div style={{ flex: 1 }}>
                  <h3>{selected.text.name}</h3>
                  <div className="latin">{selected.latin}</div>
                </div>
                <button className="icon-btn" onClick={() => setSelected(null)}>
                  <X size={19} />
                </button>
              </div>

              {selected.id !== "healthy" && (
                <div className="disease-alert">
                  <AlertTriangle size={16} />
                  <span>{t("resultDisease")}</span>
                </div>
              )}

              <div className="disease-section">
                <h5>{t("cause")}</h5>
                <p>{selected.text.cause}</p>
              </div>

              <div className="disease-section">
                <h5>{t("symptoms")}</h5>
                <ul>
                  {selected.text.symptoms.map((s, i) => (
                    <li key={i}>{s}</li>
                  ))}
                </ul>
              </div>

              <div className="disease-section">
                <h5>{t("treatment")}</h5>
                <ul>
                  {selected.text.treatment.map((s, i) => (
                    <li key={i}>{s}</li>
                  ))}
                </ul>
              </div>

              <div className="disease-section">
                <h5>{t("prevention")}</h5>
                <ul>
                  {selected.text.prevention.map((s, i) => (
                    <li key={i}>{s}</li>
                  ))}
                </ul>
              </div>

              <button className="btn btn-primary btn-block" onClick={() => setSelected(null)}>
                {t("back")}
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}