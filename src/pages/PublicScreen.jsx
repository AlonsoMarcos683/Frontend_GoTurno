export default function PublicScreen() {
  return (
    <div className="grid2">
      <div className="stack">
        <section className="card nextCard">
          <div className="cardHeader">
            <div className="cardTitle">Próximo turno</div>
            <div className="cardSub">Servicio: Aclaraciones</div>
          </div>

          <div className="nextBody">
            <div>
              <div className="turnBig">B-009</div>
              <div className="nextBottom">
                <span className="deskBadge">Ventanilla 3</span>
              </div>
            </div>

            <span className="callBadge">
              <span className="callDot" />
              LLAMANDO
            </span>
          </div>
        </section>

        <section className="card">
          <div className="cardHeader">
            <div className="cardTitle">Turnos en atención</div>
            <div className="cardSub">Actualización en tiempo real</div>
          </div>

          <div className="cardBody">
            <div className="tableWrap">
              <table>
                <thead>
                  <tr>
                    <th>Turno</th>
                    <th>Ventanilla</th>
                    <th>Estado</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className="tBold">A-022</td>
                    <td className="tGreen">Ventanilla 1</td>
                    <td><span className="statusPill ok"><span className="miniDot" /> EN ATENCIÓN</span></td>
                  </tr>
                  <tr>
                    <td className="tBold">B-008</td>
                    <td className="tGreen">Ventanilla 3</td>
                    <td><span className="statusPill ok"><span className="miniDot" /> EN ATENCIÓN</span></td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </section>
      </div>

      <aside className="stack">
        <section className="card">
          <div className="cardHeader">
            <div className="cardTitle">Video informativo</div>
            <div className="cardSub">Video informativo</div>
          </div>

          <div className="cardBody">
            <div className="videoBox">
              <div className="videoTag">Video</div>
              <div className="videoPlaceholder">ESPACIO PARA VIDEO</div>

            
              <video autoplay muted loop playsInline style="width:100%;height:100%;object-fit:cover;">
                <source src="/publicidad.mp4" type="video/mp4" />
              </video>
              
            </div>
          </div>
        </section>
      </aside>
    </div>
  );
}
