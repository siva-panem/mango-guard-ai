import { useApp } from "./context/AppContext.jsx";
import Splash from "./components/Splash.jsx";
import Landing from "./components/Landing.jsx";
import Login from "./components/Login.jsx";
import Dashboard from "./components/Dashboard.jsx";
import Atmosphere from "./components/Atmosphere.jsx";

export default function App() {
  const { view } = useApp();

  return (
    <>
      <Atmosphere />
      {view === "splash" ? <Splash /> : view === "landing" ? <Landing /> : view === "login" ? <Login /> : <Dashboard />}
    </>
  );
}