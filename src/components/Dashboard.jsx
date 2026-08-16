import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Home as HomeIcon,
  ScanLine,
  History,
  BookOpen,
  FileText,
  Settings as SettingsIcon,
  LogOut,
  Moon,
  Sun,
  Menu,
  X,
  CheckCircle2,
  AlertTriangle,
  Info,
} from "lucide-react";
import Logo from "./Logo.jsx";
import { useApp } from "../context/AppContext.jsx";
import { LANGS } from "../i18n.js";
import HomePage from "../pages/Home.jsx";
import ScanPage from "../pages/Scan.jsx";
import HistoryPage from "../pages/History.jsx";
import LibraryPage from "../pages/Library.jsx";
import ReportsPage from "../pages/Reports.jsx";
import SettingsPage from "../pages/Settings.jsx";

export default function Dashboard() {
  const { t, theme, toggleTheme, language, setLang, user, logout, toasts } = useApp();
  const [page, setPage] = useState("home");
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [showLogoutModal, setShowLogoutModal] = useState(false);

  const nav = [
    { id: "home", icon: HomeIcon, label: t("navHome") },
    { id: "scan", icon: ScanLine, label: t("navScan") },
    { id: "history", icon: History, label: t("navHistory") },
    { id: "library", icon: BookOpen, label: t("navLibrary") },
    { id: "reports", icon: FileText, label: t("navReports") },
    { id: "settings", icon: SettingsIcon, label: t("navSettings") },
  ];

  const initials = (user?.name || "F")
    .split(" ")
    .map((w) => w[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();

  return (
    <div className="dash">
      {sidebarOpen && <div className="sidebar-backdrop" onClick={() => setSidebarOpen(false)} />}

      <aside className={`sidebar ${sidebarOpen ? "open" : ""}`}>
        <div className="brand">
          <Logo size={38} />
          <span>{t("appName")}</span>
        </div>

        <nav className="nav-list">
          {nav.map((n) => (
            <button
              key={n.id}
              className={`nav-item ${page === n.id ? "active" : ""}`}
              onClick={() => {
                setPage(n.id);
                setSidebarOpen(false);
              }}
            >
              <n.icon size={19} />
              {n.label}
            </button>
          ))}
        </nav>

        <div className="side-foot">
          <button className="nav-item" onClick={toggleTheme}>
            {theme === "light" ? <Moon size={19} /> : <Sun size={19} />}
            {theme === "light" ? t("nightMode") : t("appearance")}
          </button>
          <button className="nav-item" onClick={() => setShowLogoutModal(true)} style={{ color: "#ef4444" }}>
            <LogOut size={19} />
            {t("logout")}
          </button>
        </div>
      </aside>

      <div className="dash-main">
        <header className="topbar">
          <button className="icon-btn hamburger" onClick={() => setSidebarOpen(true)}>
            <Menu size={19} />
          </button>
          <h2>{nav.find((n) => n.id === page)?.label}</h2>

          <div style={{ position: "relative" }}>
            <select
              className="lang-select"
              value={language}
              onChange={(e) => setLang(e.target.value)}
              title={t("language")}
            >
              {LANGS.map((l) => (
                <option key={l.code} value={l.code}>
                  {l.flag} {l.native}
                </option>
              ))}
            </select>
          </div>

          <button className="icon-btn" onClick={toggleTheme} title={t("nightMode")}>
            {theme === "light" ? <Moon size={19} /> : <Sun size={19} />}
          </button>

          <div className="avatar" title={user?.name}>{initials}</div>
        </header>

        <main className="dash-content">
          <AnimatePresence mode="wait">
            <motion.div
              key={page}
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.3, ease: "easeOut" }}
            >
              {page === "home" && <HomePage goTo={setPage} />}
              {page === "scan" && <ScanPage />}
              {page === "history" && <HistoryPage goTo={setPage} />}
              {page === "library" && <LibraryPage />}
              {page === "reports" && <ReportsPage />}
              {page === "settings" && <SettingsPage />}
            </motion.div>
          </AnimatePresence>
        </main>
      </div>

      <AnimatePresence>
        {showLogoutModal && (
          <motion.div className="modal-backdrop" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <motion.div className="modal" initial={{ scale: 0.9, y: 20 }} animate={{ scale: 1, y: 0 }} exit={{ scale: 0.9, y: 20 }}>
              <h3>{t("logoutConfirmTitle")}</h3>
              <p>{t("logoutConfirmBody")}</p>
              <div className="actions">
                <button className="btn btn-ghost" onClick={() => setShowLogoutModal(false)}>
                  {t("logoutCancel")}
                </button>
                <button
                  className="btn btn-danger"
                  onClick={() => {
                    setShowLogoutModal(false);
                    logout();
                  }}
                >
                  <LogOut size={17} />
                  {t("logoutYes")}
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="toasts">
        <AnimatePresence>
          {toasts.map((tst) => (
            <motion.div
              key={tst.id}
              className="toast"
              initial={{ opacity: 0, x: 60 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 60 }}
            >
              <span
                className="t-icon"
                style={{
                  background:
                    tst.type === "success"
                      ? "rgba(34,197,94,0.15)"
                      : tst.type === "error"
                      ? "rgba(239,68,68,0.15)"
                      : "rgba(14,165,233,0.15)",
                  color: tst.type === "success" ? "#22c55e" : tst.type === "error" ? "#ef4444" : "#0ea5e9",
                }}
              >
                {tst.type === "success" ? <CheckCircle2 size={17} /> : tst.type === "error" ? <AlertTriangle size={17} /> : <Info size={17} />}
              </span>
              {tst.message}
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      {sidebarOpen && (
        <button className="icon-btn" style={{ position: "fixed", top: 16, left: 270, zIndex: 50 }} onClick={() => setSidebarOpen(false)}>
          <X size={19} />
        </button>
      )}
    </div>
  );
}