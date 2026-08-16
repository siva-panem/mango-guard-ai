import { useApp } from "./context/AppContext.jsx";
import Splash from "./components/Splash.jsx";
import Landing from "./components/Landing.jsx";
import Login from "./components/Login.jsx";
import Dashboard from "./components/Dashboard.jsx";

export default function App() {
  const { view } = useApp();

  if (view === "splash") return <Splash />;
  if (view === "landing") return <Landing />;
  if (view === "login") return <Login />;
  return <Dashboard />;
}