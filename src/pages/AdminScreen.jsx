import { useEffect, useMemo, useState } from "react";
import { api } from "../lib/api";
import { useAuth } from "../auth/AuthContext";

export default function AdminScreen() {
  const { user } = useAuth();

  const [users, setUsers] = useState([]);
  const [desks, setDesks] = useState([]);

  const [loading, setLoading] = useState(true);
  const [err, setErr] = useState("");

  
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [role, setRole] = useState("operator"); 
  const [deskId, setDeskId] = useState("");
  const [password, setPassword] = useState("");
  const [creating, setCreating] = useState(false);

  
  const [editingId, setEditingId] = useState(null);
  const [editRole, setEditRole] = useState("operator");
  const [editDeskId, setEditDeskId] = useState("");

  const operators = useMemo(() => users.filter((u) => u.role === "operator"), [users]);
  const admins = useMemo(() => users.filter((u) => u.role === "admin"), [users]);

  
  const btnSm = { padding: "10px 12px", fontSize: 14, lineHeight: 1.1 };
  const badgeSm = { padding: "8px 10px", fontSize: 13 };
  const inputSm = { padding: "10px 12px" };

  async function loadAll() {
    try {
      setErr("");
      setLoading(true);

      const [u, d] = await Promise.all([
        api.adminUsers(),
        api.desks(),
      ]);

      setUsers(Array.isArray(u.users) ? u.users : []);
      const desksArr = Array.isArray(d.desks) ? d.desks : [];
      setDesks(desksArr);

      
      if (!deskId && desksArr.length > 0) setDeskId(String(desksArr[0].id));

    } catch (e) {
      setErr(e.message || String(e));
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadAll();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  function resetCreateForm() {
    setName("");
    setEmail("");
    setRole("operator");
    setPassword("");
    if (desks.length > 0) setDeskId(String(desks[0].id));
    else setDeskId("");
  }

  async function handleCreate(e) {
    e.preventDefault();
    try {
      setErr("");
      setCreating(true);

      const payload = {
        name: name.trim(),
        email: email.trim(),
        password,
        role,
        desk_id: role === "operator" ? Number(deskId || 0) : null,
      };

      await api.adminCreateUser(payload);
      resetCreateForm();
      await loadAll();
    } catch (e2) {
      setErr(e2.message || String(e2));
    } finally {
      setCreating(false);
    }
  }

  function startEdit(u) {
    setEditingId(u.id);
    setEditRole(u.role);
    setEditDeskId(u.desk_id ? String(u.desk_id) : (desks[0]?.id ? String(desks[0].id) : ""));
  }

  function cancelEdit() {
    setEditingId(null);
    setEditRole("operator");
    setEditDeskId("");
  }

  async function saveEdit(u) {
    try {
      setErr("");
      const payload = {
        role: editRole,
        desk_id: editRole === "operator" ? Number(editDeskId || 0) : null,
      };
      await api.adminUpdateUser(u.id, payload);
      cancelEdit();
      await loadAll();
    } catch (e) {
      setErr(e.message || String(e));
    }
  }

  async function toggleActive(u) {
    try {
      setErr("");
      await api.adminToggleUser(u.id);
      await loadAll();
    } catch (e) {
      setErr(e.message || String(e));
    }
  }

  async function deleteUser(u) {
    const ok = window.confirm(
      `¿Eliminar a ${u.email}?\n\nRecomendado: desactivar en lugar de eliminar.`
    );
    if (!ok) return;

    try {
      setErr("");
      await api.adminDeleteUser(u.id);
      await loadAll();
    } catch (e) {
      setErr(e.message || String(e));
    }
  }

  return (
    <div className="grid2">
      {/* Izquierda */}
      <section className="stack">
        <section className="card">
          <div className="cardHeader">
            <div className="cardTitle">Panel de administración</div>
            <div className="cardSub">
              {user ? `Sesión: ${user.name} (${user.role})` : "—"}
            </div>
          </div>

          <div className="cardBody">
            {err && (
              <div style={{
                marginBottom: 12, padding: 12, borderRadius: 12,
                background: "#FEE2E2", color: "#991B1B", fontWeight: 900
              }}>
                {err}
              </div>
            )}

            <div className="nextBottom" style={{ gap: 10, flexWrap: "wrap" }}>
              <span className="deskBadge" style={badgeSm}>Admins: {admins.length}</span>
              <span className="deskBadge" style={badgeSm}>Operadores: {operators.length}</span>
              <span className="deskBadge" style={badgeSm}>Total: {users.length}</span>
            </div>

            <div className="muted" style={{ marginTop: 10 }}>
              Crea accesos, asigna ventanillas y activa/desactiva usuarios.
            </div>
          </div>
        </section>

        {/* Crear usuario */}
        <section className="card">
          <div className="cardHeader">
            <div className="cardTitle">Crear usuario</div>
            <div className="cardSub">Credenciales</div>
          </div>

          <div className="cardBody">
            <form className="form" onSubmit={handleCreate}>
              <div className="label">Nombre</div>
              <input className="input" style={inputSm} value={name} onChange={(e) => setName(e.target.value)} required />

              <div className="label" style={{ marginTop: 10 }}>Correo</div>
              <input className="input" style={inputSm} value={email} onChange={(e) => setEmail(e.target.value)} required />

              <div className="label" style={{ marginTop: 10 }}>Rol</div>
              <select className="input" style={inputSm} value={role} onChange={(e) => setRole(e.target.value)}>
                <option value="operator">Operador</option>
                <option value="admin">Administrador</option>
              </select>

              {role === "operator" && (
                <>
                  <div className="label" style={{ marginTop: 10 }}>Ventanilla</div>
                  <select
                    className="input"
                    style={inputSm}
                    value={deskId}
                    onChange={(e) => setDeskId(e.target.value)}
                    disabled={desks.length === 0}
                  >
                    {desks.length === 0 ? (
                      <option value="">No hay ventanillas</option>
                    ) : (
                      desks.map((d) => (
                        <option key={d.id} value={String(d.id)}>
                          {d.name ? `${d.name} (ID ${d.id})` : `Ventanilla ${d.id}`}
                        </option>
                      ))
                    )}
                  </select>
                  <div className="muted">Selecciona la ventanilla asignada al operador.</div>
                </>
              )}

              <div className="label" style={{ marginTop: 10 }}>Contraseña</div>
              <input className="input" style={inputSm} value={password} onChange={(e) => setPassword(e.target.value)} required />

              <button
                className="btn btnPrimary"
                style={{ width: "100%", marginTop: 14, fontSize: 16, padding: "12px 14px" }}
                disabled={creating}
                type="submit"
              >
                {creating ? "Creando..." : "Crear acceso"}
              </button>

              <div className="muted" style={{ marginTop: 10 }}>
                Recomendación: usa <b>Desactivar</b> para bajas.
              </div>
            </form>
          </div>
        </section>
      </section>

      {/* Derecha: tabla */}
      <aside className="stack">
        <section className="card">
          <div className="cardHeader">
            <div className="cardTitle">Usuarios</div>
            <div className="cardSub">{loading ? "Cargando..." : "Gestión"}</div>
          </div>

          <div className="cardBody">
            <div className="btnRow" style={{ marginBottom: 12 }}>
              <button className="btn" style={btnSm} onClick={loadAll}>Refrescar</button>
            </div>

            <div className="tableWrap">
              <table>
                <thead>
                  <tr>
                    <th>Nombre</th>
                    <th>Correo</th>
                    <th>Rol</th>
                    <th>Ventanilla</th>
                    <th>Estatus</th>
                    <th style={{ width: 320 }}>Acciones</th>
                  </tr>
                </thead>
                <tbody>
                  {users.length === 0 && !loading ? (
                    <tr><td colSpan="6" className="muted">No hay usuarios</td></tr>
                  ) : (
                    users.map((u) => {
                      const isEditing = editingId === u.id;
                      const active = u.is_active !== false;

                      return (
                        <tr key={u.id}>
                          <td className="tBold">{u.name}</td>
                          <td>{u.email}</td>

                          <td>
                            {isEditing ? (
                              <select className="input" style={inputSm} value={editRole} onChange={(e) => setEditRole(e.target.value)}>
                                <option value="operator">operator</option>
                                <option value="admin">admin</option>
                              </select>
                            ) : (
                              <span className="deskBadge" style={badgeSm}>{u.role}</span>
                            )}
                          </td>

                          <td>
                            {isEditing ? (
                              editRole === "operator" ? (
                                <select
                                  className="input"
                                  style={inputSm}
                                  value={editDeskId}
                                  onChange={(e) => setEditDeskId(e.target.value)}
                                  disabled={desks.length === 0}
                                >
                                  {desks.length === 0 ? (
                                    <option value="">No hay ventanillas</option>
                                  ) : (
                                    desks.map((d) => (
                                      <option key={d.id} value={String(d.id)}>
                                        {d.name ? `${d.name} (ID ${d.id})` : `Ventanilla ${d.id}`}
                                      </option>
                                    ))
                                  )}
                                </select>
                              ) : (
                                <span className="muted">—</span>
                              )
                            ) : (
                              <span className="tGreen" style={{ fontWeight: 900 }}>
                                {u.role === "operator" ? (u.desk_id ?? "—") : "—"}
                              </span>
                            )}
                          </td>

                          <td>
                            <span className={`statusPill ${active ? "ok" : "wait"}`} style={{ padding: "8px 10px", fontSize: 13 }}>
                              <span className="miniDot" />
                              {active ? "ACTIVO" : "INACTIVO"}
                            </span>
                          </td>

                          <td>
                            <div className="btnRow" style={{ gap: 8, flexWrap: "wrap" }}>
                              {!isEditing ? (
                                <>
                                  <button className="btn btnSoft" style={btnSm} onClick={() => startEdit(u)}>Editar</button>
                                  <button
                                    className={active ? "btn btnDanger" : "btn btnPrimary"}
                                    style={btnSm}
                                    onClick={() => toggleActive(u)}
                                  >
                                    {active ? "Desactivar" : "Activar"}
                                  </button>
                                  <button className="btn" style={btnSm} onClick={() => deleteUser(u)}>Eliminar</button>
                                </>
                              ) : (
                                <>
                                  <button className="btn btnPrimary" style={btnSm} onClick={() => saveEdit(u)}>Guardar</button>
                                  <button className="btn" style={btnSm} onClick={cancelEdit}>Cancelar</button>
                                </>
                              )}
                            </div>
                          </td>
                        </tr>
                      );
                    })
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </section>
      </aside>
    </div>
  );
}