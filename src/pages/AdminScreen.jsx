export default function AdminScreen() {
  return (
    <div className="adminGrid">
      <aside className="card sidebar">
        <div className="cardTitle" style={{ marginBottom: 12 }}>Módulos</div>

        <div className="stack" style={{ gap: 10 }}>
          <button className="sideBtn active">Ventanillas</button>
          <button className="sideBtn">Servicios</button>
          <button className="sideBtn">Usuarios</button>
        </div>

        <div className="sideHint">
          Configure qué servicio atiende cada ventanilla y gestione los usuarios del sistema.
        </div>
      </aside>

      <section className="stack">
        <div className="card">
          <div className="cardHeader">
            <div className="cardTitle">Ventanillas</div>
            <div className="cardSub">Configuración de roles por ventanilla</div>
          </div>

          <div className="cardBody">
            <div className="actionsRow">
              <input className="input search" placeholder="Buscar ventanilla..." />
              <button className="btn btnPrimary">+ Agregar ventanilla</button>
            </div>

            <div style={{ height: 14 }} />

            <div className="tableWrap">
              <table>
                <thead>
                  <tr>
                    <th>Ventanilla</th>
                    <th>Servicio asignado</th>
                    <th>Estado</th>
                    <th>Acciones</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className="tBold">Ventanilla 1</td>
                    <td style={{ fontWeight: 900 }}>Información</td>
                    <td><span className="statusPill ok"><span className="miniDot" /> ACTIVA</span></td>
                    <td className="btnRow">
                      <button className="btn" style={{ minWidth: 120 }}>Editar</button>
                      <button className="btn btnDanger" style={{ minWidth: 140 }}>Desactivar</button>
                    </td>
                  </tr>

                  <tr>
                    <td className="tBold">Ventanilla 2</td>
                    <td style={{ fontWeight: 900 }}>Pagos</td>
                    <td><span className="statusPill ok"><span className="miniDot" /> ACTIVA</span></td>
                    <td className="btnRow">
                      <button className="btn" style={{ minWidth: 120 }}>Editar</button>
                      <button className="btn btnDanger" style={{ minWidth: 140 }}>Desactivar</button>
                    </td>
                  </tr>

                  <tr>
                    <td className="tBold">Ventanilla 3</td>
                    <td style={{ fontWeight: 900 }}>Aclaraciones</td>
                    <td><span className="statusPill ok"><span className="miniDot" /> ACTIVA</span></td>
                    <td className="btnRow">
                      <button className="btn" style={{ minWidth: 120 }}>Editar</button>
                      <button className="btn btnDanger" style={{ minWidth: 140 }}>Desactivar</button>
                    </td>
                  </tr>

                  <tr>
                    <td className="tBold">Ventanilla 4</td>
                    <td style={{ fontWeight: 900 }}>Credenciales</td>
                    <td><span className="statusPill wait"><span className="miniDot" /> INACTIVA</span></td>
                    <td className="btnRow">
                      <button className="btn" style={{ minWidth: 120 }}>Editar</button>
                      <button className="btn btnPrimary" style={{ minWidth: 120 }}>Activar</button>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>

            <div className="muted" style={{ marginTop: 12 }}>
              Solo diseño: aquí se mostrarán/editarán los roles de cada ventanilla desde Laravel.
            </div>
          </div>
        </div>

        <div className="card">
          <div className="cardHeader">
            <div className="cardTitle">Usuarios</div>
            <div className="cardSub">Roles y asignación a ventanilla</div>
          </div>

          <div className="cardBody">
            <div className="actionsRow">
              <input className="input search" placeholder="Buscar usuario..." />
              <button className="btn btnPrimary">+ Agregar usuario</button>
            </div>

            <div style={{ height: 14 }} />

            <div className="tableWrap">
              <table>
                <thead>
                  <tr>
                    <th>Usuario</th>
                    <th>Rol</th>
                    <th>Ventanilla</th>
                    <th>Acciones</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className="tBold">admin@correo.com</td>
                    <td className="tGreen">Administrador</td>
                    <td>—</td>
                    <td className="btnRow">
                      <button className="btn" style={{ minWidth: 120 }}>Editar</button>
                      <button className="btn btnDanger" style={{ minWidth: 140 }}>Desactivar</button>
                    </td>
                  </tr>

                  <tr>
                    <td className="tBold">op1@correo.com</td>
                    <td className="tGreen">Operador</td>
                    <td>Ventanilla 2</td>
                    <td className="btnRow">
                      <button className="btn" style={{ minWidth: 120 }}>Editar</button>
                      <button className="btn btnDanger" style={{ minWidth: 140 }}>Desactivar</button>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>

            <div className="muted" style={{ marginTop: 12 }}>
              Solo diseño: la administración real se conectará al backend.
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
