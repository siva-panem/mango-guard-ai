import { useState } from "react";
import { motion } from "framer-motion";
import {
  Palette,
  Languages,
  User,
  Bell,
  ShieldCheck,
  Info,
  LogOut,
  Check,
  Pencil,
} from "lucide-react";
import { useApp } from "../context/AppContext.jsx";
import { LANGS } from "../i18n.js";
import { ENGINE_VERSION } from "../lib/analyzer.js";

export default function SettingsPage() {
  const {
    t,
    theme,
    toggleTheme,
    language,
    setLang,
    user,
    updateUser,
    prefs,
    updatePrefs,
    logout,
    toast,
  } = useApp();
  const [editingName, setEditingName] = useState(false);
  const [nameDraft, setNameDraft] = useState(user?.name || "");
  const [showLogout, setShowLogout] = useState(false);

  const initials = (user?.name || "F")
    .split(" ")
    .map((w) => w[0])
    .slice(0, 2)
    .join("")
    .toUpperCase();

  const saveName = () => {
    updateUser({ name: nameDraft.trim() || user?.name });
    setEditingName(false);
    toast(t("savedToast"));
  };

  return (
    <div>
      <div className="greet">
        <div>
          <h1>{t("settingsTitle")}</h1>
          <p>{t("settingsTitle")} · {t("appName")}</p>
        </div>
      </div>

      <div className="settings-grid">
        <motion.div className="card settings-card" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4 }}>
          <h3>
            <Palette size={18} style={{ color: "#22c55e" }} />
            {t("appearance")}
          </h3>
          <div className="sub">{t("appearanceSub")}</div>

          <div className="setting-row">
            <div className="info">
              <b>{t("nightMode")}</b>
              <span>{t("nightModeSub")}</span>
            </div>
            <div className={`switch ${theme === "dark" ? "on" : ""}`} onClick={toggleTheme}>
              <div className="knob" />
            </div>
          </div>
        </motion.div>

        <motion.div className="card settings-card" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.08, duration: 0.4 }}>
          <h3>
            <Languages size={18} style={{ color: "#0ea5e9" }} />
            {t("language")}
          </h3>
          <div className="sub">{t("languageSub")}</div>

          <div className="lang-grid">
            {LANGS.map((l) => (
              <button
                key={l.code}
                className={`lang-opt ${language === l.code ? "active" : ""}`}
                onClick={() => setLang(l.code)}
              >
                <span
                  className="flag"
                  style={{
                    display: "inline-flex",
                    alignItems: "center",
                    justifyContent: "center",
                    width: 34,
                    height: 34,
                    borderRadius: 10,
                    background: language === l.code ? "rgba(34,197,94,0.18)" : "var(--surface)",
                    border: "1px solid var(--border-strong)",
                    fontSize: "0.8rem",
                    fontWeight: 800,
                    color: language === l.code ? "#22c55e" : "var(--muted)",
                    flexShrink: 0,
                  }}
                >
                  {l.flag}
                </span>
                <span style={{ textAlign: "left" }}>
                  <b>{l.native}</b>
                  <span>{l.name}</span>
                </span>
                {language === l.code && <Check size={17} style={{ marginLeft: "auto", color: "#22c55e" }} />}
              </button>
            ))}
          </div>
        </motion.div>

        <motion.div className="card settings-card" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.16, duration: 0.4 }}>
          <h3>
            <User size={18} style={{ color: "#f59e0b" }} />
            {t("account")}
          </h3>
          <div className="sub">{t("accountSub")}</div>

          <div style={{ display: "flex", gap: 16, alignItems: "center", marginBottom: 8 }}>
            <div className="avatar" style={{ width: 58, height: 58, fontSize: "1.2rem", borderRadius: 18 }}>{initials}</div>
            <div>
              {editingName ? (
                <div style={{ display: "flex", gap: 8 }}>
                  <input
                    value={nameDraft}
                    onChange={(e) => setNameDraft(e.target.value)}
                    placeholder={t("namePlaceholder")}
                    style={{ padding: "9px 14px", borderRadius: 12, border: "1.5px solid var(--border-strong)", background: "var(--input-bg)", color: "var(--text)", outline: "none", width: 180 }}
                    onKeyDown={(e) => e.key === "Enter" && saveName()}
                  />
                  <button className="btn btn-primary" style={{ padding: "8px 16px", fontSize: "0.85rem" }} onClick={saveName}>
                    {t("save")}
                  </button>
                  <button className="btn btn-ghost" style={{ padding: "8px 16px", fontSize: "0.85rem" }} onClick={() => setEditingName(false)}>
                    {t("cancel")}
                  </button>
                </div>
              ) : (
                <>
                  <b style={{ display: "block", fontSize: "1.05rem" }}>{user?.name}</b>
                  <span style={{ fontSize: "0.82rem", color: "var(--muted)" }}>{user?.phone}</span>
                </>
              )}
            </div>
            {!editingName && (
              <button className="icon-btn" style={{ marginLeft: "auto" }} onClick={() => { setNameDraft(user?.name || ""); setEditingName(true); }} title={t("edit")}>
                <Pencil size={16} />
              </button>
            )}
          </div>

          <div className="setting-row">
            <div className="info">
              <b>{t("phone")}</b>
              <span>{user?.phone}</span>
            </div>
            <span className="badge badge-green">
              <ShieldCheck size={13} />
              OTP
            </span>
          </div>
        </motion.div>

        <motion.div className="card settings-card" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.24, duration: 0.4 }}>
          <h3>
            <Bell size={18} style={{ color: "#a855f7" }} />
            {t("preferences")}
          </h3>
          <div className="sub">{t("prefsSub")}</div>

          <div className="setting-row">
            <div className="info">
              <b>{t("scanNotifs")}</b>
              <span>{t("scanNotifsSub")}</span>
            </div>
            <div className={`switch ${prefs.notifs ? "on" : ""}`} onClick={() => updatePrefs({ notifs: !prefs.notifs })}>
              <div className="knob" />
            </div>
          </div>

          <div className="setting-row">
            <div className="info">
              <b>{t("autoSave")}</b>
              <span>{t("autoSaveSub")}</span>
            </div>
            <div className={`switch ${prefs.autoSave ? "on" : ""}`} onClick={() => updatePrefs({ autoSave: !prefs.autoSave })}>
              <div className="knob" />
            </div>
          </div>
        </motion.div>

        <motion.div className="card settings-card" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.32, duration: 0.4 }}>
          <h3>
            <ShieldCheck size={18} style={{ color: "#22c55e" }} />
            {t("data")}
          </h3>
          <div className="sub">{t("dataSub")}</div>
          <p style={{ fontSize: "0.88rem", lineHeight: 1.65, color: "var(--text-2)", background: "var(--surface-2)", border: "1px solid var(--border)", borderRadius: 14, padding: 14 }}>
            {t("dataNote")}
          </p>
        </motion.div>

        <motion.div className="card settings-card" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4, duration: 0.4 }}>
          <h3>
            <Info size={18} style={{ color: "#0ea5e9" }} />
            {t("about")}
          </h3>
          <div className="sub">{t("aboutSub")}</div>

          <div className="setting-row">
            <div className="info">
              <b>{t("modelInfo")}</b>
              <span>{ENGINE_VERSION}</span>
            </div>
          </div>
          <div className="setting-row">
            <div className="info">
              <b>{t("version")}</b>
              <span>1.0.0</span>
            </div>
          </div>
          <div className="setting-row">
            <div className="info">
              <b>{t("demoNotice")}</b>
            </div>
          </div>

          <button className="btn btn-danger" style={{ width: "100%", marginTop: 18 }} onClick={() => setShowLogout(true)}>
            <LogOut size={18} />
            {t("logout")}
          </button>
        </motion.div>
      </div>

      {showLogout && (
        <div className="modal-backdrop" onClick={() => setShowLogout(false)}>
          <motion.div className="modal" initial={{ scale: 0.9, y: 20 }} animate={{ scale: 1, y: 0 }} onClick={(e) => e.stopPropagation()}>
            <h3>{t("logoutConfirmTitle")}</h3>
            <p>{t("logoutConfirmBody")}</p>
            <div className="actions">
              <button className="btn btn-ghost" onClick={() => setShowLogout(false)}>
                {t("logoutCancel")}
              </button>
              <button
                className="btn btn-danger"
                onClick={() => {
                  setShowLogout(false);
                  logout();
                }}
              >
                <LogOut size={17} />
                {t("logoutYes")}
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </div>
  );
}