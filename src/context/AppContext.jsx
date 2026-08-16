import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { translate } from "../i18n.js";

const AppContext = createContext(null);

const LS = {
  user: "mga_user",
  token: "mga_token",
  theme: "mga_theme",
  lang: "mga_lang",
  scans: "mga_scans",
  prefs: "mga_prefs",
};

function load(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}
function save(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch {
    /* storage full or unavailable */
  }
}

export function AppProvider({ children }) {
  const [view, setView] = useState("splash");
  const [user, setUser] = useState(() => load(LS.user, null));
  const [theme, setTheme] = useState(() => load(LS.theme, "dark"));
  const [language, setLanguage] = useState(() => load(LS.lang, "en"));
  const [scans, setScans] = useState(() => load(LS.scans, []));
  const [prefs, setPrefs] = useState(() => load(LS.prefs, { notifs: true, autoSave: true }));
  const [toasts, setToasts] = useState([]);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const token = params.get("auth");
    if (token) {
      const email = params.get("email") || "";
      const name = params.get("name") || "Farmer";
      setUser({ email, name, since: Date.now() });
      save(LS.token, token);
      setView("app");
      window.history.replaceState({}, "", window.location.pathname);
    }
  }, []);

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    save(LS.theme, theme);
  }, [theme]);

  useEffect(() => {
    document.documentElement.setAttribute("lang", language);
    save(LS.lang, language);
  }, [language]);

  useEffect(() => {
    save(LS.user, user);
  }, [user]);

  useEffect(() => {
    save(LS.scans, scans);
  }, [scans]);

  useEffect(() => {
    save(LS.prefs, prefs);
  }, [prefs]);

  const t = useCallback((key) => translate(language, key), [language]);

  const toast = useCallback((message, type = "success") => {
    const id = Date.now() + Math.random();
    setToasts((prev) => [...prev, { id, message, type }]);
    setTimeout(() => {
      setToasts((prev) => prev.filter((x) => x.id !== id));
    }, 3400);
  }, []);

  const login = useCallback((email, name, token) => {
    const displayName = (name || "").trim() || "Farmer";
    setUser({ email, name: displayName, since: Date.now() });
    save(LS.token, token);
    setView("app");
  }, []);

  const logout = useCallback(() => {
    setUser(null);
    save(LS.token, "");
    setView("landing");
  }, []);

  const toggleTheme = useCallback(() => {
    setTheme((prev) => (prev === "light" ? "dark" : "light"));
  }, []);

  const setLang = useCallback((code) => setLanguage(code), []);

  const updateUser = useCallback((patch) => {
    setUser((prev) => ({ ...prev, ...patch }));
  }, []);

  const addScan = useCallback((scan) => {
    setScans((prev) => [{ ...scan, id: Date.now() + Math.random() }, ...prev].slice(0, 200));
  }, []);

  const deleteScan = useCallback((id) => {
    setScans((prev) => prev.filter((s) => s.id !== id));
  }, []);

  const clearScans = useCallback(() => setScans([]), []);

  const updatePrefs = useCallback((patch) => {
    setPrefs((prev) => ({ ...prev, ...patch }));
  }, []);

  const value = useMemo(
    () => ({
      view,
      setView,
      user,
      login,
      logout,
      theme,
      toggleTheme,
      language,
      setLang,
      t,
      scans,
      addScan,
      deleteScan,
      clearScans,
      prefs,
      updatePrefs,
      toasts,
      toast,
      updateUser,
    }),
    [view, user, theme, language, scans, prefs, toasts, t, login, logout, toggleTheme, setLang, addScan, deleteScan, clearScans, updatePrefs, toast, updateUser]
  );

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp() {
  return useContext(AppContext);
}