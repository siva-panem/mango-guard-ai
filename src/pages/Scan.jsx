import { useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  UploadCloud,
  Camera,
  ScanLine,
  RefreshCw,
  Leaf,
  AlertTriangle,
  Activity,
  ShieldCheck,
  Sparkles,
  Info,
  CheckCircle2,
  XCircle,
  RotateCcw,
} from "lucide-react";
import { useApp } from "../context/AppContext.jsx";
import { analyzeLeaf, fileToDataURL, makeThumb, ENGINE_VERSION } from "../lib/analyzer.js";
import { diseaseInfo } from "../lib/diseases.js";

const SEV_COLORS = { mild: "#f59e0b", moderate: "#f97316", severe: "#ef4444" };

function SpectralChart({ bands }) {
  const max = 255;
  const pts = (v) =>
    `0,48 ${v * 0.35},${48 - (v / max) * 40} ${v * 0.7},${48 - (v / max) * 42} 96,${48 - (v / max) * 44}`;
  const bar = (x, v, color) => (
    <rect key={color} x={x - 5} y={48 - (v / max) * 40} width={10} height={(v / max) * 40} rx={3} fill={color} opacity={0.85} />
  );
  return (
    <svg viewBox="0 0 96 54" style={{ width: "100%", height: 110 }} preserveAspectRatio="none">
      {[0, 25, 50, 75, 100].map((x) => (
        <line key={x} x1={x} y1={0} x2={x} y2={48} stroke="var(--border)" strokeWidth={0.5} />
      ))}
      <line x1={0} y1={48} x2={96} y2={48} stroke="var(--border-strong)" strokeWidth={1} />
      <polyline points={pts(bands.red)} fill="none" stroke="#ef4444" strokeWidth={1.6} strokeLinecap="round" />
      <polyline points={pts(bands.green)} fill="none" stroke="#22c55e" strokeWidth={1.6} strokeLinecap="round" />
      <polyline points={pts(bands.blue)} fill="none" stroke="#3b82f6" strokeWidth={1.6} strokeLinecap="round" />
      <polyline points={pts(bands.nir)} fill="none" stroke="#a855f7" strokeWidth={1.6} strokeDasharray="3 2" strokeLinecap="round" />
      {bar(16, bands.red, "#ef4444")}
      {bar(40, bands.green, "#22c55e")}
      {bar(64, bands.blue, "#3b82f6")}
      {bar(88, bands.nir, "#a855f7")}
    </svg>
  );
}

const ANALYZING_STEPS = ["analyzingStep1", "analyzingStep2", "analyzingStep3"];

