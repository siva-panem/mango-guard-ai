import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowLeft, Mail, ShieldCheck, Loader2 } from "lucide-react";
import Logo from "./Logo.jsx";
import { useApp } from "../context/AppContext.jsx";

function GoogleIcon() {
  return (
    <svg width="19" height="19" viewBox="0 0 48 48">
      <path fill="#FFC107" d="M43.6 20.1H42V20H24v8h11.3C33.7 32.7 29.2 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.9 1.2 8 3l5.7-5.7C34.3 6.1 29.4 4 24 4 13 4 4 13 4 24s9 20 20 20 20-9 20-20c0-1.3-.1-2.6-.4-3.9z" />
      <path fill="#FF3D00" d="M6.3 14.7l6.6 4.8C14.7 15.1 19 12 24 12c3.1 0 5.9 1.2 8 3l5.7-5.7C34.3 6.1 29.4 4 24 4 16.3 4 9.7 8.3 6.3 14.7z" />
      <path fill="#4CAF50" d="M24 44c5.2 0 10-2 13.6-5.2l-6.3-5.3C29.2 35.1 26.7 36 24 36c-5.2 0-9.6-3.3-11.3-8l-6.5 5C9.5 39.6 16.2 44 24 44z" />
      <path fill="#1976D2" d="M43.6 20.1H42V20H24v8h11.3c-.8 2.3-2.3 4.3-4.1 5.7l6.3 5.3C40.9 37.4 44 32.6 44 24c0-1.3-.1-2.6-.4-3.9z" />
    </svg>
  );
}

