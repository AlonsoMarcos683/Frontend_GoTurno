export default function LoginScreen() {
  return (
    <div className="grid2">
      <section className="card">
        <div className="cardHeader">
          <div className="cardTitle">Iniciar sesión</div>
          <div className="cardSub">Operador / Administrador</div>
        </div>

        <div className="cardBody">
          <div className="form">
            <div className="label">Usuario o correo</div>
            <input className="input" placeholder="usuario@correo.com" />
            <div className="muted">Use su usuario asignado o correo institucional.</div>

            <div className="label" style={{ marginTop: 6 }}>Contraseña</div>
            <div style={{ display:"grid", gridTemplateColumns:"1fr 140px", gap: 12 }}>
              <input className="input" type="password" placeholder="••••••••" />
              <button className="btn">Mostrar</button>
            </div>
            <div className="muted">No comparta su contraseña con nadie.</div>

            <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginTop: 6 }}>
              <label className="muted" style={{ display:"flex", gap: 10, alignItems:"center" }}>
                <input type="checkbox" />
                Recordarme
              </label>
Olvidó su contraseña
            </div>

            <button className="btn btnPrimary" style={{ width:"100%", marginTop: 10, fontSize: 18 }}>
              Entrar
            </button>

            <div className="muted" style={{ marginTop: 10 }}>
              Si no cuenta con acceso, solicite alta con el administrador.
            </div>
          </div>
        </div>
      </section>

      <aside className="stack">
        <section className="card">
          <div className="cardHeader">
            <div className="cardTitle">Recomendaciones</div>
            <div className="cardSub">—</div>
          </div>
          <div className="cardBody">
           <ul className="ulMuted">

              <li>Use un navegador actualizado si es posible.</li>
              <li>Evite compartir sus credenciales.</li>
              <li>Si hay fallas, comuníquelo al área responsable.</li>
            </ul>
          </div>
        </section>

        <section className="card" style={{ background: "linear-gradient(180deg, var(--imss-soft), #fff)" }}>
          <div className="cardHeader">
            <div className="cardTitle">Roles</div>
            <div className="cardSub">—</div>
          </div>
          <div className="cardBody">
            <div className="nextBottom">
              <span className="deskBadge" style={{ fontSize: 16, padding: "12px 16px" }}>Operador</span>
              <span className="deskBadge" style={{ fontSize: 16, padding: "12px 16px" }}>Administrador</span>
            </div>
            <div className="muted" style={{ marginTop: 10 }}>
              El acceso y permisos dependen del rol asignado por el administrador.
            </div>
          </div>
        </section>
      </aside>
    </div>
  );
}
