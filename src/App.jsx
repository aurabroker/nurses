import { useState } from "react";
import ProtoNav from "./components/ProtoNav";
import LandingScreen      from "./screens/LandingScreen";
import LoginScreen        from "./screens/LoginScreen";
import RegisterScreen     from "./screens/RegisterScreen";
import APKScreen          from "./screens/APKScreen";
import FormScreen         from "./screens/FormScreen";
import ExtrasScreen       from "./screens/ExtrasScreen";
import RODOScreen         from "./screens/RODOScreen";
import ConfirmationScreen from "./screens/ConfirmationScreen";
import NurseDashboard     from "./screens/NurseDashboard";
import ChamberAdmin       from "./screens/ChamberAdmin";
import AgencyPanel        from "./screens/AgencyPanel";

export default function App() {
  const [screen, setScreen] = useState("landing");
  const go = s => setScreen(s);

  const renderScreen = () => {
    switch (screen) {
      case "landing":         return <LandingScreen go={go} />;
      case "login":           return <LoginScreen go={go} />;
      case "register":        return <RegisterScreen go={go} />;
      case "apk":             return <APKScreen go={go} />;
      case "form":            return <FormScreen go={go} />;
      case "extras":          return <ExtrasScreen go={go} />;
      case "rodo":            return <RODOScreen go={go} />;
      case "confirmation":    return <ConfirmationScreen go={go} />;
      case "nurse-dashboard": return <NurseDashboard />;
      case "chamber":         return <ChamberAdmin />;
      case "agency":          return <AgencyPanel />;
      default:                return <LandingScreen go={go} />;
    }
  };

  return (
    <div style={{ fontFamily: "'DM Sans', sans-serif" }}>
      {renderScreen()}
      <ProtoNav screen={screen} go={go} />
    </div>
  );
}
