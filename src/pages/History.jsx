import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { History, Trash2, ScanLine } from "lucide-react";
import { useApp } from "../context/AppContext.jsx";
import { diseaseInfo } from "../lib/diseases.js";

export default function HistoryPage({ goTo }) {
  const { t, language, scans, deleteScan, clearScans, toast } = useApp();
  const [filter, setFilter] = useState("all");
  const [showClear, setShowClear] = useState(false);

  const filtered = scans.filter((s) => {
    if (filter === "healthy") return s.resultId === "healthy";
    if (filter === "diseased") return s.resultId !== "healthy";
    return true;
  });

  return (
    <div>
      <div className="greet">
        <div>
          <h1>{t("historyTitle")}</h1>
          <p>{t("historySub")}</p>
        </div>
        {scans.length > 0 && (
          <button className="btn btn-ghost" style={{ padding: "10px 18px", fontSize: "0.88rem", color: "#ef4444" }} onClick={() => setShowClear(true)}>
            <Trash2 size={16} />
            {t("clearAll")}
          </button>
        )}
      </div>

      {scans.length > 0 && (
        <div className="filter-row">
          {[
            { id: "all", label: t("filterAll") },
            { id: "healthy", label: t("filterHealthy") },
            { id: "diseased", label: t("filterDiseased") },
          ].map((f) => (
            <button key={f.id} className={`filter-chip ${filter === f.id ? "active" : ""}`} onClick={() => setFilter(f.id)}>
              {f.label}
            </button>
          ))}
        </div>
      )}

      {filtered.length === 0 ? (
        <motion.div className="card empty-state" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}>
          <div className="big-icon">
            <History size={40} />
          </div>
          <h3>{t("noHistory")}</h3>
          <p>{t("noHistoryBody")}</p>
          <button className="btn btn-primary" onClick={() => goTo("scan")}>
            <ScanLine size={18} />
            {t("startScan")}
          </button>
        </motion.div>
      ) : (
        <div className="history-grid">
          <AnimatePresence>
            {filtered.map((s, i) => {
              const info = diseaseInfo(language, s.resultId);
              const healthy = s.resultId === "healthy";
              return (
                <motion.div
                  key={s.id}
                  className="card history-card card-hover"
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.92 }}
                  transition={{ delay: Math.min(i * 0.05, 0.4), duration: 0.35 }}
                >
                  <div className="thumb">
                    <img src={s.image} alt={info.text.name} />
                    <span className={`badge ${healthy ? "badge-green" : "badge-red"}`}>
                      {healthy ? t("resultHealthy") : t("resultDisease")}
                    </span>
                  </div>
                  <div className="body">
                    <h4>{info.text.name}</h4>
                    <div className="latin">{info.latin}</div>
                    <div className="meta-row">
                      <span>
                        {t("confidence")}: <b style={{ color: "var(--text)" }}>{s.confidence}%</b>
                      </span>
                      <span style={{ display: "inline-flex", gap: 8, alignItems: "center" }}>
                        {new Date(s.date).toLocaleDateString()}
                        <button
                          className="del-btn"
                          style={{ background: "none", border: "none", cursor: "pointer" }}
                          onClick={() => {
                            deleteScan(s.id);
                            toast(t("deletedToast"), "error");
                          }}
                        >
                          <Trash2 size={16} />
                        </button>
                      </span>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>
      )}

      <AnimatePresence>
        {showClear && (
          <motion.div className="modal-backdrop" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <motion.div className="modal" initial={{ scale: 0.9, y: 20 }} animate={{ scale: 1, y: 0 }} exit={{ scale: 0.9, y: 20 }}>
              <h3>{t("clearConfirmTitle")}</h3>
              <p>{t("clearConfirmBody")}</p>
              <div className="actions">
                <button className="btn btn-ghost" onClick={() => setShowClear(false)}>
                  {t("logoutCancel")}
                </button>
                <button
                  className="btn btn-danger"
                  onClick={() => {
                    clearScans();
                    setShowClear(false);
                    toast(t("clearedToast"), "info");
                  }}
                >
                  <Trash2 size={16} />
                  {t("clearAll")}
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}