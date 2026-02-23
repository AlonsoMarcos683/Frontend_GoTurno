import { Routes, Route } from "react-router-dom";
import PublicScreen from "./pages/PublicScreen.jsx";
import KioskScreen from "./pages/KioskScreen.jsx";
import OperatorScreen from "./pages/OperatorScreen.jsx";
import LoginScreen from "./pages/LoginScreen.jsx";
import AdminScreen from "./pages/AdminScreen.jsx";
import { useEffect, useState } from "react";

function pad(n){ return (n < 10 ? "0"+n : ""+n); }

export default function App(){
  const [clock, setClock] = useState("--:--");
  const [dateText, setDateText] = useState("—");

  useEffect(() => {
    const months = ["ene","feb","mar","abr","may","jun","jul","ago","sep","oct","nov","dic"];
    const t = setInterval(() => {
      const d = new Date();
      setClock(pad(d.getHours()) + ":" + pad(d.getMinutes()));
      setDateText(`${d.getDate()} ${months[d.getMonth()]} ${d.getFullYear()}`);
    }, 1000);
    return () => clearInterval(t);
  }, []);

  return (
    <div className="app">
      <header className="topbar">
        <div className="topbarInner">
          <div className="brand">
            <div className="logo">GT</div>
            <div>
              <div className="brandTitle">GoTurno</div>
              <div className="brandSub">Sistema de gestión de turnos</div>
            </div>
          </div>

          <div className="topRight">
            <span className="pillTop"><span className="dot" /> Sistema en línea</span>
            <span className="pillTop">{clock}</span>
          </div>
        </div>
      </header>

      <main className="container">
        <Routes>
          <Route path="/" element={<LoginScreen />} />
          <Route path="/public" element={<PublicScreen />} />
          <Route path="/kiosco" element={<KioskScreen />} />
          <Route path="/operador" element={<OperatorScreen />} />
          <Route path="/admin" element={<AdminScreen />} />
          <Route path="*" element={<div className="card"><div className="cardBody">404 - Not Found</div></div>} />
        </Routes>
      </main>

      <footer className="footer">
        <span>GoTurno ©</span>
        <span>{dateText}</span>
      </footer>
    </div>
  );
}
