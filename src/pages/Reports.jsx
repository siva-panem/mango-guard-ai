import { useState } from "react";
import { motion } from "framer-motion";
import { Download, FileText, ScanLine } from "lucide-react";
import { useApp } from "../context/AppContext.jsx";
import { diseaseInfo } from "../lib/diseases.js";

function escapeHtml(str) {
  return String(str)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

function sevLabel(t, sev) {
  if (sev === "severe") return t("severe");
  if (sev === "moderate") return t("moderate");
  return t("mild");
}

function buildReportHtml({ scan, info, t }) {
  const date = new Date(scan.date);
  const dateStr = date.toLocaleString(undefined, {
    dateStyle: "long",
    timeStyle: "short",
  });
  const sev = scan.severity;
  const sevColor =
    sev === "severe" ? "#ef4444" : sev === "moderate" ? "#f59e0b" : "#22c55e";

  const list = (arr) =>
    arr
      .map((item) => `<li>${escapeHtml(item)}</li>`)
      .join("");

  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>${escapeHtml(info.text.name)} — ${escapeHtml(t("reportFor"))}</title>
<style>
  * { box-sizing: border-box; margin: 0; padding: 0; }
  body { font-family: 'Segoe UI', Arial, sans-serif; background: #0A150F; color: #F5FFF7; min-height: 100vh; padding: 40px 20px; }
  .sheet { max-width: 720px; margin: 0 auto; background: #101A16; border: 1px solid #1B5E20; border-radius: 20px; overflow: hidden; box-shadow: 0 24px 80px rgba(0,0,0,0.6); }
  .head { padding: 28px 32px; border-bottom: 1px solid rgba(27,94,32,0.5); display: flex; align-items: center; gap: 14px; }
  .head .badge { font-size: 12px; letter-spacing: 0.12em; text-transform: uppercase; color: #FFD54F; }
  .head h1 { font-size: 22px; font-weight: 700; margin-top: 4px; }
  .head p { color: #8FA898; font-size: 13px; margin-top: 4px; }
  .body { padding: 28px 32px; }
  .imgrow { display: flex; gap: 20px; align-items: center; flex-wrap: wrap; }
  .imgrow img { width: 180px; height: 180px; object-fit: cover; border-radius: 16px; border: 1px solid #1B5E20; }
  .meta { flex: 1; min-width: 240px; }
  .meta .name { font-size: 26px; font-weight: 800; color: #F5FFF7; }
  .meta .latin { color: #8FA898; font-size: 13px; font-style: italic; margin-top: 2px; }
  .meta .status { display: inline-block; margin-top: 10px; padding: 6px 14px; border-radius: 999px; font-size: 13px; font-weight: 600; }
  .grid2 { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; margin-top: 18px; }
  .kv { background: rgba(255,255,255,0.03); border: 1px solid rgba(27,94,32,0.5); border-radius: 12px; padding: 12px 16px; }
  .kv .k { font-size: 11px; letter-spacing: 0.1em; text-transform: uppercase; color: #8FA898; }
  .kv .v { font-size: 15px; font-weight: 700; margin-top: 4px; }
  .section { margin-top: 26px; }
  .section h3 { font-size: 14px; letter-spacing: 0.1em; text-transform: uppercase; color: #FFD54F; margin-bottom: 10px; }
  .section p { color: #C9E6D2; font-size: 14px; line-height: 1.7; }
  .section ul { list-style: none; }
  .section li { position: relative; padding-left: 20px; color: #C9E6D2; font-size: 14px; line-height: 1.7; margin-bottom: 6px; }
  .section li::before { content: ''; position: absolute; left: 2px; top: 9px; width: 7px; height: 7px; border-radius: 50%; background: #00C853; box-shadow: 0 0 8px rgba(0,200,83,0.6); }
  .foot { padding: 20px 32px; border-top: 1px solid rgba(27,94,32,0.5); text-align: center; color: #5f7a6a; font-size: 12px; }
  @media print { body { background: #fff; } .sheet { box-shadow: none; border-color: #ccc; } }
</style>
</head>
<body>
  <div class="sheet">
    <div class="head">
      <svg width="52" height="52" viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg">
        <defs><linearGradient id="ring" x1="0%" y1="0%" x2="100%" y2="100%"><stop offset="0%" stop-color="#FFD54F"/><stop offset="100%" stop-color="#00C853"/></linearGradient></defs>
        <circle cx="60" cy="60" r="54" stroke="url(#ring)" stroke-width="2.5" opacity="0.8"/>
        <circle cx="60" cy="60" r="42" fill="#0A150F" stroke="#1B5E20" stroke-width="1"/>
        <path d="M41 73V45l19 17 19-17v28" stroke="#00C853" stroke-width="11" stroke-linecap="round" stroke-linejoin="round"/>
      </svg>
      <div>
        <div class="badge">${escapeHtml(t("reportFor"))}</div>
        <h1>${escapeHtml(t("appName"))}</h1>
        <p>${escapeHtml(t("reportBy"))}</p>
      </div>
    </div>
    <div class="body">
      <div class="imgrow">
        <img src="${scan.image}" alt="scanned leaf">
        <div class="meta">
          <div class="name">${escapeHtml(info.text.name)}</div>
          <div class="latin">${escapeHtml(info.latin)}</div>
          <span class="status" style="background:${scan.resultId === "healthy" ? "rgba(0,200,83,0.14)" : "rgba(239,68,68,0.13)"};color:${scan.resultId === "healthy" ? "#00C853" : "#ef4444"};">${scan.resultId === "healthy" ? escapeHtml(t("resultHealthy")) : escapeHtml(t("resultDisease"))}</span>
        </div>
      </div>
      <div class="grid2">
        <div class="kv"><div class="k">${escapeHtml(t("reportDisease"))}</div><div class="v">${escapeHtml(info.text.name)}</div></div>
        <div class="kv"><div class="k">${escapeHtml(t("scannedOn"))}</div><div class="v">${escapeHtml(dateStr)}</div></div>
        <div class="kv"><div class="k">${escapeHtml(t("reportConfidence"))}</div><div class="v">${scan.confidence}%</div></div>
        <div class="kv"><div class="k">${escapeHtml(t("reportSeverity"))}</div><div class="v" style="color:${sevColor}">${escapeHtml(sevLabel(t, scan.severity))}</div></div>
      </div>
      <div class="section"><h3>${escapeHtml(t("cause"))}</h3><p>${escapeHtml(info.text.cause)}</p></div>
      <div class="section"><h3>${escapeHtml(t("symptoms"))}</h3><ul>${list(info.text.symptoms)}</ul></div>
      <div class="section"><h3>${escapeHtml(t("reportTreatment"))}</h3><ul>${list(info.text.treatment)}</ul></div>
      <div class="section"><h3>${escapeHtml(t("precautions"))}</h3><ul>${list(info.text.prevention)}</ul></div>
    </div>
    <div class="foot">© ${new Date().getFullYear()} ${escapeHtml(t("appName"))} · ${escapeHtml(t("reportBy"))}</div>
  </div>
</body>
</html>`;
}

export default function ReportsPage() {
  const { t, language, scans, toast } = useApp();
  const [selected, setSelected] = useState(() => new Set());

  const toggle = (id) => {
    setSelected((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const toggleAll = () => {
    setSelected((prev) => (prev.size === scans.length ? new Set() : new Set(scans.map((s) => s.id))));
  };

  const download = () => {
    const chosen = scans.filter((s) => selected.has(s.id));
    if (chosen.length === 0) return;
    chosen.forEach((scan, i) => {
      const info = diseaseInfo(language, scan.resultId);
      const html = buildReportHtml({ scan, info, t });
      const blob = new Blob([html], { type: "text/html;charset=utf-8" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `mango-guard-report-${new Date(scan.date).toISOString().slice(0, 10)}${chosen.length > 1 ? `-${i + 1}` : ""}.html`;
      document.body.appendChild(a);
      a.click();
      a.remove();
      URL.revokeObjectURL(url);
    });
    toast(`${chosen.length} ${t("downloadedCount")}`, "success");
  };

  return (
    <div>
      <div className="greet">
        <div>
          <h1>{t("reportTitle")}</h1>
          <p>{t("reportSub")}</p>
        </div>
        {scans.length > 0 && (
          <button className="btn btn-primary" style={{ padding: "10px 20px", fontSize: "0.88rem" }} onClick={download} disabled={selected.size === 0}>
            <Download size={16} />
            {t("downloadReport")} {selected.size > 0 ? `(${selected.size})` : ""}
          </button>
        )}
      </div>

      {scans.length > 0 && (
        <div className="filter-row">
          <button className={`filter-chip ${selected.size === scans.length ? "active" : ""}`} onClick={toggleAll}>
            {t("selectAll")} ({selected.size}/{scans.length})
          </button>
        </div>
      )}

      {scans.length === 0 ? (
        <motion.div className="card empty-state" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }}>
          <div className="big-icon">
            <FileText size={40} />
          </div>
          <h3>{t("reportEmpty")}</h3>
          <p>{t("reportEmptyBody")}</p>
        </motion.div>
      ) : (
        <div className="report-list">
          {scans.map((s, i) => {
            const info = diseaseInfo(language, s.resultId);
            const isSel = selected.has(s.id);
            return (
              <motion.button
                key={s.id}
                className={`card report-row ${isSel ? "selected" : ""}`}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: Math.min(i * 0.04, 0.4), duration: 0.3 }}
                onClick={() => toggle(s.id)}
              >
                <div className="check">
                  <span className={`checkbox ${isSel ? "on" : ""}`} />
                </div>
                <img className="thumb-sm" src={s.image} alt={info.text.name} />
                <div className="report-meta">
                  <h4>{info.text.name}</h4>
                  <div className="latin">{info.latin}</div>
                </div>
                <div className="report-right">
                  <span className={`badge ${s.resultId === "healthy" ? "badge-green" : "badge-red"}`}>
                    {s.resultId === "healthy" ? t("resultHealthy") : t("resultDisease")}
                  </span>
                  <span className="report-date">
                    <ScanLine size={13} />
                    {new Date(s.date).toLocaleString(undefined, { dateStyle: "medium", timeStyle: "short" })}
                  </span>
                </div>
              </motion.button>
            );
          })}
        </div>
      )}
    </div>
  );
}