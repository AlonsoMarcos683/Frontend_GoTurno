import { Routes, Route, Navigate, useLocation } from "react-router-dom";
import { useEffect, useState } from "react";
import { useAuth } from "./auth/AuthContext";
import ProtectedRoute from "./auth/ProtectedRoute";

import PublicScreen from "./pages/PublicScreen.jsx";
import KioskScreen from "./pages/KioskScreen.jsx";
import OperatorScreen from "./pages/OperatorScreen.jsx";
import LoginScreen from "./pages/LoginScreen.jsx";
import AdminScreen from "./pages/AdminScreen.jsx";
import PrintTicket from "./pages/PrintTicket.jsx";

function pad(n) {
  return n < 10 ? "0" + n : "" + n;
}

export default function App() {
  const { user, logout } = useAuth();
  const location = useLocation();


  const isPrint = location.pathname === "/print";

  const [clock, setClock] = useState("--:--");
  const [dateText, setDateText] = useState("—");

  useEffect(() => {
    const months = ["ene", "feb", "mar", "abr", "may", "jun", "jul", "ago", "sep", "oct", "nov", "dic"];
    const t = setInterval(() => {
      const d = new Date();
      setClock(pad(d.getHours()) + ":" + pad(d.getMinutes()));
      setDateText(`${d.getDate()} ${months[d.getMonth()]} ${d.getFullYear()}`);
    }, 1000);
    return () => clearInterval(t);
  }, []);

  function handleLogout() {
    logout();
  }

  return (
    <div className="app">
      {/* HEADER */}
      {!isPrint && (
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
              <span className="pillTop">
                <span className="dot" /> Sistema en línea
              </span>

              {user && (
                <span className="pillTop">
                  {user.name} ({user.role})
                </span>
              )}

              <span className="pillTop">{clock}</span>

              {user && (
                <button onClick={handleLogout} className="btn" style={{ marginLeft: 10 }}>
                  Salir
                </button>
              )}
            </div>
          </div>
        </header>
      )}

      {/* MAIN */}
      <main className={isPrint ? "" : "container"}>
        <Routes>
          {/* LOGIN */}
          <Route
            path="/"
            element={
              user ? (
                user.role === "admin" ? (
                  <Navigate to="/admin" replace />
                ) : (
                  <Navigate to="/operador" replace />
                )
              ) : (
                <LoginScreen />
              )
            }
          />

          {/* PANTALLAS */}
          <Route path="/public" element={<PublicScreen />} />
          <Route path="/kiosco" element={<KioskScreen />} />
          <Route path="/print" element={<PrintTicket />} />

          {/* OPERADOR */}
          <Route
            path="/operador"
            element={
              <ProtectedRoute allowRoles={["operator", "admin"]}>
                <OperatorScreen />
              </ProtectedRoute>
            }
          />

          {/* ADMIN */}
          <Route
            path="/admin"
            element={
              <ProtectedRoute allowRoles={["admin"]}>
                <AdminScreen />
              </ProtectedRoute>
            }
          />

          {/* 404 */}
          <Route
            path="*"
            element={
              <div className="card">
                <div className="cardBody">404 - Not Found</div>
              </div>
            }
          />
        </Routes>
      </main>

      {/* FOOTER */}
      {!isPrint && (
        <footer className="footer">
          <span>GoTurno ©</span>
          <span>{dateText}</span>
        </footer>
      )}
    </div>
  );
}