import React, { useState } from 'react';

export function Sidebar({ effort, setEffort, onRoll }: any) {
  const [diceQty, setDiceQty] = useState(1);
  const [lastRoll, setLastRoll] = useState<number | null>(null);

  const handleRoll = () => {
    let total = 0;
    for(let i=0; i < diceQty; i++) total += Math.floor(Math.random() * 6) + 1;
    setLastRoll(total);
    onRoll(total);
  };

  return (
    <aside style={{ width: '200px', padding: '15px', borderRight: '1px solid #c9a84c', background: '#0a0806' }}>
      {/* Contador de Esforço */}
      <div style={{ marginBottom: '20px', textAlign: 'center', border: '1px solid #c9a84c', padding: '10px' }}>
        <p style={{ fontSize: '10px', color: '#c9a84c' }}>ESFORÇO LOGÍSTICO</p>
        <h2 style={{ fontSize: '24px', color: '#fff' }}>{effort}</h2>
        <div style={{ display: 'flex', justifyContent: 'center', gap: '5px' }}>
          <button onClick={() => setEffort(effort + 1)}>+</button>
          <button onClick={() => setEffort(Math.max(0, effort - 1))}>-</button>
        </div>
      </div>

      {/* Dados Numéricos */}
      <div style={{ textAlign: 'center' }}>
        <p style={{ fontSize: '10px' }}>ROLAGEM DE DADOS</p>
        <input 
          type="number" 
          value={diceQty} 
          onChange={(e) => setDiceQty(Number(e.target.value))}
          style={{ width: '50px', background: '#222', color: '#fff', border: '1px solid #444', textAlign: 'center' }}
        />
        <button onClick={handleRoll} style={{ display: 'block', width: '100%', marginTop: '5px', background: '#c9a84c' }}>
          ROLAR {diceQty}d6
        </button>
        {lastRoll !== null && (
          <div style={{ fontSize: '32px', marginTop: '10px', fontWeight: 'bold', color: '#f0d080' }}>
            {lastRoll}
          </div>
        )}
      </div>
    </aside>
  );
}