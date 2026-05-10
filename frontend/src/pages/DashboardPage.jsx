import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Shield, Zap, Cpu, Terminal, AlertTriangle, Radio, Activity, Lock, Eye, Globe } from 'lucide-react';

const GodTierHUD = () => {
  const [entropy, setEntropy] = useState(0.95);
  const [isBot, setIsBot] = useState(false);
  const [hits, setHits] = useState(0);
  const [logs, setLogs] = useState(["[CORE] NEURAL LINK STABLE", "[CORE] AI DEFENSE ACTIVE"]);
  const [trustScore, setTrustScore] = useState(100);

  const speak = (text) => {
    const speech = new SpeechSynthesisUtterance(text);
    speech.rate = 0.85; speech.pitch = 0.7;
    window.speechSynthesis.speak(speech);
  };

  const addLog = (msg) => {
    setLogs(prev => [`${msg}`, ...prev].slice(0, 12));
  };

  const executeHoneypot = () => {
    setIsBot(true);
    setEntropy(0.012);
    setTrustScore(4.2);
    setHits(prev => prev + 1);
    addLog("CRITICAL: BIOMETRIC MISMATCH");
    addLog("ACTION: REDIRECTING TO SHADOW VAULT");
    speak("Infiltration detected. Deploying autonomous deception protocol.");
    fetch('http://127.0.0.1:8000/api/admin/config-backup');
  };

  const handleInput = () => {
    if (!isBot) {
      setTrustScore(95 + Math.random() * 5);
      setEntropy(0.85 + Math.random() * 0.1);
    }
  };

  return (
    <div style={{ backgroundColor: '#020408', color: '#00f2ff', height: '100vh', width: '100vw', overflow: 'hidden', fontFamily: 'monospace' }}>
      
      <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(rgba(18, 16, 16, 0) 50%, rgba(0, 0, 0, 0.25) 50%), linear-gradient(90deg, rgba(255, 0, 0, 0.06), rgba(0, 255, 0, 0.02), rgba(0, 0, 255, 0.06))', zIndex: 10, backgroundSize: '100% 2px, 3px 100%', pointerEvents: 'none' }} />

      <AnimatePresence>
        {isBot && (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: [0, 0.2, 0] }} transition={{ repeat: Infinity, duration: 0.1 }} style={{ position: 'absolute', inset: 0, backgroundColor: '#ff0033', zIndex: 5, pointerEvents: 'none' }} />
        )}
      </AnimatePresence>

      <div style={{ position: 'relative', zIndex: 20, height: '100%', padding: '25px', display: 'grid', gridTemplateRows: 'auto 1fr auto', gap: '20px' }}>
        
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', border: '1px solid #00f2ff44', background: 'rgba(0, 242, 255, 0.03)', padding: '15px 30px', backdropFilter: 'blur(10px)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
            <motion.div animate={{ rotate: 360 }} transition={{ repeat: Infinity, duration: 20, ease: "linear" }}><Cpu size={30} /></motion.div>
            <h1 style={{ margin: 0, fontSize: '22px', letterSpacing: '8px', fontWeight: '900', textShadow: '0 0 15px #00f2ff' }}>ENTROPY PRIME</h1>
          </div>
          <div style={{ display: 'flex', gap: '50px', fontSize: '12px' }}>
            <HUDStat label="TRUST_INDEX" value={`${trustScore.toFixed(1)}%`} color={isBot ? "#ff0033" : "#00f2ff"} />
            <HUDStat label="THREAT_LEVEL" value={isBot ? "CRITICAL" : "MINIMAL"} color={isBot ? "#ff0033" : "#00f2ff"} />
            <HUDStat label="INTERCEPTIONS" value={hits} />
          </div>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 2fr 1fr', gap: '20px' }}>
          
          <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
            <HUDPanel title="BIOMETRIC WAVE">
               <div style={{ height: '120px', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                 <motion.div animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.7, 0.3] }} transition={{ repeat: Infinity, duration: 2 }} style={{ width: '80px', height: '80px', border: '2px solid #00f2ff', borderRadius: '50%', boxShadow: '0 0 20px #00f2ff' }} />
                 <div style={{ position: 'absolute', color: '#00f2ff', fontSize: '10px' }}>SCANNING...</div>
               </div>
               <div style={{ fontSize: '10px', marginTop: '10px' }}>
                 {'>'} JITTER: 0.004ms<br/>
                 {'>'} FLOW: SYNCHRONIZED
               </div>
            </HUDPanel>
            <HUDPanel title="GLOBAL THREAT RADAR">
               <div style={{ position: 'relative', width: '150px', height: '150px', margin: '0 auto', border: '1px solid #00f2ff22', borderRadius: '50%' }}>
                  <motion.div animate={{ rotate: 360 }} transition={{ repeat: Infinity, duration: 3, ease: "linear" }} style={{ position: 'absolute', top: 0, left: '50%', width: '1px', height: '50%', background: 'linear-gradient(to top, #00f2ff, transparent)', originY: 'bottom' }} />
                  {isBot && <motion.div animate={{ scale: [1, 2, 1], opacity: [1, 0, 1] }} transition={{ repeat: Infinity }} style={{ position: 'absolute', top: '30%', left: '40%', width: '8px', height: '8px', background: '#ff0033', borderRadius: '50%' }} />}
               </div>
            </HUDPanel>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
            <HUDPanel title="NEURAL BUFFER INTERFACE" style={{ flex: 1 }}>
              <textarea 
                onChange={handleInput}
                placeholder="EXECUTE SYSTEM VERIFICATION..."
                style={{ width: '100%', height: '70%', background: 'transparent', border: 'none', color: '#fff', fontSize: '24px', outline: 'none', resize: 'none', padding: '15px' }}
              />
              <div style={{ display: 'flex', gap: '15px' }}>
                <button onClick={executeHoneypot} style={{ flex: 1, background: '#ff003322', color: '#ff0033', border: '1px solid #ff0033', padding: '15px', cursor: 'pointer', fontWeight: 'bold' }}>INJECT BOT ATTACK</button>
                <button onClick={() => window.location.reload()} style={{ background: '#00f2ff11', border: '1px solid #00f2ff', color: '#00f2ff', padding: '0 25px', cursor: 'pointer' }}>REBOOT</button>
              </div>
            </HUDPanel>

            <AnimatePresence>
              {isBot && (
                <motion.div initial={{ y: 50, opacity: 0 }} animate={{ y: 0, opacity: 1 }} style={{ background: '#ff003311', border: '1px solid #ff0033', padding: '20px', borderRadius: '2px' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '10px', color: '#ff0033', fontSize: '14px', fontWeight: 'bold' }}>
                    <AlertTriangle size={20} /> DECEPTION PROTOCOL: ACTIVE
                  </div>
                  <pre style={{ fontSize: '11px', color: '#00f2ff', marginTop: '15px', background: '#000', padding: '10px' }}>
                    {JSON.stringify({ status: "REDIRECTED", target: "SHADOW_B", token: "NX_8821_ROOT" }, null, 2)}
                  </pre>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <HUDPanel title="SYSTEM_TERMINAL">
            <div style={{ fontSize: '11px', color: '#00f2ff', height: '400px', overflowY: 'hidden', display: 'flex', flexDirection: 'column', gap: '8px' }}>
              {logs.map((log, i) => (
                <div key={i} style={{ borderLeft: `2px solid ${log.includes('CRITICAL') ? '#ff0033' : '#00f2ff'}`, paddingLeft: '10px' }}>
                  {'>'} {log}
                </div>
              ))}
              <motion.div animate={{ opacity: [0, 1] }} transition={{ repeat: Infinity }} style={{ width: '8px', height: '15px', background: '#00f2ff' }} />
            </div>
          </HUDPanel>
        </div>

        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '10px', color: '#00f2ff66', borderTop: '1px solid #00f2ff22', paddingTop: '15px' }}>
          <div>ENCRYPTION: AES-512-RSA</div>
          <div>CORE_LOAD: 14.2%</div>
          <div>BEHAVIORAL_DNA: VERIFIED</div>
        </div>
      </div>
    </div>
  );
};

const HUDPanel = ({ title, children, style }) => (
  <div style={{ background: 'rgba(0, 10, 20, 0.9)', border: '1px solid #00f2ff22', padding: '20px', position: 'relative', overflow: 'hidden', ...style }}>
    <div style={{ fontSize: '9px', color: '#00f2ff', opacity: 0.5, marginBottom: '15px', letterSpacing: '2px', borderBottom: '1px solid #00f2ff22', paddingBottom: '5px' }}>// {title}</div>
    {children}
  </div>
);

const HUDStat = ({ label, value, color = "#00f2ff" }) => (
  <div style={{ textAlign: 'right' }}>
    <div style={{ fontSize: '9px', color: '#00f2ff66', letterSpacing: '1px' }}>{label}</div>
    <div style={{ fontSize: '16px', fontWeight: '900', color, textShadow: `0 0 10px ${color}` }}>{value}</div>
  </div>
);

export default GodTierHUD;
