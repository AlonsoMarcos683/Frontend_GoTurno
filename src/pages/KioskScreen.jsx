import { useEffect, useMemo, useState } from "react";
import { api } from "../lib/api";

export default function KioskScreen() {
  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [err, setErr] = useState("");

  const [ticketInfo, setTicketInfo] = useState(null); 
  const [creatingId, setCreatingId] = useState(null);

  
  useEffect(() => {
    let mounted = true;
    (async () => {
      try {
        setLoading(true);
        setErr("");
        const data = await api.services();
        if (mounted) setServices(Array.isArray(data) ? data : []);
      } catch (e) {
        if (mounted) setErr("No se pudieron cargar los servicios (revisa Laravel /api/services).");
      } finally {
        if (mounted) setLoading(false);
      }
    })();
    return () => (mounted = false);
  }, []);

  
  async function handleSelect(service) {
    try {
      setErr("");
      setCreatingId(service.id);
      const res = await api.createTicket(service.id);
      
      setTicketInfo(res?.ticket ? res : { ticket: null });
    } catch (e) {
      setErr("No se pudo generar el turno (revisa Laravel /api/tickets).");
    } finally {
      setCreatingId(null);
    }
  }

  const rightTurn = useMemo(() => {
    const t = ticketInfo?.ticket;
    if (!t) return { code: "—", desk: "Ventanilla —", service: "—" };
    return {
      code: t.code ?? "—",
      desk: t.desk?.name ? t.desk.name : "Ventanilla —",
      service: t.service?.name ? t.service.name : "—",
    };
  }, [ticketInfo]);

  return (
    <div className="panel2">
      {/* IZQUIERDA */}
      <section className="card">
        <div className="cardHeader">
          <div className="cardTitle">Seleccione su servicio</div>
          <div className="cardSub">Toque una opción</div>
        </div>

        <div className="cardBody">
          {loading && <div className="muted">Cargando servicios…</div>}

          {!loading && services.length === 0 && (
            <div className="muted">
              No hay servicios disponibles. Verifica que Laravel devuelva datos en <b>/api/services</b>.
            </div>
          )}

          {err && (
            <div style={{ marginBottom: 12, color: "#991B1B", fontWeight: 900 }}>
              {err}
            </div>
          )}

          <div className="kioskGrid">
            {services.map((s) => (
              <button
                key={s.id}
                type="button"
                className="serviceCard"
                onClick={() => handleSelect(s)}
                disabled={creatingId === s.id}
                style={{
                  textAlign: "left",
                  width: "100%",
                  opacity: creatingId === s.id ? 0.7 : 1,
                }}
              >
                <div className="serviceTitle" style={{ fontSize: 22 }}>
                  {s.name}
                </div>
                <div className="serviceDesc">
                  Prefijo: <b>{s.prefix ?? "—"}</b>
                  {creatingId === s.id ? " • Generando turno…" : ""}
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* DERECHA */}
      <section className="card">
        <div className="cardHeader">
          <div className="cardTitle">Su turno</div>
          <div className="cardSub">{rightTurn.service}</div>
        </div>

        <div className="cardBody">
          <div className="bigTurnBox">
            <div className="bigTurnLabel">Turno</div>
            <div className="bigTurnValue">{rightTurn.code}</div>

            <div className="bigDesk">{rightTurn.desk}</div>

            <div className="muted" style={{ marginTop: 10 }}>
              Al seleccionar un servicio, se asigna automáticamente la ventanilla que lo atiende.
            </div>

            <div className="btnRow" style={{ marginTop: 16 }}>
              <button
                className="btn"
                type="button"
                onClick={() => setTicketInfo(null)}
                style={{ minWidth: 190 }}
              >
                Nuevo turno
              </button>

<button
  className="btn btnPrimary"
  type="button"
  onClick={() => {
    if (!ticketInfo?.ticket) return;
    sessionStorage.setItem("lastTicket", JSON.stringify(ticketInfo.ticket));
   window.open("/print", "_blank", "width=360,height=640");
  }}
>
  Imprimir
</button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}