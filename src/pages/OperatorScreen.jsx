import { useEffect, useState } from "react";
import { api } from "../lib/api";
import { useAuth } from "../auth/AuthContext";

export default function OperatorScreen() {
  const { user } = useAuth();
  const deskId = user?.desk_id ?? null;

  const [desk, setDesk] = useState(null);
  const [current, setCurrent] = useState(null);
  const [queue, setQueue] = useState([]);
  const [loading, setLoading] = useState(true);
  const [err, setErr] = useState("");

  async function load() {
    if (!deskId) return;

    try {
      setErr("");
      setLoading(true);

      const data = await api.queue(deskId);

      setDesk(data?.desk ?? null);
      setCurrent(data?.current ?? null);
      setQueue(Array.isArray(data?.queue) ? data.queue : []);
    } catch (e) {
      setErr(String(e?.message || e));
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    
    if (!deskId) {
      setLoading(false);
      setDesk(null);
      setCurrent(null);
      setQueue([]);
      return;
    }

    load();
    const t = setInterval(load, 3000);
    return () => clearInterval(t);
    
  }, [deskId]);

  async function callNext() {
    if (!deskId) return;
    try {
      setErr("");
      await api.next(deskId);
      await load();
    } catch (e) {
      setErr(String(e?.message || e));
    }
  }

  async function doRecall() {
    if (!current?.id) return;
    try {
      setErr("");
      await api.recall(current.id);
      await load();
    } catch (e) {
      setErr(String(e?.message || e));
    }
  }

  async function finish() {
    if (!current?.id) return;
    try {
      setErr("");
      await api.finish(current.id);
      await load();
    } catch (e) {
      setErr(String(e?.message || e));
    }
  }

  
  if (!deskId) {
    return (
      <div className="panel2">
        <section className="card">
          <div className="cardHeader">
            <div className="cardTitle">Operador</div>
            <div className="cardSub">Sin ventanilla asignada</div>
          </div>
          <div className="cardBody">
            <div
              style={{
                padding: 14,
                borderRadius: 14,
                border: "1px solid var(--border)",
                background: "rgba(0,0,0,.02)",
                fontWeight: 800,
              }}
            >
              Tu usuario no tiene una ventanilla asignada (desk_id).
              <div className="muted" style={{ marginTop: 8, fontWeight: 650 }}>
                Pídele al Administrador que te asigne una ventanilla desde el Panel de administración.
              </div>
            </div>
          </div>
        </section>
      </div>
    );
  }

  return (
    <div className="panel2">
      <section className="card">
        <div className="cardHeader">
          <div className="cardTitle">Operador</div>
          <div className="cardSub">
            Desk ID: {deskId} {desk?.name ? `— ${desk.name}` : ""}
          </div>
        </div>

        <div className="cardBody">
          {loading && <div className="muted">Cargando cola…</div>}

          {err && (
            <div
              style={{
                marginBottom: 12,
                padding: 12,
                borderRadius: 12,
                background: "#FEE2E2",
                color: "#991B1B",
                fontWeight: 900,
              }}
            >
              Error: {err}
              <div style={{ marginTop: 6, fontWeight: 700, fontSize: 12 }}>
                Tip: prueba directo en navegador:
                <div>
                  <b>http://localhost:8000/api/desks/{deskId}/queue</b>
                </div>
              </div>
            </div>
          )}

          <div className="bigTurnBox">
            <div className="bigTurnLabel">Turno actual</div>
            <div className="bigTurnValue">{current?.code ?? "—"}</div>

            <div className="nextBottom">
              <span className="deskBadge">{desk?.name ?? "Ventanilla —"}</span>

              {current ? (
                <span className="statusPill call">
                  <span className="miniDot" />{" "}
                  {String(current.status || "calling").toUpperCase()}
                </span>
              ) : (
                <span className="muted" style={{ fontSize: 16 }}>
                  Sin turno en atención
                </span>
              )}
            </div>

            <div className="btnRow" style={{ marginTop: 18 }}>
              <button className="btn btnPrimary" onClick={callNext}>
                Llamar siguiente
              </button>
              <button
                className="btn btnSoft"
                onClick={doRecall}
                disabled={!current?.id}
              >
                Re-llamar
              </button>
              <button
                className="btn btnDanger"
                onClick={finish}
                disabled={!current?.id}
              >
                Finalizar
              </button>
            </div>
          </div>
        </div>
      </section>

      <section className="card">
        <div className="cardHeader">
          <div className="cardTitle">Cola</div>
          <div className="cardSub">{queue.length} turnos</div>
        </div>

        <div className="cardBody">
          <div className="tableWrap">
            <table>
              <thead>
                <tr>
                  <th>Turno</th>
                  <th>Servicio</th>
                  <th>Estado</th>
                </tr>
              </thead>
              <tbody>
                {queue.length === 0 ? (
                  <tr>
                    <td colSpan="3" className="muted">
                      Sin turnos
                    </td>
                  </tr>
                ) : (
                  queue.map((t) => (
                    <tr key={t.id}>
                      <td className="tBold">{t.code}</td>
                      <td style={{ fontWeight: 900 }}>
                        {t.service?.name ?? "—"}
                      </td>
                      <td>
                        <span
                          className={`statusPill ${
                            t.status === "waiting" ? "wait" : "call"
                          }`}
                        >
                          <span className="miniDot" />{" "}
                          {String(t.status).toUpperCase()}
                        </span>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      </section>
    </div>
  );
}