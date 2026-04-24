'use client';
import React from 'react';
import { useGameStore } from '../store/useGameStore';

export default function MainMenu() {
  const { setScreen, setGameMode } = useGameStore();

  const handleSelectMode = (mode: 'SOBREVIVENCIA' | 'CONQUISTA' | 'TESTE') => {
    setGameMode(mode);
    setScreen('FACTION_SELECT');
  };

  return (
    <div className="flex flex-col items-center justify-center h-full relative">
      <div className="z-10 flex flex-col items-center gap-10">
        <div className="text-center">
          <h1 className="text-6xl font-black uppercase tracking-tighter italic text-transparent bg-clip-text bg-gradient-to-b from-white to-neutral-500 drop-shadow-2xl mb-2">
            Tabuleiro Game
          </h1>
          <p className="text-neutral-400 tracking-[0.3em] text-sm uppercase font-bold">Companion App V1.0</p>
        </div>

        <div className="flex flex-col gap-4 w-96">
          <MenuButton 
            title="Sobrevivência" 
            subtitle="Solo/Co-op • Enfrente as Bestas" 
            onClick={() => handleSelectMode('SOBREVIVENCIA')} 
            highlight={true}
            disabled={false} 
          />
          <MenuButton 
            title="Conquista" 
            subtitle="1vs1 • Conexão em Rede" 
            onClick={() => handleSelectMode('CONQUISTA')} 
            disabled={false} 
          />
          <MenuButton 
            title="Teste de Mesa" 
            subtitle="Admin Mode • Jogue pelos dois lados" 
            onClick={() => handleSelectMode('TESTE')} 
            disabled={false}
          />
        </div>
      </div>
    </div>
  );
}

function MenuButton({ title, subtitle, onClick, disabled, highlight }: any) {
  return (
    <button 
      onClick={onClick} disabled={disabled}
      className={`relative p-4 flex flex-col items-center justify-center border-2 transition-all duration-300
        ${disabled ? 'opacity-30 cursor-not-allowed border-neutral-800 bg-neutral-900' : 'cursor-pointer hover:scale-105'}
        ${highlight && !disabled ? 'border-yellow-600 bg-yellow-900/20 hover:bg-yellow-900/40 hover:border-yellow-400 shadow-[0_0_20px_rgba(202,138,4,0.15)]' : 'border-white/10 bg-black/50 hover:border-white/30 hover:bg-white/5'}
        w-full rounded-lg overflow-hidden group`}
    >
      <h2 className="text-2xl font-black uppercase tracking-widest text-white mb-1 group-hover:text-yellow-500 transition-colors">
        {title}
      </h2>
      <p className="text-xs text-neutral-400 font-bold tracking-widest uppercase">
        {subtitle}
      </p>
    </button>
  );
}