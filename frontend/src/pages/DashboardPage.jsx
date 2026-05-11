import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Cpu, Target, Radio, FileCode } from 'lucide-react';

const EntropyDashboardFinal = () => {
  const [isBot, setIsBot] = useState(false);
  const [view, setView] = useState('DASHBOARD');
  const [trust, setTrust] = useState(98.4);
  const [waveData, setWaveData] = useState(Array(20).fill(30));

  // 🔊 Alarm Sound Function
  const playAlarm = () => {
    const audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    const oscillator = audioCtx.createOscillator();
    const gainNode = audioCtx.createGain();

    oscillator.type = 'sawtooth'; 
    oscillator.frequency.setValueAtTime(440, audioCtx.currentTime); // Base pitch
    oscillator.frequency.exponentialRampToValueAtTime(880, audioCtx.currentTime + 0.5); // Siren effect
    
    gainNode.gain.setValueAtTime(0.1, audioCtx.currentTime);
    gainNode.gain.exponentialRampToValueAtTime(0.01, audioCtx.currentTime + 1);

    oscillator.connect(gainNode);
    gainNode.connect(audioCtx.destination);

    oscillator.start();
    oscillator.stop(audioCtx.currentTime + 1);
  };

  useEffect(() => {
    const interval = setInterval(() => {
      setWaveData(prev => {
        const next = [...prev.slice(1)];
        const newVal = isBot ? (Math.random() * 10 + 5) : (Math.random() * 50 + 20);
        return [...next, newVal];
      });
    }, 100);
    return () => clearInterval(interval);
  }, [isBot]);

  const triggerAttack = async () => {
    try {
      const res = await fetch('http://localhost:8000/status?is_bot=true');
      const data = await res.json();
      
      setIsBot(true);
      setTrust(data.trust_index || 4.2);
      
      // 1. Play Alarm Sound
      playAlarm();
      
      // 2. Voice Command Alert
      const msg = new SpeechSynthesisUtterance("Critical Alert. Bot activity detected. Deploying shadow sandbox.");
      msg.rate = 0.9; // Thoda slow aur robotic sound ke liye
      msg.pitch = 0.8;
      window.speechSynthesis.speak(msg);

    } catch (e) { alert("Backend offline!"); }
  };

  const themeColor = isBot ? '#ff1f1f' : '#00e5ff';

  return (
    <div style={{ backgroundColor: '#02040a', color: themeColor, height: '100vh', width: '100vw', padding: '15px', fontFamily: 'monospace', overflow: 'hidden', boxSizing: 'border-box' }}>
      
      <header style={{ display: 'flex', justifyContent: 'space-between', border: `1px solid ${themeColor}44`, padding: '10px 20px', marginBottom: '15px', alignItems: 'center' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <Cpu size={18} />
          <span style={{ fontWeight: 'bold', letterSpacing: '2px' }}>ENTROPY_PRIME :: {isBot ? 'THREAT_DETECTED' : 'SECURE'}</span>
        </div>
        <div style={{ display: 'flex', gap: '20px', fontSize: '10px', alignItems: 'center' }}>
          <span style={{ display: 'flex', alignItems: 'center', gap: '5px' }}><Radio size={12} /> MONITORING_ACTIVE</span>
          {isBot && (
            <button onClick={() => setView(view === 'DASHBOARD' ? 'ATTACKER' : 'DASHBOARD')} style={{ background: themeColor, color: '#000', border: 'none', padding: '4px 10px', cursor: 'pointer', fontWeight: 'bold' }}>
              {view === 'DASHBOARD' ? 'VIEW ATTACKER' : 'VIEW DASHBOARD'}
            </button>
          )}
        </div>
      </header>

      <main style={{ display: 'grid', gridTemplateColumns: '280px 1fr 300px', gap: '15px', height: 'calc(100% - 80px)' }}>
        
        <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
          <Panel title="BEHAVIORAL WAVEFORM">
            <div style={{ display: 'flex', alignItems: 'flex-end', gap: '3px', height: '80px' }}>
              {waveData.map((h, i) => (
                <motion.div key={i} animate={{ height: `${h}%` }} style={{ flex: 1, background: themeColor, opacity: 0.8 }} />
              ))}
            </div>
          </Panel>

          <Panel title="THREAT RADAR">
            <div style={{ height: '140px', border: `1px solid ${themeColor}22`, borderRadius: '50%', position: 'relative', display: 'flex', justifyContent: 'center', alignItems: 'center', overflow: 'hidden' }}>
              <motion.div animate={{ rotate: 360 }} transition={{ repeat: Infinity, duration: 3, ease: "linear" }} style={{ position: 'absolute', width: '100%', height: '1px', background: `linear-gradient(90deg, transparent, ${themeColor})` }} />
              <Target size={24} style={{ opacity: 0.4 }} />
            </div>
          </Panel>

          <Panel title="TRUST CORE">
            <div style={{ textAlign: 'center' }}>
              <h1 style={{ fontSize: '48px', margin: '0' }}>{trust}%</h1>
              <div style={{ fontSize: '9px', opacity: 0.6 }}>AI CONFIDENCE SCORE</div>
            </div>
          </Panel>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
          {view === 'DASHBOARD' ? (
            <>
              <Panel title="NEURAL BUFFER" style={{ flex: 1 }}>
                <textarea 
                  placeholder="System Monitoring: Type to check behavior..."
                  style={{ width: '100%', height: '80%', background: 'transparent', border: 'none', color: '#fff', fontSize: '18px', outline: 'none', resize: 'none', fontFamily: 'monospace' }}
                />
                {!isBot && (
                  <button onClick={triggerAttack} style={{ width: '100%', padding: '15px', border: `1px solid #ff1f1f`, background: '#ff1f1f11', color: '#ff1f1f', cursor: 'pointer', fontWeight: 'bold' }}>
                    INJECT BOT ATTACK
                  </button>
                )}
              </Panel>
              <Panel title="API INSPECTOR (LIVE)">
                <pre style={{ fontSize: '11px', margin: 0 }}>
                  {`{\n  "status": "${isBot ? 'ANOMALY' : 'PASS'}",\n  "confidence": ${trust/100}\n}`}
                </pre>
              </Panel>
            </>
          ) : (
            <Panel title="ATTACKER_POV (TRAPPED)" style={{ flex: 1, background: '#000', color: '#00ff41' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid #00ff4133' }}>
                <span>[!] CONNECTION: STABLE</span>
                <span style={{ color: '#ff1f1f' }}>TRAPPED_IN_SANDBOX</span>
              </div>
              <div style={{ marginTop: '20px' }}>
                <p>root@shadow-vault:~# ls -la</p>
                <p style={{ opacity: 0.8 }}><FileCode size={14} /> admin_pass.db (124kb)</p>
                <motion.div animate={{ opacity: [0, 1] }} transition={{ repeat: Infinity }} style={{ width: '10px', height: '18px', background: '#00ff41' }} />
              </div>
            </Panel>
          )}
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
          <Panel title="QUANTUM TERMINAL" style={{ height: '200px' }}>
            <div style={{ fontSize: '11px' }}>
              <div>[SYS] NEURAL LINK ESTABLISHED</div>
              {isBot && <div style={{ color: '#ff1f1f' }}>[!] ALERT: HONEYPOT_REDIRECT_SUCCESS</div>}
            </div>
          </Panel>
          <Panel title="METHODOLOGY">
            <div style={{ fontSize: '10px', display: 'flex', flexDirection: 'column', gap: '8px' }}>
              <div style={{ padding: '8px', border: `1px solid ${themeColor}22` }}>1. INPUT ANALYSIS</div>
              <motion.div 
                animate={isBot ? { backgroundColor: '#ff1f1f', color: '#fff', boxShadow: "0 0 10px #ff1f1f" } : {}}
                style={{ padding: '8px', border: `1px solid ${isBot ? '#ff1f1f' : themeColor + '22'}` }}>
                2. HONEYPOT TRIGGER {isBot && "[ACTIVE]"}
              </motion.div>
            </div>
          </Panel>
        </div>

      </main>
    </div>
  );
};

const Panel = ({ title, children, style }) => (
  <div style={{ border: '1px solid rgba(255,255,255,0.1)', padding: '15px', background: 'rgba(255,255,255,0.02)', position: 'relative', ...style }}>
    <div style={{ fontSize: '8px', opacity: 0.5, marginBottom: '10px' }}>// {title}</div>
    {children}
  </div>
);

export default EntropyDashboardFinal;
