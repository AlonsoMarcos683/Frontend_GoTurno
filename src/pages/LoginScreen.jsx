import { useState } from "react";
import { useAuth } from "../auth/AuthContext";
import { useNavigate } from "react-router-dom";

export default function LoginScreen() {

  const { login } = useAuth();
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPass, setShowPass] = useState(false);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);

  async function handleLogin(e){
    e.preventDefault();
    setError(null);
    setLoading(true);

    try {
      const user = await login(email, password);

      if(user.role === "admin"){
        navigate("/admin");
      } else {
        navigate("/operador");
      }

    } catch (err){
      setError("Credenciales incorrectas");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="grid2">
      <section className="card">
        <div className="cardHeader">
          <div className="cardTitle">Iniciar sesión</div>
          <div className="cardSub">Operador / Administrador</div>
        </div>

        <div className="cardBody">
          <form className="form" onSubmit={handleLogin}>

            <div className="label">Correo</div>
            <input
              className="input"
              value={email}
              onChange={(e)=>setEmail(e.target.value)}
              placeholder="usuario@correo.com"
              required
            />

            <div className="label" style={{ marginTop: 10 }}>Contraseña</div>
            <div style={{ display:"grid", gridTemplateColumns:"1fr 120px", gap: 12 }}>
              <input
                className="input"
                type={showPass ? "text" : "password"}
                value={password}
                onChange={(e)=>setPassword(e.target.value)}
                placeholder="••••••••"
                required
              />
              <button
                type="button"
                className="btn"
                onClick={()=>setShowPass(!showPass)}
              >
                {showPass ? "Ocultar" : "Mostrar"}
              </button>
            </div>

            {error && (
              <div style={{ color:"red", marginTop:10 }}>
                {error}
              </div>
            )}

            <button
              type="submit"
              className="btn btnPrimary"
              style={{ width:"100%", marginTop: 15, fontSize: 18 }}
              disabled={loading}
            >
              {loading ? "Ingresando..." : "Entrar"}
            </button>

          </form>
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
              <li>No comparta sus credenciales.</li>
              <li>Si hay fallas, comuníquelo al administrador.</li>
            </ul>
          </div>
        </section>
      </aside>
    </div>
  );
}