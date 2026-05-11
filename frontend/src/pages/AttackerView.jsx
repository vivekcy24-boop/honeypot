import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Terminal, Folder, FileCode, ShieldAlert, Ghost, Database } from 'lucide-react';

const AttackerView = () => {
  const [terminalLines, setTerminalLines] = useState([
    "root@auth-server:~# access granted",
    "root@auth-server:~# ls -la /mnt/shadow_vault"
  ]);

  const fakeFiles = [
    { name: "admin_passwords.txt", size: "2KB", date: "2026-05-10" },
    { name: "user_pII_dump.sql", size: "850MB", date: "2026-05-11" },
    { name: "rsa_private_key", size: "4KB", date: "2026-05-09" }
  ];

  return (
    <div style={{ backgroundColor: '#050505', color: '#00ff41', height: '100vh', width: '100vw', padding: '20px', fontFamily: 'monospace', overflow: 'hidden' }}>
      
      {/* TOP STATUS BAR */}
      <div style={{ borderBottom: '1px solid #00ff4133', paddingBottom: '10px', marginBottom: '20px', display: 'flex', justifyContent: 'space-between' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
          <Ghost size={20} />
          <span>ATTACKER_SESSION_ID: 0x882A_TRAPPED</span>
        </div>
        <div style={{ color: '#ff0033', fontWeight: 'bold', animation: 'pulse 1s infinite' }}>
          ● LIVE CONNECTION
        </div>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1.5fr', gap: '20px', height: '80%' }}>
        
        {/* FAKE FILE SYSTEM (What the hacker sees) */}
        <div style={{ border: '1px solid #00ff4122', padding: '15px', background: 'rgba(0,255,65,0.02)' }}>
          <div style={{ fontSize: '10px', opacity: 0.5, marginBottom: '10px' }}>// DIRECTORY: /mnt/shadow_vault</div>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
            {fakeFiles.map((f, i) => (
              <motion.div 
                initial={{ x: -10, opacity: 0 }} 
                animate={{ x: 0, opacity: 1 }} 
                transition={{ delay: i * 0.2 }}
                key={i} 
                style={{ display: 'flex', justifyContent: 'space-between', borderBottom: '1px solid #00ff4111', paddingBottom: '5px' }}
              >
                <span style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                  <FileCode size={14} /> {f.name}
                </span>
                <span style={{ fontSize: '10px' }}>{f.size}</span>
              </motion.div>
            ))}
          </div>
          <div style={{ marginTop: '30px', padding: '10px', border: '1px dashed #ff003355', textAlign: 'center' }}>
            <ShieldAlert size={20} color="#ff0033" style={{ margin: '0 auto 5px' }} />
            <div style={{ fontSize: '9px', color: '#ff0033' }}>DECEPTION_ENGINE: FEEDING_SYNTHETIC_METADATA</div>
          </div>
        </div>

        {/* TERMINAL EMULATOR */}
        <div style={{ border: '1px solid #00ff4122', padding: '15px', background: '#000' }}>
           <div style={{ color: '#00ff41', fontSize: '12px' }}>
             {terminalLines.map((line, i) => (
               <div key={i} style={{ marginBottom: '5px' }}>{line}</div>
             ))}
             <motion.div 
                animate={{ opacity: [0, 1] }} 
                transition={{ repeat: Infinity, duration: 0.8 }}
                style={{ display: 'inline-block', width: '8px', height: '15px', background: '#00ff41' }}
             />
           </div>
        </div>
      </div>

      <div style={{ position: 'absolute', bottom: '20px', left: '20px', fontSize: '9px', opacity: 0.3 }}>
        THIS IS A SYNTHETIC SHADOW ENVIRONMENT. ALL DATA IS FAKE.
      </div>

      <style>{`
        @keyframes pulse { 0% { opacity: 1; } 50% { opacity: 0.4; } 100% { opacity: 1; } }
      `}</style>
    </div>
  );
};

export default AttackerView;
