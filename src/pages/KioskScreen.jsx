export default function KioskScreen() {
  return (
    <div className="panel2">
      <section className="card">
        <div className="cardHeader">
          <div className="cardTitle">Seleccione su servicio</div>
          <div className="cardSub">Toque una opción</div>
        </div>

        <div className="cardBody">
          <div className="kioskGrid">
            <div className="serviceCard">
              <div className="serviceTitle">Pagos</div>
              <div className="serviceDesc">Cobros, recibos, aportaciones</div>
            </div>

            <div className="serviceCard">
              <div className="serviceTitle">Aclaraciones</div>
              <div className="serviceDesc">Dudas, correcciones, seguimiento</div>
            </div>

            <div className="serviceCard">
              <div className="serviceTitle">Credenciales</div>
              <div className="serviceDesc">Entrega, actualización, reimpresión</div>
            </div>

            <div className="serviceCard">
              <div className="serviceTitle">Información</div>
              <div className="serviceDesc">Orientación general</div>
            </div>
          </div>
        </div>
      </section>

      <section className="card">
        <div className="cardHeader">
          <div className="cardTitle">Su turno</div>
          <div className="cardSub">—</div>
        </div>

        <div className="cardBody">
          <div className="bigTurnBox">
            <div className="bigTurnLabel">Turno</div>
            <div className="bigTurnValue">—</div>
            <div className="bigDesk">Ventanilla —</div>

            <div style={{ marginTop: 14, fontWeight: 800 }}>
              Seleccione un servicio para generar su turno.
            </div>

            <div className="btnRow" style={{ marginTop: 16 }}>
              <button className="btn">Nuevo turno</button>
              <button className="btn btnPrimary">Imprimir</button>
            </div>

            <div className="muted" style={{ marginTop: 10 }}>
              Si su turno no aparece, espere unos segundos y revise la pantalla pública.
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
