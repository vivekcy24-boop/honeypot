import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Database, Zap, Binary, User, FileText, Lock, ShieldAlert, Cpu, Bot, Settings, RefreshCcw } from 'lucide-react';

const EntropyPrimeDeceptionForge = () => {
  const [dataLogs, setDataLogs] = useState(["[SYS] DECEPTION FORGE ACTIVE", "[AI] SEEDING ENTRPOY..."]);
  const [activeGeneration, setActiveGeneration] = useState(false);
  const [fakeCredentials, setFakeCredentials] = useState([]);
  const [fakePII, setFakePII] = useState([]);
  const [config, setConfig] = useState({ complexity: 90, noise: 75, format: 'JSON' });

  // Real-time Logging Stream
  useEffect(() => {
    const interval = setInterval(() => {
      const msgs = [
        "> SYNTHESIZING FAKE RSA KEY...",
        "> GENERATING FAKE USER PROFILE: DECEPT_001",
        "> COMPUTING FAKE VAULT HASH...",
        "> FEEDING DUMMY PII TO SANDBOX",
        "> ROTATING SHADOW VAULT_DELTA..."
      ];
      setDataLogs(prev => [msgs[Math.floor(Math.random() * msgs.length)], ...prev].slice(0, 15));
    }, 2500);
    return () => clearInterval(interval);
  }, []);

  const generateDataPacket = () => {
    setActiveGeneration(true);
    setFakeCredentials([
      { name: "fake_admin_bypass_01", value: "DECEPT_ADMIN_NULL" },
      { name: "fake_token_0x33", value: "SYNTHETIC__HAC__ROOT" }
    ]);
    setFakePII([
      { name: "dummy_pII_exfil.json", path: "/admin/backup/logs" },
      { name: "shadow_file_exploit.exe", path: "/mnt/fake_vaul" }
    ]);
    setDataLogs(prev => ["> CRITICAL: INJECTING SYNTHETIC PACKET_B_99", ...prev].slice(0, 15));
    setTimeout(() => setActiveGeneration(false), 2000);
  };

  const themeColor = '#00f2ff';
  const accentColor = '#ff0033';

  return (
    <div style={{ backgroundColor: '#020408', color: themeColor, height: '100vh', width: '100vw', overflow: 'hidden', fontFamily: 'monospace', display: 'flex', flexDirection: 'column' }}>
      
      {/* HEADER */}
      <div style={{ display: 'flex', justifyContent: 'space-between', borderBottom: `1px solid ${themeColor}33`, padding: '15px 20px', background: 'rgba(0,10,20,0.9)' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <ShieldAlert color={themeColor} />
          <h1 style={{ letterSpacing: '4px', margin: 0, fontSize: '20px' }}>ENTROPY_PRIME :: DECEPTION<span style={{color: '#fff'}}>_FORGE</span></h1>
        </div>
        <div style={{ fontSize: '10px', display: 'flex', gap: '20px', alignItems: 'center', opacity: 0.7 }}>
          <span>● DECEPTION_ACTIVE</span>
          <span>● AI_SEED_01X</span>
          <button onClick={() => window.location.reload()} style={{background: 'transparent', border: 'none', color: themeColor, cursor: 'pointer'}}><RefreshCcw size={14}/></button>
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 2fr 1fr', gap: '15px', padding: '15px', flex: 1 }}>
        
        {/* LEFT: GEN SETTINGS & STATUS */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
          <Panel title="GENERATION METRICS" theme={themeColor}>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px', padding: '10px' }}>
               <MetricCard title="SYNTHETIC ENTROPY" value={`${config.complexity}%`} theme={themeColor} />
               <MetricCard title="DECEPTION NOISE" value={`${config.noise}%`} theme={themeColor} />
               <MetricCard title="SANDBOX SYNC" value={dataLogs.length > 5 ? 'ACTIVE' : 'IDLE'} theme={themeColor} />
               <MetricCard title="FAKE FILES" value={fakePII.length + fakeCredentials.length} theme={themeColor} />
            </div>
          </Panel>

          <Panel title="DECEPTION CONFIG" theme={themeColor}>
             <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', fontSize: '10px' }}>
                <Slider label="Complexity" value={config.complexity} />
                <Slider label="Noise" value={config.noise} />
                <div style={{ display: 'flex', justifyContent: 'space-between', border: `1px solid ${themeColor}22`, padding: '8px' }}>
                   <span>Format:</span> <span style={{ color: '#fff' }}>{config.format}</span>
                </div>
             </div>
          </Panel>
        </div>

        {/* CENTER: DATA FORGE & OUTPUT */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
          <Panel title="SYNTHETIC DATA FORGE" theme={themeColor} style={{ flex: 1, position: 'relative' }}>
             <textarea 
                placeholder="TYPE TO SEED ENTROPY BUFFER..."
                style={{ width: '100%', height: '120px', background: 'transparent', border: 'none', color: '#fff', fontSize: '18px', outline: 'none', resize: 'none' }}
             />
             <button 
               onClick={generateDataPacket}
               style={{ width: '100%', padding: '15px', background: `${accentColor}11`, border: `1px solid ${accentColor}`, color: accentColor, cursor: 'pointer', fontWeight: 'bold', letterSpacing: '2px', fontSize: '12px' }}
             >
               {activeGeneration ? 'FORGING PACKET...' : 'FORGE FAKE DATA PACKET'}
             </button>

             <AnimatePresence>
                {activeGeneration && (
                  <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} style={{ position: 'absolute', inset: 0, background: 'rgba(15,0,0,0.98)', border: `2px solid ${accentColor}`, padding: '20px', zIndex: 100, display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center' }}>
                     <Zap size={40} color={accentColor} style={{marginBottom: '10px'}} />
                     <code style={{color: accentColor, fontSize: '10px'}}>[!] INJECTING ENTROPY...</code>
                  </motion.div>
                )}
             </AnimatePresence>
          </Panel>

          <Panel title="SYNTHETIC OUTPUT INSPECTOR" theme={themeColor}>
              <pre style={{ fontSize: '11px', margin: 0, background: '#000', padding: '15px', border: `1px solid ${themeColor}22`, height: '200px', overflow: 'hidden' }}>
                {JSON.stringify({ credentials: fakeCredentials, pII: fakePII }, null, 2)}
              </pre>
          </Panel>
        </div>

        {/* RIGHT: FORGE LOGS */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
          <Panel title="FORGE_LOGS::AI_SEED" theme={themeColor} style={{ flex: 1 }}>
            <div style={{ fontSize: '10px', height: '100%', overflow: 'hidden', display: 'flex', flexDirection: 'column', gap: '6px' }}>
              {dataLogs.map((log, i) => (
                <div key={i} style={{ marginBottom: '4px', borderLeft: `2px solid ${log.includes('CRITICAL') ? accentColor : themeColor}`, paddingLeft: '8px' }}>
                  {log}
                </div>
              ))}
            </div>
          </Panel>
          <Panel title="SYSTEM_INFO" theme={themeColor}>
             <div style={{ fontSize: '9px', opacity: 0.6, display: 'flex', flexDirection: 'column', gap: '5px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between' }}><span>CORE:</span><span>14.2%</span></div>
                <div style={{ display: 'flex', justifyContent: 'space-between' }}><span>SANDBOX:</span><span style={{color: dataLogs.length > 5 ? '#0f0' : '#f00'}}>{dataLogs.length > 5 ? 'SYNCED' : 'IDLE'}</span></div>
             </div>
          </Panel>
        </div>

      </div>

    </div>
  );
};

const Panel = ({ title, children, style, theme }) => (
  <div style={{ background: 'rgba(0, 5, 12, 0.95)', border: `1px solid ${theme}22`, padding: '15px', display: 'flex', flexDirection: 'column', backdropFilter: 'blur(10px)', ...style }}>
    <div style={{ fontSize: '8px', color: `${theme}88`, letterSpacing: '2px', borderBottom: `1px solid ${theme}22`, marginBottom: '12px', paddingBottom: '5px', display: 'flex', alignItems: 'center', gap: '5px' }}><Cpu size={10}/> // {title}</div>
    {children}
  </div>
);

const MetricCard = ({ title, value, theme }) => (
  <div style={{ border: `1px solid ${theme}22`, padding: '10px', textAlign: 'center' }}>
     <div style={{ fontSize: '18px', fontWeight: 'bold', color: '#fff' }}>{value}</div>
     <div style={{ fontSize: '8px', opacity: 0.6 }}>{title}</div>
  </div>
);

const Slider = ({ label, value }) => (
   <div style={{ border: '1px solid #00f2ff22', padding: '10px' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '5px' }}><span>{label}</span><span style={{ color: '#fff' }}>{value}%</span></div>
      <input type="range" style={{ width: '100%', appearance: 'none', background: '#00f2ff22', height: '3px', accentColor: '#00f2ff' }} />
   </div>
);

export default EntropyPrimeDeceptionForge;
