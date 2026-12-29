import { useEffect, useState } from "react";
import { AlertTriangle, ShieldCheck, Volume2, VolumeX, RotateCcw, Sparkles } from "lucide-react";

const confettiPieces = Array.from({ length: 90 }, (_, index) => ({
  id: index,
  left: (index * 37) % 100,
  delay: (index % 17) * 0.13,
  duration: 3.5 + (index % 9) * 0.35,
  hue: [2, 42, 155, 190, 280][index % 5],
  size: 5 + (index % 5) * 2,
}));

function Confetti() {
  return (
    <div className="confetti" aria-hidden="true">
      {confettiPieces.map((piece) => (
        <i
          key={piece.id}
          style={{
            left: piece.left + "%",
            animationDelay: piece.delay + "s",
            animationDuration: piece.duration + "s",
            backgroundColor: `hsl(${piece.hue} 95% 62%)`,
            width: piece.size + "px",
            height: piece.size * 1.7 + "px",
          }}
        />
      ))}
    </div>
  );
}

export default function App() {
  const [revealed, setRevealed] = useState(false);
  const [soundOn, setSoundOn] = useState(false);
  const [scanStep, setScanStep] = useState(0);

  useEffect(() => {
    if (revealed) return undefined;
    const timer = window.setInterval(() => {
      setScanStep((step) => (step + 1) % 4);
    }, 850);
    return () => window.clearInterval(timer);
  }, [revealed]);

  const replay = () => {
    setRevealed(false);
    setScanStep(0);
  };

  return (
    <main className={revealed ? "app celebration-screen" : "app alert-screen"}>
      {!revealed ? (
        <section className="alert-panel" aria-labelledby="alert-title">
          <div className="topline">
            <span className="system-mark"><span className="pulse-dot" /> SYSTEM NOTICE</span>
            <span className="top-code">SECURITY / 2027</span>
          </div>

          <div className="alert-icon-wrap">
            <div className="alert-ring"><AlertTriangle size={43} strokeWidth={1.7} /></div>
          </div>

          <p className="eyebrow">UNUSUAL ACTIVITY DETECTED</p>
          <h1 id="alert-title">PHONE<br /><span>SECURITY</span><br />ALERT</h1>
          <p className="alert-copy">
            Your device has been selected for a highly suspicious New Year celebration scan.
          </p>

          <div className="scan-card">
            <div className="scan-heading">
              <span><span className="live-dot" /> LIVE SCAN SIMULATION</span>
              <span className="scan-percent">98%</span>
            </div>
            <div className="progress-track"><span /></div>
            <div className="scan-status">
              <span>Checking celebration levels</span>
              <span className="dots">{["", ".", "..", "..."][scanStep]}</span>
            </div>
            <div className="scan-meta">
              <span>THREAT LEVEL: FESTIVE</span>
              <span>STATUS: SIMULATED</span>
            </div>
          </div>

          <button className="secure-button" onClick={() => setRevealed(true)}>
            <ShieldCheck size={19} />
            TAP TO SECURE YOUR PHONE
            <span className="button-arrow">→</span>
          </button>

          <div className="alert-footer">
            <span>ENCRYPTION: GOOD VIBES ONLY</span>
            <span>NO DEVICE ACCESS</span>
          </div>
          <p className="disclaimer">A harmless visual prank — no device access.</p>
        </section>
      ) : (
        <section className="reveal-panel" aria-labelledby="reveal-title">
          <Confetti />
          <div className="glow glow-one" />
          <div className="glow glow-two" />
          <div className="reveal-content">
            <div className="party-icon"><span>🥳</span><Sparkles size={25} /></div>
            <p className="reveal-kicker">ALERT RESOLVED · GOOD VIBES ACTIVATED</p>
            <h1 id="reveal-title">HAPPY NEW YEAR<br /><span>FRANK!</span> 🎉🥳</h1>
            <div className="gold-line" />
            <p className="reveal-copy">You just got pranked 😂<br />Wishing you an amazing year ahead!</p>
            <div className="wish-tags">
              <span>✨ MORE JOY</span><span>🥂 MORE SUCCESS</span><span>🎊 MORE LAUGHTER</span>
            </div>
            <button className="replay-button" onClick={replay}>
              <RotateCcw size={17} /> PLAY AGAIN
            </button>
            <p className="reveal-disclaimer">Just a harmless visual prank. Your phone is perfectly safe. ❤️</p>
          </div>
        </section>
      )}

      <button
        className="sound-toggle"
        onClick={() => setSoundOn((value) => !value)}
        aria-label={soundOn ? "Turn sound off" : "Turn sound on"}
        title="Sound toggle (visual demo)"
      >
        {soundOn ? <Volume2 size={17} /> : <VolumeX size={17} />}
        <span>SOUND {soundOn ? "ON" : "OFF"}</span>
      </button>
    </main>
  );
}