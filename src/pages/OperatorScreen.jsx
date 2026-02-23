export default function OperatorScreen() {
  return (
    <div className="panel2">
      <section className="card">
        <div className="cardHeader">
          <div className="cardTitle">Turno actual</div>
          <div className="cardSub">Servicio: —</div>
        </div>

        <div className="cardBody">
          <div className="bigTurnBox">
            <div className="bigTurnLabel">En atención</div>
            <div className="bigTurnValue">—</div>
            <div className="nextBottom">
              <span className="deskBadge">Ventanilla 2</span>
              <span className="muted" style={{ fontSize: 16 }}>Sin turno en atención</span>
            </div>

            <div className="btnRow" style={{ marginTop: 18 }}>
              <button className="btn btnPrimary">Llamar siguiente</button>
              <button className="btn btnSoft">Re-llamar</button>
              <button className="btn btnDanger">Finalizar</button>
            </div>
          </div>
        </div>
      </section>

      <section className="card">
        <div className="cardHeader">
          <div className="cardTitle">Cola de esta ventanilla</div>
          <div className="cardSub">3 en espera</div>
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
                <tr>
                  <td className="tBold">A-023</td>
                  <td style={{ fontWeight: 900 }}>Pagos</td>
                  <td><span className="statusPill call"><span className="miniDot" /> LISTO</span></td>
                </tr>
                <tr>
                  <td className="tBold">A-024</td>
                  <td style={{ fontWeight: 900 }}>Pagos</td>
                  <td><span className="statusPill wait"><span className="miniDot" /> EN ESPERA</span></td>
                </tr>
                <tr>
                  <td className="tBold">A-025</td>
                  <td style={{ fontWeight: 900 }}>Pagos</td>
                  <td><span className="statusPill wait"><span className="miniDot" /> EN ESPERA</span></td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>
    </div>
  );
}