export default function ScanPage() {
  const { t, language, addScan, prefs, toast } = useApp();
  const [image, setImage] = useState(null);
  const [scanning, setScanning] = useState(false);
  const [analyzeStep, setAnalyzeStep] = useState(0);
  const [result, setResult] = useState(null);
  const [dragging, setDragging] = useState(false);
  const fileRef = useRef(null);
  const camRef = useRef(null);

  const handleFile = async (file) => {
    if (!file || !file.type.startsWith("image/")) return;
    const dataUrl = await fileToDataURL(file);
    setImage(dataUrl);
    setResult(null);
  };

  const runAnalysis = async () => {
    if (!image || scanning) return;
    setScanning(true);
    setResult(null);
    setAnalyzeStep(0);

    const stepTimer = setInterval(() => {
      setAnalyzeStep((s) => Math.min(s + 1, ANALYZING_STEPS.length - 1));
    }, 800);

    const started = performance.now();
    const res = await analyzeLeaf(image);
    const elapsed = performance.now() - started;
    const minElapsed = 2800;
    if (elapsed < minElapsed) {
      await new Promise((r) => setTimeout(r, minElapsed - elapsed));
    }
    clearInterval(stepTimer);
    setAnalyzeStep(ANALYZING_STEPS.length - 1);

    setResult(res);
    const thumb = await makeThumb(image);
    if (prefs.autoSave) {
      addScan({
        resultId: res.id,
        confidence: res.confidence,
        severity: res.severity,
        image: thumb,
        date: Date.now(),
        bands: res.bands,
        stats: res.stats,
      });
    }
    setScanning(false);
    if (prefs.notifs) {
      if (res.id === "healthy") toast(t("resultHealthy") + " · " + res.confidence + "%", "info");
      else toast(t("resultDisease") + " · " + res.confidence + "%", "error");
    }
  };

  const info = result ? diseaseInfo(language, result.id) : null;
  const sevKey = result ? (result.severity === "severe" ? t("severe") : result.severity === "moderate" ? t("moderate") : t("mild")) : "";
  const sevColor = result ? SEV_COLORS[result.severity] : "#22c55e";

  const pixelStats = result
    ? [
        { label: t("greenPixels"), value: `${result.stats.green}%`, color: "#22c55e" },
        { label: t("darkPixels"), value: `${result.stats.dark + result.stats.black}%`, color: "#78350f" },
        { label: t("whitePixels"), value: `${result.stats.white}%`, color: "#cbd5e1" },
        { label: t("yellowPixels"), value: `${result.stats.yellow}%`, color: "#eab308" },
        { label: t("redPixels"), value: `${result.stats.red}%`, color: "#ef4444" },
      ]
    : [];

  return (
    <div className="scan-grid">
      {/* Left: upload / preview */}
      <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }}>
        <input
          ref={fileRef}
          type="file"
          accept="image/*"
          style={{ display: "none" }}
          onChange={(e) => handleFile(e.target.files[0])}
        />
        <input
          ref={camRef}
          type="file"
          accept="image/*"
          capture="environment"
          style={{ display: "none" }}
          onChange={(e) => handleFile(e.target.files[0])}
        />

        {!image ? (
          <div
            className={`upload-zone ${dragging ? "dragging" : ""}`}
            onClick={() => fileRef.current?.click()}
            onDragOver={(e) => {
              e.preventDefault();
              setDragging(true);
            }}
            onDragLeave={() => setDragging(false)}
            onDrop={(e) => {
              e.preventDefault();
              setDragging(false);
              handleFile(e.dataTransfer.files[0]);
            }}
          >
            <div className="cloud">
              <UploadCloud size={36} />
            </div>
            <h4>{t("uploadTitle")}</h4>
            <p>{t("uploadBody")}</p>
            <p style={{ fontSize: "0.78rem", opacity: 0.8 }}>{t("uploadHint")}</p>
            <div style={{ display: "flex", gap: 10, marginTop: 8, flexWrap: "wrap", justifyContent: "center" }}>
              <button
                className="btn btn-ghost"
                style={{ padding: "10px 20px", fontSize: "0.88rem" }}
                onClick={(e) => {
                  e.stopPropagation();
                  fileRef.current?.click();
                }}
              >
                <UploadCloud size={17} />
                {t("edit")}
              </button>
              <button
                className="btn btn-primary"
                style={{ padding: "10px 20px", fontSize: "0.88rem" }}
                onClick={(e) => {
                  e.stopPropagation();
                  camRef.current?.click();
                }}
              >
                <Camera size={17} />
                {t("edit")}
              </button>
            </div>
          </div>
        ) : (
          <div className="card" style={{ padding: 0, overflow: "hidden" }}>
            <div className="preview-wrap">
              <img src={image} alt="leaf preview" />
              <AnimatePresence>
                {scanning && (
                  <motion.div className="scanning-overlay" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
                    <div className="scan-ring">
                      <div className="ring" />
                      <div className="ring r2" />
                      <div className="ring r3" />
                      <div className="core" />
                    </div>
                    <div className="scan-status">{t("analyzing")}…</div>
                    <div style={{ fontSize: "0.85rem", opacity: 0.85, minHeight: 20 }}>
                      {t(ANALYZING_STEPS[analyzeStep])}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <div style={{ padding: 20 }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 16, flexWrap: "wrap", gap: 10 }}>
                <span className="chip">
                  <Leaf size={14} style={{ color: "#22c55e" }} />
                  {t("previewLabel")}
                </span>
                <div style={{ display: "flex", gap: 8 }}>
                  <button className="icon-btn" title={t("newScan")} onClick={() => { setImage(null); setResult(null); }}>
                    <RotateCcw size={17} />
                  </button>
                  <button className="icon-btn" title={t("edit")} onClick={() => fileRef.current?.click()}>
                    <UploadCloud size={17} />
                  </button>
                </div>
              </div>

              {!result && !scanning && (
                <button className="btn btn-primary" style={{ width: "100%" }} onClick={runAnalysis}>
                  <ScanLine size={19} />
                  {t("analyzeBtn")}
                </button>
              )}
            </div>
          </div>
        )}
      </motion.div>

      {/* Right: result */}
      <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1, duration: 0.4 }}>
        {!result ? (
          <div className="card" style={{ minHeight: 300, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", textAlign: "center", gap: 14, color: "var(--muted)" }}>
            <div className="big-icon">
              <Sparkles size={42} />
            </div>
            <h4 style={{ color: "var(--text-2)", fontSize: "1.1rem" }}>{t("resultDisease")}</h4>
            <p style={{ maxWidth: "36ch", fontSize: "0.92rem" }}>
              {t("scanCtaBody")}
            </p>
            <span className="chip">
              <ShieldCheck size={14} style={{ color: "#22c55e" }} />
              {ENGINE_VERSION}
            </span>
          </div>
        ) : (
          <motion.div className="card result-card" initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.45 }}>
            <div className="result-head">
              <div
                className="result-icon"
                style={{
                  background: result.id === "healthy" ? "rgba(34,197,94,0.15)" : "rgba(239,68,68,0.13)",
                  color: result.id === "healthy" ? "#22c55e" : "#ef4444",
                }}
              >
                {result.id === "healthy" ? <Leaf size={30} /> : <AlertTriangle size={30} />}
              </div>
              <div style={{ flex: 1, minWidth: 180 }}>
                <span className={`badge ${result.id === "healthy" ? "badge-green" : "badge-red"}`}>
                  {result.id === "healthy" ? t("resultHealthy") : t("resultDisease")}
                </span>
                <h3 style={{ marginTop: 8 }}>{info.text.name}</h3>
                <div className="latin">{info.latin}</div>
              </div>
              <div style={{ textAlign: "right" }}>
                <span className="badge" style={{ background: `${sevColor}22`, color: sevColor, border: `1px solid ${sevColor}55` }}>
                  <Activity size={13} />
                  {t("severity")}: {sevKey}
                </span>
              </div>
            </div>

            <div className="conf-meter">
              <div className="row">
                <span>
                  <ShieldCheck size={14} style={{ verticalAlign: -2, marginRight: 4, color: "#22c55e" }} />
                  {t("confidence")}
                </span>
                <span>{result.confidence}%</span>
              </div>
              <div className="conf-bar">
                <i style={{ width: `${result.confidence}%` }} />
              </div>
            </div>

            <div className="spectral">
              <h5>
                <Activity size={15} />
                {t("spectralBands")}
              </h5>
              <SpectralChart bands={result.bands} />
              <div className="legend">
                <span><i style={{ background: "#ef4444" }} />{t("bandR")}</span>
                <span><i style={{ background: "#22c55e" }} />{t("bandG")}</span>
                <span><i style={{ background: "#3b82f6" }} />{t("bandB")}</span>
                <span><i style={{ background: "#a855f7" }} />{t("bandNIR")}</span>
              </div>
              <div style={{ fontSize: "0.78rem", color: "var(--muted)", marginTop: 8 }}>
                NDVI≈{result.bands.ndvi} · {t("spectralLegend")}
              </div>
            </div>

            <div className="info-section">
              <h5>
                <CheckCircle2 size={16} style={{ color: "#22c55e" }} />
                {t("cause")}
              </h5>
              <p style={{ fontSize: "0.92rem", lineHeight: 1.6, color: "var(--text-2)" }}>{info.text.cause}</p>
            </div>

            <div className="info-section">
              <h5>
                <AlertTriangle size={16} style={{ color: "#f59e0b" }} />
                {t("symptoms")}
              </h5>
              <ul>
                {info.text.symptoms.map((s, i) => (
                  <li key={i}>
                    <XCircle size={16} style={{ color: "#ef4444" }} />
                    {s}
                  </li>
                ))}
              </ul>
            </div>

            <div className="info-section">
              <h5>
                <Info size={16} style={{ color: "#0ea5e9" }} />
                {t("treatment")}
              </h5>
              <ul>
                {info.text.treatment.map((s, i) => (
                  <li key={i}>
                    <CheckCircle2 size={16} style={{ color: "#22c55e" }} />
                    {s}
                  </li>
                ))}
              </ul>
            </div>

            <div className="pixel-stats">
              {pixelStats.map((p) => (
                <div className="pixel-stat" key={p.label}>
                  <b style={{ color: p.color }}>{p.value}</b>
                  <span>{p.label}</span>
                </div>
              ))}
            </div>

            <div className="actions-row">
              <button className="btn btn-primary" onClick={() => { setImage(null); setResult(null); }}>
                <RefreshCw size={18} />
                {t("scanAgain")}
              </button>
              <button
                className="btn btn-ghost"
                onClick={async () => {
                  addScan({
                    resultId: result.id,
                    confidence: result.confidence,
                    severity: result.severity,
                    image: await makeThumb(image),
                    date: Date.now(),
                    bands: result.bands,
                    stats: result.stats,
                  });
                  toast(t("savedToast"));
                }}
              >
                <CheckCircle2 size={18} />
                {t("save")}
              </button>
            </div>
          </motion.div>
        )}
      </motion.div>
    </div>
  );
}