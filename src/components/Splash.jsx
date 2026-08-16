import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import Logo from "./Logo.jsx";
import { useApp } from "../context/AppContext.jsx";

const LOADER_MSGS = [
  "Initializing AI...",
  "Loading Machine Learning Models...",
  "Preparing Spectral Imaging...",
  "Optimizing Detection Engine...",
  "Almost Ready...",
];

export default function Splash() {
  const { setView, t } = useApp();
  const [shown, setShown] = useState(0);
  const [progress, setProgress] = useState(0);

  const title = t("appName");
  const titleDone = shown >= title.length;

  useEffect(() => {
    const timer = setTimeout(() => {
      const iv = setInterval(() => {
        setShown((n) => (n >= title.length ? n : n + 1));
      }, 55);
      return () => clearInterval(iv);
    }, 1900);
    return () => clearTimeout(timer);
  }, [title]);

  useEffect(() => {
    const iv = setInterval(() => {
      setProgress((p) => {
        if (p >= 100) {
          clearInterval(iv);
          setTimeout(() => setView("landing"), 500);
          return 100;
        }
        return Math.min(100, p + Math.random() * 12 + 6);
      });
    }, 260);
    return () => clearInterval(iv);
  }, [setView]);

  const msgIndex = Math.min(Math.floor(progress / 22), LOADER_MSGS.length - 1);

  return (
    <div className="splash" onClick={() => setView("landing")}>
      <div className="splash-inner">
        <motion.div
          className="logo-wrap"
          initial={{ opacity: 0, scale: 0.5, filter: "blur(6px)" }}
          animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
          transition={{ duration: 1, ease: [0.2, 0.8, 0.2, 1] }}
        >
          <Logo size={110} />
        </motion.div>

        <motion.h1
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.9, duration: 0.3 }}
        >
          {title.slice(0, shown)}
        </motion.h1>

        <motion.p
          className="tagline"
          initial={{ opacity: 0 }}
          animate={{ opacity: titleDone ? 1 : 0 }}
          transition={{ duration: 0.6 }}
        >
          {t("splashSub")}
        </motion.p>

        <div
          className="splash-loader"
          style={{ opacity: titleDone ? 1 : 0, transition: "opacity .5s ease" }}
        >
          <div className="meter">
            <div className="meter-fill" style={{ width: `${progress}%` }} />
          </div>
          <p className="meter-text">{LOADER_MSGS[msgIndex]}</p>
        </div>
      </div>
    </div>
  );
}