'use client';
import React from 'react';
import { useGameStore } from '../store/useGameStore';

export default function FactionSelect() {
  const { setScreen, setFaction } = useGameStore();

  const handleSelectFaction = (faction: string, branch: string) => {
    setFaction(faction, branch);
    setScreen('DECKBUILDING');
  };

  return (
    <div className="flex flex-col items-center justify-center h-full">
      <div className="text-center mb-10">
        <h2 className="text-3xl font-black uppercase tracking-widest mb-2">Escolha seu Clã</h2>
      </div>

      <div className="flex gap-8">
        {/* ─── SANGRIATUS ─── */}
        <button 
          onClick={() => handleSelectFaction('Sangriatus', 'Expansionistas')} 
          className="w-80 border border-red-900/50 bg-gradient-to-b from-black to-red-950/40 p-6 flex flex-col items-center justify-start gap-4 hover:border-red-500 hover:scale-105 transition-all group rounded-md text-left"
        >
          <div className="w-20 h-20 shrink-0 rounded-full bg-red-900 border-4 border-red-700 flex items-center justify-center group-hover:shadow-[0_0_30px_rgba(220,38,38,0.5)] transition-all">
            <span className="text-3xl">⚔️</span>
          </div>
          <div className="text-center w-full">
            <h3 className="text-2xl font-black uppercase text-red-500 tracking-widest">Sangriatus</h3>
            <p className="text-xs text-red-300/70 font-bold uppercase tracking-widest border-b border-red-900/50 pb-2 mb-2">Expansionistas</p>
          </div>
          <div className="text-xs text-neutral-400 leading-relaxed flex flex-col gap-3">
            <p>
              Surgiu no ano 1 D.C (Depois do Cataclismo) como um bastião da humanidade. Nos tempos atuais, não possuem sequer metade da glória que possuíram. Mas sabem que se conquistarem a nova terra, talvez reerguer sua posição seja um sonho alcançável.
            </p>
            <p className="text-red-200/80 italic font-bold">
              Foco: Quantidade e táticas de guerrilha. Crescer as unidades para formar uniões e usar sabiamente as táticas no momento certo é uma escolha fatal para o inimigo.
            </p>
          </div>
        </button>

        {/* ─── ILUMINADOS ─── */}
        <button 
          onClick={() => handleSelectFaction('Iluminados', 'Tradicionalistas')} 
          className="w-80 border border-blue-900/50 bg-gradient-to-b from-black to-blue-950/40 p-6 flex flex-col items-center justify-start gap-4 hover:border-blue-500 hover:scale-105 transition-all group rounded-md text-left"
        >
          <div className="w-20 h-20 shrink-0 rounded-full bg-blue-900 border-4 border-blue-700 flex items-center justify-center group-hover:shadow-[0_0_30px_rgba(37,99,235,0.5)] transition-all">
            <span className="text-3xl">👁️</span>
          </div>
          <div className="text-center w-full">
            <h3 className="text-2xl font-black uppercase text-blue-500 tracking-widest">Iluminados</h3>
            <p className="text-xs text-blue-300/70 font-bold uppercase tracking-widest border-b border-blue-900/50 pb-2 mb-2">Tradicionalistas</p>
          </div>
          <div className="text-xs text-neutral-400 leading-relaxed flex flex-col gap-3">
            <p>
              Os orgulhosos iluminados vivem numa crise após o constante declínio da magia. Mesmo após a junção das grandes escolas arcanas, eles temem o fim iminente.
            </p>
            <p className="text-blue-200/80 italic font-bold">
              Foco: A parte do clã que não aceitou bem a junção das escolas. Preferem se manter na boa e velha magia arcana como a única e verdadeira soberana sobre todas as outras.
            </p>
          </div>
        </button>
      </div>

      <button onClick={() => setScreen('MENU')} className="mt-12 text-sm text-neutral-500 hover:text-white uppercase font-bold tracking-widest transition-colors">
        ← Voltar
      </button>
    </div>
  );
}