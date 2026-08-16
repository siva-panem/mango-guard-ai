import { Suspense, lazy, useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowLeft, MessageSquareText, ShieldCheck, Loader2 } from "lucide-react";
import Logo from "./Logo.jsx";
import { useApp } from "../context/AppContext.jsx";

const MangoScene = lazy(() => import("./three/MangoScene.jsx"));

const CODES = [
  { code: "+91", country: "India" },
  { code: "+880", country: "Bangladesh" },
  { code: "+1", country: "USA" },
  { code: "+234", country: "Nigeria" },
  { code: "+92", country: "Pakistan" },
  { code: "+66", country: "Thailand" },
  { code: "+27", country: "South Africa" },
  { code: "+52", country: "Mexico" },
];

export default function Login() {
  const { t, login, toast, setView } = useApp();
  const [step, setStep] = useState("phone");
  const [countryCode, setCountryCode] = useState("+91");
  const [phone, setPhone] = useState("");
  const [name, setName] = useState("");
  const [otp, setOtp] = useState(["", "", "", "", "", ""]);
  const [generatedOtp, setGeneratedOtp] = useState("");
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

  const sendOtp = () => {
    const digits = phone.replace(/\D/g, "");
    if (digits.length < 7) {
      setError(t("phoneRequired"));
      return;
    }
    setError("");
    setSending(true);
    setTimeout(() => {
      const code = String(Math.floor(100000 + Math.random() * 900000));
      setGeneratedOtp(code);
      setTimer(30);
      setSending(false);
      setStep("otp");
      setOtp(["", "", "", "", "", ""]);
      toast(`${t("otpSentToast")} · ${t("otpSent")} ${countryCode} ${digits}`);
    }, 900);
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

  const verifyOtp = () => {
    const code = otp.join("");
    if (code.length < 6) {
      setError(t("otpRequired"));
      return;
    }
    setVerifying(true);
    setTimeout(() => {
      if (code === generatedOtp) {
        login(`${countryCode} ${phone}`, code, name);
        toast(t("welcomeToast"), "success");
      } else {
        setError(t("otpError"));
        setOtp(["", "", "", "", "", ""]);
        inputRefs.current[0]?.focus();
      }
      setVerifying(false);
    }, 800);
  };

  return (
    <div className="auth-wrap">
      <div className="canvas-wrap">
        <Suspense fallback={null}>
          <MangoScene />
        </Suspense>
      </div>
      <div className="scrim" />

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
          {step === "phone" ? (
            <motion.div key="phone" initial={{ opacity: 0, x: -24 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -24 }} transition={{ duration: 0.3 }}>
              <div className="field">
                <label>{t("phoneLabel")}</label>
                <div className="control">
                  <select value={countryCode} onChange={(e) => setCountryCode(e.target.value)}>
                    {CODES.map((c) => (
                      <option key={c.code} value={c.code}>
                        {c.code} · {c.country}
                      </option>
                    ))}
                  </select>
                  <input
                    type="tel"
                    inputMode="numeric"
                    maxLength={13}
                    placeholder={t("phonePlaceholder")}
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    onKeyDown={(e) => e.key === "Enter" && sendOtp()}
                  />
                </div>
              </div>
              <div className="field">
                <label>{t("displayName")} <span style={{ textTransform: "none", fontWeight: 400, color: "var(--muted)" }}>({t("optional")})</span></label>
                <input
                  type="text"
                  placeholder={t("namePlaceholder")}
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                />
              </div>
              {error && <p style={{ color: "#ef4444", fontSize: "0.88rem", marginBottom: 12 }}>{error}</p>}
              <button className="btn btn-primary" style={{ width: "100%" }} onClick={sendOtp} disabled={sending}>
                {sending ? <Loader2 size={19} className="spin" /> : <MessageSquareText size={19} />}
                {t("sendOtp")}
              </button>
            </motion.div>
          ) : (
            <motion.div key="otp" initial={{ opacity: 0, x: 24 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 24 }} transition={{ duration: 0.3 }}>
              <div className="otp-demo">
                <ShieldCheck size={18} />
                <span>
                  {t("demoOtp")} <code>{generatedOtp}</code>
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
              <div className="auth-foot">{t("demoNotice")}</div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}