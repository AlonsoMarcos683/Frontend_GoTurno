import { useEffect, useRef, useState } from "react";

const DING_SRC = "/sonidos/ding.mp3";
const PREFERRED_VOICE_NAME = "Google español de Estados Unidos";
const PREFERRED_LANG = "es-US";

function getVoicesSafe() {
  if (!("speechSynthesis" in window)) return [];
  return window.speechSynthesis.getVoices?.() || [];
}

function pickVoice() {
  const voices = getVoicesSafe();

  
  let v =
    voices.find((x) => x.name?.toLowerCase().includes(PREFERRED_VOICE_NAME.toLowerCase())) ||
    null;

  
  if (!v) v = voices.find((x) => x.lang === PREFERRED_LANG) || null;

  
  if (!v) v = voices.find((x) => /^es/i.test(x.lang)) || null;

  
  return v || voices[0] || null;
}

function speak(text) {
  if (!("speechSynthesis" in window)) return false;

  window.speechSynthesis.cancel();

  const u = new SpeechSynthesisUtterance(text);
  u.lang = PREFERRED_LANG;
  u.rate = 0.95;
  u.pitch = 1.05;
  u.volume = 1.0;

  const v = pickVoice();
  if (v) u.voice = v;

  window.speechSynthesis.speak(u);
  return true;
}


async function playDing(dingAudioRef, audioCtxRef) {
  
  try {
    const a = dingAudioRef.current;
    if (a) {
      a.currentTime = 0;
      await a.play();
      return;
    }
  } catch {
    
  }

  
  try {
    const AudioContext = window.AudioContext || window.webkitAudioContext;
    if (!AudioContext) return;

    if (!audioCtxRef.current) audioCtxRef.current = new AudioContext();
    const ctx = audioCtxRef.current;
    if (ctx.state === "suspended") await ctx.resume();

    const osc = ctx.createOscillator();
    const gain = ctx.createGain();

    osc.type = "sine";
    osc.frequency.value = 880;
    gain.gain.value = 0.12;

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.start();
    setTimeout(() => {
      osc.stop();
      osc.disconnect();
      gain.disconnect();
    }, 160);
  } catch {}
}

export default function PublicScreen() {
  const [next, setNext] = useState(null);
  const [serving, setServing] = useState([]);
  const [audioEnabled, setAudioEnabled] = useState(false);

  const lastAnnouncedKeyRef = useRef(null);
  const dingRef = useRef(null);
  const audioCtxRef = useRef(null);

  
  useEffect(() => {
    dingRef.current = new Audio(DING_SRC);
    dingRef.current.preload = "auto";
  }, []);

  
  useEffect(() => {
    if (!("speechSynthesis" in window)) return;

    const warmup = () => {
      window.speechSynthesis.getVoices?.();
      
      pickVoice();
    };

    warmup();
    window.speechSynthesis.onvoiceschanged = warmup;

    return () => {
      window.speechSynthesis.onvoiceschanged = null;
    };
  }, []);

  async function loadDisplay() {
    try {
      const r = await fetch("http://localhost:8000/api/display");
      const data = await r.json();

      setNext(data.next);
      setServing(data.serving || []);

      
      const code = data?.next?.code || null;
      const calledAt = data?.next?.called_at || data?.next?.updated_at || "";
      const key = code ? `${code}|${calledAt}` : null;

      if (key && key !== lastAnnouncedKeyRef.current) {
        lastAnnouncedKeyRef.current = key;

        if (audioEnabled) {
          await playDing(dingRef, audioCtxRef);

          const vent = data?.next?.desk?.name || "ventanilla";
          const nice = code.replace("-", " ");
          const text = `Turno ${nice}. Favor de pasar a ${vent}.`;
          speak(text);
        }
      }
    } catch (e) {
      console.error("Error cargando display", e);
    }
  }

  useEffect(() => {
    loadDisplay();
    const interval = setInterval(loadDisplay, 3000);
    return () => clearInterval(interval);
    
  }, [audioEnabled]);

  async function enableAudio() {
    setAudioEnabled(true);

    
    try {
      await playDing(dingRef, audioCtxRef);
    } catch {}
  }

  return (
    <div className="grid2">
      <div className="stack">
        {/* Próximo turno */}
        <section className="card nextCard">
          <div className="cardHeader">
            <div className="cardTitle">Próximo turno</div>
            <div className="cardSub">{next?.service?.name ?? "—"}</div>
          </div>

          <div className="nextBody">
            <div>
              <div className="turnBig">{next?.code ?? "—"}</div>

              <div className="nextBottom" style={{ gap: 10 }}>
                <span className="deskBadge">{next?.desk?.name ?? "Ventanilla —"}</span>

                {!audioEnabled ? (
                  <button
                    className="btn btnPrimary"
                    type="button"
                    onClick={enableAudio}
                    style={{ minWidth: 220 }}
                  >
                    Activar audio
                  </button>
                ) : (
                  <span className="statusPill ok">
                    <span className="miniDot" /> Audio activo
                  </span>
                )}
              </div>
            </div>

            {next && (
              <span className="callBadge">
                <span className="callDot" />
                LLAMANDO
              </span>
            )}
          </div>
        </section>

        {/* Turnos en atención */}
        <section className="card">
          <div className="cardHeader">
            <div className="cardTitle">Turnos en atención</div>
            <div className="cardSub">Actualización automática</div>
          </div>

          <div className="cardBody">
            <div className="tableWrap">
              <table>
                <thead>
                  <tr>
                    <th>Turno</th>
                    <th>Ventanilla</th>
                    <th>Servicio</th>
                  </tr>
                </thead>
                <tbody>
                  {serving.length === 0 ? (
                    <tr>
                      <td colSpan="3" className="muted">
                        No hay turnos en atención
                      </td>
                    </tr>
                  ) : (
                    serving.map((t) => (
                      <tr key={t.id}>
                        <td className="tBold">{t.code}</td>
                        <td className="tGreen">{t.desk?.name ?? "—"}</td>
                        <td>{t.service?.name ?? "—"}</td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        </section>
      </div>

      {/* Video */}
      <aside className="stack">
        <section className="card">
          <div className="cardHeader">
            <div className="cardTitle">Video informativo</div>
            <div className="cardSub">—</div>
          </div>

          <div className="cardBody">
            <div className="videoBox">
              <div className="videoTag">Video</div>
              <video
                autoPlay
                muted
                loop
                playsInline
                style={{ width: "100%", height: "100%", objectFit: "cover" }}
              >
                <source src="src/assets/videos/1P.mp4" type="video/mp4" />
              </video>
            </div>
          </div>
        </section>
      </aside>
    </div>
  );
}