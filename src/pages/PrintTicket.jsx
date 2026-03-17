import { useEffect, useMemo, useState } from "react";

export default function PrintTicket() {
  const [t, setT] = useState(null);

  const fecha = useMemo(() => {
    const d = new Date(t?.created_at ?? Date.now());
    return d.toLocaleString();
  }, [t]);

  useEffect(() => {
    const raw = sessionStorage.getItem("lastTicket");
    if (raw) setT(JSON.parse(raw));

    
    const id = setTimeout(() => window.print(), 350);
    return () => clearTimeout(id);
  }, []);

  if (!t) {
    return <div style={{ padding: 20 }}>No hay turno para imprimir.</div>;
  }

  return (
    <div className="printOnly">
      <div className="printWrap">
        <h1 className="printTitle">GoTurno</h1>
        <div className="printSub">Sistema de turnos</div>

        <div className="printLine" />

        <div className="printBig">{t.code}</div>

        <div className="printLine" />

        <div className="printRow">
          <b>Ventanilla:</b>
          <span>{t.desk?.name ?? "—"}</span>
        </div>

        <div className="printRow" style={{ alignItems: "flex-start" }}>
          <b>Servicio:</b>
          <span style={{ textAlign: "right" }}>{t.service?.name ?? "—"}</span>
        </div>

        <div className="printRow">
          <b>Fecha:</b>
          <span>{fecha}</span>
        </div>

        <div className="printLine" />

        <div className="printNote">
          Conserve su turno y espere a ser llamado.
        </div>

        <div className="printFoot">Gracias por su visita</div>
        <div style={{ height: "20mm" }} />
      </div>
    </div>
  );
}