export default function Login() {
  const { t, login, toast, setView } = useApp();
  const [step, setStep] = useState("email");
  const [email, setEmail] = useState("");
  const [name, setName] = useState("");
  const [otp, setOtp] = useState(["", "", "", "", "", ""]);
  const [otpToken, setOtpToken] = useState("");
  const [timer, setTimer] = useState(0);
  const [error, setError] = useState("");
  const [sending, setSending] = useState(false);
  const [verifying, setVerifying] = useState(false);
  const inputRefs = useRef([]);

  useEffect(() => {
    if (timer <= 0) return;
    const id = setInterval(() => setTimer((x) => x - 1), 1000);
    return () => clearInterval(id);
  }, [timer]);

  const sendOtp = async () => {
    const clean = email.trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(clean)) {
      setError(t("emailRequired"));
      return;
    }
    setError("");
    setSending(true);
    try {
      const r = await fetch("/api/send-otp", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: clean, name }),
      });
      const data = await r.json().catch(() => ({}));
      if (!r.ok) {
        setError(data.error === "not_configured" ? t("otpNotConfigured") : t("otpFailed"));
        return;
      }
      setOtpToken(data.token);
      setTimer(30);
      setStep("otp");
      setOtp(["", "", "", "", "", ""]);
      toast(`${t("otpSentToast")} · ${t("otpSent")} ${clean}`);
    } catch {
      setError(t("otpFailed"));
    } finally {
      setSending(false);
    }
  };

  const handleOtpChange = (i, value) => {
    const digit = value.replace(/\D/g, "").slice(-1);
    const next = [...otp];
    next[i] = digit;
    setOtp(next);
    if (digit && i < 5) inputRefs.current[i + 1]?.focus();
    if (!digit && i > 0) inputRefs.current[i - 1]?.focus();
  };

  const handlePaste = (e) => {
    const text = e.clipboardData.getData("text").replace(/\D/g, "").slice(0, 6);
    if (!text) return;
    const next = [...otp];
    text.split("").forEach((d, i) => (next[i] = d));
    setOtp(next);
    inputRefs.current[Math.min(text.length, 5)]?.focus();
  };

  const verifyOtp = async () => {
    const code = otp.join("");
    if (code.length < 6) {
      setError(t("otpRequired"));
      return;
    }
    setVerifying(true);
    try {
      const r = await fetch("/api/verify-otp", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ token: otpToken, code, name }),
      });
      const data = await r.json().catch(() => ({}));
      if (!r.ok) {
        setError(t("otpError"));
        setOtp(["", "", "", "", "", ""]);
        inputRefs.current[0]?.focus();
        return;
      }
      login(data.email, data.name, data.token);
      toast(t("welcomeToast"), "success");
    } catch {
      setError(t("verifyFailed"));
    } finally {
      setVerifying(false);
    }
  };

  return (
    <div className="auth-wrap">
      <motion.div className="auth-card glass" initial={{ opacity: 0, y: 40, scale: 0.96 }} animate={{ opacity: 1, y: 0, scale: 1 }} transition={{ duration: 0.6, ease: "easeOut" }}>
        <button className="icon-btn" style={{ position: "absolute", top: 18, left: 18 }} onClick={() => setView("landing")} title="Back">
          <ArrowLeft size={19} />
        </button>

        <div className="auth-head">
          <div className="logo-wrap">
            <Logo size={64} />
          </div>
          <h2>{t("loginTitle")}</h2>
          <p>{t("loginSub")}</p>
        </div>

        <AnimatePresence mode="wait">
          {step === "email" ? (
            <motion.div key="email" initial={{ opacity: 0, x: -24 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -24 }} transition={{ duration: 0.3 }}>
              <a className="btn btn-google btn-block" href="/api/google-auth">
                <GoogleIcon />
                {t("continueWithGoogle")}
              </a>
              <div className="or-divider">
                <span>{t("orContinue")}</span>
              </div>
              <div className="field">
                <label>{t("emailLabel")}</label>
                <input
                  type="email"
                  inputMode="email"
                  placeholder={t("emailPlaceholder")}
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  onKeyDown={(e) => e.key === "Enter" && sendOtp()}
                />
              </div>
              <div className="field">
                <label>
                  {t("displayName")}{" "}
                  <span style={{ textTransform: "none", fontWeight: 400, color: "var(--muted)" }}>({t("optional")})</span>
                </label>
                <input type="text" placeholder={t("namePlaceholder")} value={name} onChange={(e) => setName(e.target.value)} />
              </div>
              {error && <p style={{ color: "#ef4444", fontSize: "0.88rem", marginBottom: 12 }}>{error}</p>}
              <button className="btn btn-primary" style={{ width: "100%" }} onClick={sendOtp} disabled={sending}>
                {sending ? <Loader2 size={19} className="spin" /> : <Mail size={19} />}
                {t("sendOtp")}
              </button>
            </motion.div>
          ) : (
            <motion.div key="otp" initial={{ opacity: 0, x: 24 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 24 }} transition={{ duration: 0.3 }}>
              <div className="otp-demo" style={{ background: "rgba(0,200,83,0.1)", borderColor: "rgba(0,200,83,0.25)" }}>
                <Mail size={18} />
                <span>
                  {t("otpSent")} <b>{email}</b>
                </span>
              </div>
              <div className="field">
                <label>{t("otpLabel")}</label>
                <div className={`otp-boxes ${error ? "shake" : ""}`}>
                  {otp.map((digit, i) => (
                    <input
                      key={i}
                      ref={(el) => (inputRefs.current[i] = el)}
                      type="tel"
                      inputMode="numeric"
                      maxLength={1}
                      value={digit}
                      onChange={(e) => handleOtpChange(i, e.target.value)}
                      onPaste={i === 0 ? handlePaste : undefined}
                      onKeyDown={(e) => {
                        if (e.key === "Backspace" && !digit && i > 0) inputRefs.current[i - 1]?.focus();
                        if (e.key === "Enter") verifyOtp();
                      }}
                    />
                  ))}
                </div>
              </div>
              {error && <p style={{ color: "#ef4444", fontSize: "0.88rem", marginBottom: 12 }}>{error}</p>}
              <button className="btn btn-primary" style={{ width: "100%" }} onClick={verifyOtp} disabled={verifying}>
                {verifying ? <Loader2 size={19} className="spin" /> : <ShieldCheck size={19} />}
                {t("verify")}
              </button>
              <div className="countdown">
                {timer > 0 ? (
                  <span>
                    {t("resendIn")} {timer}
                    {t("secs")}
                  </span>
                ) : (
                  <button onClick={sendOtp}>{t("resend")}</button>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}