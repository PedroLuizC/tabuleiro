import React, { useState } from 'react';

export function TCGCard({ card, isActive, isSelected, onPlay, onExhaust, onModifyStat, onDiscard, onSelect }: any) {
  const isSpell = ['Magia', 'Tática', 'Arte Marcial'].includes(card.type);

  return (
    <div
      onClick={onSelect}
      style={{
        width: '140px', // Reduzido
        height: '200px', // Reduzido
        position: 'relative',
        borderRadius: '8px',
        border: `2px solid ${isSelected ? 'var(--gold)' : '#2a2416'}`,
        background: card.exhausted ? '#1a1a1a' : '#0a0806',
        display: 'flex',
        flexDirection: 'column',
        transition: 'all 0.2s',
        transform: card.exhausted ? 'rotate(5deg) translateY(5px)' : 'none',
        opacity: card.exhausted ? 0.7 : 1,
        cursor: 'pointer',
        boxShadow: isSelected ? '0 0 15px var(--gold)' : '0 4px 10px rgba(0,0,0,0.5)'
      }}
    >
      {/* Nome e Tier */}
      <div style={{ padding: '4px', background: 'rgba(255,255,255,0.05)', fontSize: '9px', fontWeight: 'bold' }}>
        {card.name.toUpperCase()} {card.tier && `(T${card.tier})`}
      </div>

      {/* Mini Imagem / Ícone */}
      <div style={{ height: '50px', background: '#111', display: 'flex', justifyContent: 'center', alignItems: 'center', fontSize: '20px' }}>
        {card.type === 'Campeão' ? '👑' : card.type === 'Construção' ? '🏰' : '⚔️'}
      </div>

      {/* Texto da Carta - Compacto */}
      <div style={{ flex: 1, padding: '4px', fontSize: '9px', background: '#f5e6c8', color: '#1a1a1a', overflowY: 'auto' }}>
        {card.description || "Sem descrição."}
      </div>

      {/* Stats - Apenas se não for magia */}
      {!isSpell && card.stats && (
        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '1px', background: '#000', fontSize: '8px' }}>
          <div style={{ color: '#ff4d4d', textAlign: 'center' }}>HP:{card.stats.hp}</div>
          <div style={{ color: '#4da6ff', textAlign: 'center' }}>MN:{card.stats.mana}</div>
          <div style={{ color: '#ffaa00', textAlign: 'center' }}>PD:{card.stats.pod}</div>
        </div>
      )}

      {/* Botão Jogar (se na mão) */}
      {!isActive && (
        <button 
          onClick={(e) => { e.stopPropagation(); onPlay(); }}
          style={{ position: 'absolute', bottom: 0, width: '100%', background: '#1a5c1a', color: 'white', border: 'none', fontSize: '10px', padding: '4px' }}
        >
          JOGAR
        </button>
      )}
    </div>
  );
}