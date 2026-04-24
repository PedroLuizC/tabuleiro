// Deckbuilder.tsx
'use client';

import React, { useState, useMemo, useEffect } from 'react';
import { useGameStore } from '../store/useGameStore';
import { PREBUILT_SANGRIATUS } from '../data/prebuilt-sangriatus';
import { PREBUILT_ILUMINADOS } from '../data/prebuilt-iluminados';
import sangriatusData from '../data/sangriatus.json';
import iluminadosData from '../data/iluminados.json';
import artesMarciaisData from '../data/artes-marciais.json';
import taticasData from '../data/taticas.json';
import locaisData from '../data/locais.json';
import magiasElementaisData from '../data/magias-elementais.json';
import magiasArcanasData from '../data/magias-arcanas.json';

const safeArr = (data: any) => {
  if (!data) return [];
  if (Array.isArray(data)) return data;
  if (data.default && Array.isArray(data.default)) return data.default;
  return [];
};

const FILTERS = ['Todas', 'Unidades', 'Construções', 'Magias', 'Artes Marciais', 'Táticas', 'Locais'];

export default function Deckbuilder() {
  const { selectedFaction, setScreen, saveSetup, setRoomId, setPlayerName } = useGameStore();

  const [deckCount, setDeckCount] = useState<Record<string, number>>({});
  const [champion, setChampion] = useState<any | null>(null);
  const [locais, setLocais] = useState<any[]>([]);
  const [filter, setFilter] = useState('Todas');
  const [warning, setWarning] = useState<string | null>(null);
  const [infoCard, setInfoCard] = useState<any | null>(null);
  const [showRoomModal, setShowRoomModal] = useState(false);
  const [roomInput, setRoomInput] = useState('');
  const [nameInput, setNameInput] = useState('');

  useEffect(() => {
    if (!selectedFaction) setScreen('FACTION_SELECT');
  }, [selectedFaction, setScreen]);

  const allCards = useMemo(() => {
    let factionCards = [];
    if (selectedFaction?.faction === 'Sangriatus') factionCards = safeArr(sangriatusData);
    if (selectedFaction?.faction === 'Iluminados') factionCards = safeArr(iluminadosData);
    
    const locaisTratados = safeArr(locaisData).map((l: any) => ({ ...l, type: 'Local Oculto' }));
    
    return [
      ...factionCards,
      ...safeArr(artesMarciaisData),
      ...safeArr(taticasData),
      ...locaisTratados,
      ...safeArr(magiasElementaisData),
      ...safeArr(magiasArcanasData)
    ].map(c => ({
      ...c,
      safeType: (c.type || '').toLowerCase().trim()
    }));
  }, [selectedFaction]);

  const cardsToShow = useMemo(() => {
    if (filter === 'Todas') return allCards;
    return allCards.filter(c => {
      if (filter === 'Unidades') return ['unidade', 'coletor', 'campeão'].includes(c.safeType);
      if (filter === 'Construções') return c.safeType === 'construção';
      if (filter === 'Magias') return c.safeType === 'magia';
      if (filter === 'Artes Marciais') return c.safeType === 'arte marcial';
      if (filter === 'Táticas') return c.safeType === 'tática de guerrilha';
      if (filter === 'Locais') return c.safeType === 'local oculto';
      return true;
    });
  }, [allCards, filter]);

  const totalCards = Object.values(deckCount).reduce((a, b) => a + b, 0);

  const showWarn = (msg: string) => {
    setWarning(msg);
    setTimeout(() => setWarning(null), 3000);
  };

  const handleAdd = (card: any) => {
    const t = card.safeType;
    if (t === 'local oculto') {
      if (locais.find(l => l.id === card.id)) return showWarn('Este local já foi escolhido.');
      if (locais.length >= 3) return showWarn('Você só pode escolher 3 locais.');
      setLocais([...locais, card]);
      return;
    }
    if (t === 'campeão' && !champion) {
      setChampion(card);
      return;
    }
    if (t === 'campeão' && champion?.id === card.id) {
      return showWarn('Este já é o seu líder.');
    }
    const qty = deckCount[card.id] || 0;
    if (totalCards >= 46) return showWarn('O baralho já está lotado (46 cartas).');
    if (t === 'construção' && qty >= 1) return showWarn('Proibido repetir construções.');
    if (['magia', 'tática de guerrilha', 'arte marcial'].includes(t) && qty >= 3) return showWarn('Máximo de 3 cópias permitidas.');
    if (t === 'campeão' && qty >= 2) return showWarn('Máximo de 2 campeões reservas.');

    setDeckCount(prev => ({ ...prev, [card.id]: qty + 1 }));
  };

  const handleRemove = (id: string, isLocal = false, isChamp = false) => {
    if (isLocal) return setLocais(locais.filter(l => l.id !== id));
    if (isChamp) return setChampion(null);
    setDeckCount(prev => {
      const next = { ...prev };
      if (next[id] > 1) next[id] -= 1;
      else delete next[id];
      return next;
    });
  };

  const loadPrebuilt = (deckConfig: any) => {
    const leader = allCards.find(c => c.id === deckConfig.leader);
    if (leader) setChampion(leader);
    else return showWarn('Campeão não encontrado no banco de dados.');

    const locaisAchados = deckConfig.locais.map((id: string) => allCards.find(c => c.id === id)).filter(Boolean);
    setLocais(locaisAchados);

    const validCards: Record<string, number> = {};
    Object.entries(deckConfig.cards).forEach(([id, qty]) => {
      if (allCards.find(c => c.id === id)) {
        validCards[id] = qty as number;
      }
    });
    setDeckCount(validCards);
  };

  const openLobby = () => {
    if (!champion) return showWarn('Selecione 1 Campeão como Líder.');
    if (locais.length !== 3) return showWarn('Selecione exatamente 3 Locais.');
    if (totalCards !== 46) return showWarn('O deck precisa de exatamente 46 cartas.');
    setShowRoomModal(true);
  };

  const confirmMarch = () => {
    if (!nameInput.trim()) return showWarn('Digite o seu nome!');
    if (!roomInput.trim()) return showWarn('Digite o nome da sala!');
    
    const finalRoomId = roomInput.trim().toLowerCase().replace(/\s+/g, '-');
    setPlayerName(nameInput.trim());
    setRoomId(finalRoomId);
    saveSetup(deckCount, champion.id, locais.map(l => l.id));
  };

  if (!selectedFaction) return null;

  return (
    <div className="h-screen bg-[#050505] text-neutral-200 font-sans flex flex-col overflow-hidden">
      
      {showRoomModal && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/90 backdrop-blur-md p-4">
          <div className="bg-neutral-900 border border-yellow-600/50 w-full max-w-sm rounded-lg overflow-hidden shadow-[0_0_50px_rgba(202,138,4,0.15)] flex flex-col items-center p-8 text-center">
            <span className="text-4xl mb-4">⚔️</span>
            <h2 className="text-xl font-black uppercase tracking-widest text-white mb-2">Conectar à Mesa</h2>
            <p className="text-xs text-neutral-400 mb-6 italic">
              Combine um nome de sala com seu oponente.
            </p>

            <input 
              type="text" 
              placeholder="Seu Nome (Ex: Jogador 1)"
              value={nameInput}
              onChange={e => setNameInput(e.target.value)}
              className="w-full bg-black border border-neutral-700 text-center text-white font-bold tracking-widest py-3 rounded outline-none focus:border-yellow-500 transition-colors mb-4"
            />

            <input 
              type="text" 
              placeholder="Nome da Sala (Ex: taverna)"
              value={roomInput}
              onChange={e => setRoomInput(e.target.value)}
              onKeyDown={e => e.key === 'Enter' && confirmMarch()}
              className="w-full bg-black border border-neutral-700 text-center text-white font-bold tracking-widest py-3 rounded outline-none focus:border-yellow-500 transition-colors mb-4"
            />

            <div className="flex gap-3 w-full mt-2">
              <button onClick={() => setShowRoomModal(false)} className="flex-1 py-3 border border-neutral-700 text-neutral-400 hover:text-white hover:bg-neutral-800 text-xs font-bold uppercase tracking-widest rounded transition-all">
                Cancelar
              </button>
              <button onClick={confirmMarch} className="flex-1 py-3 bg-yellow-600 hover:bg-yellow-500 text-black text-xs font-black uppercase tracking-widest rounded transition-all">
                Entrar
              </button>
            </div>
          </div>
        </div>
      )}

      {infoCard && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4" onClick={() => setInfoCard(null)}>
          <div className="bg-neutral-900 border border-yellow-900/50 w-full max-w-md rounded-lg overflow-hidden shadow-2xl" onClick={e => e.stopPropagation()}>
            <div className="p-4 bg-black border-b border-yellow-900/50 flex justify-between items-center">
              <div>
                <p className="text-[10px] font-bold uppercase tracking-widest text-neutral-500">{infoCard.type}</p>
                <h2 className="text-lg font-black text-yellow-500">{infoCard.name}</h2>
              </div>
              <button onClick={() => setInfoCard(null)} className="text-neutral-500 hover:text-red-500 font-black text-xl">✕</button>
            </div>
            
            <div className="p-4 max-h-[70vh] overflow-y-auto no-scrollbar">
              {infoCard.stats && (
                <div className="grid grid-cols-3 gap-2 mb-4 bg-black/50 p-3 rounded border border-neutral-800 text-center">
                  <div><span className="text-[10px] text-neutral-500 uppercase block">HP</span><span className="font-black text-red-500">{infoCard.stats.hp ?? '-'}</span></div>
                  <div><span className="text-[10px] text-neutral-500 uppercase block">MP</span><span className="font-black text-blue-500">{infoCard.stats.mana ?? '-'}</span></div>
                  <div><span className="text-[10px] text-neutral-500 uppercase block">INT</span><span className="font-black text-purple-500">{infoCard.stats.int ?? '-'}</span></div>
                  <div><span className="text-[10px] text-neutral-500 uppercase block">POD</span><span className="font-black text-orange-500">{infoCard.stats.pod ?? '-'}</span></div>
                  <div><span className="text-[10px] text-neutral-500 uppercase block">DEF</span><span className="font-black text-neutral-400">{infoCard.stats.def ?? '-'}</span></div>
                  <div><span className="text-[10px] text-neutral-500 uppercase block">AGI</span><span className="font-black text-green-500">{infoCard.stats.agi ?? '-'}</span></div>
                </div>
              )}

              {infoCard.abilities ? (
                <div className="flex flex-col gap-3">
                  {infoCard.abilities.map((ab: any, i: number) => (
                    <div key={i} className="bg-neutral-950 p-3 rounded border border-neutral-800">
                      <span className="text-xs font-bold text-yellow-600 block mb-1">[{ab.type}] {ab.name}</span>
                      <span className="text-sm text-neutral-300 italic">{ab.description}</span>
                    </div>
                  ))}
                </div>
              ) : infoCard.description ? (
                <p className="text-sm text-neutral-300 italic">{infoCard.description}</p>
              ) : (
                <p className="text-sm text-neutral-500 italic">Nenhuma habilidade registrada.</p>
              )}
            </div>
            <div className="p-4 bg-black border-t border-neutral-800 flex gap-2">
              <button onClick={() => { handleAdd(infoCard); setInfoCard(null); }} className="flex-1 py-3 bg-neutral-800 hover:bg-neutral-700 text-yellow-500 font-bold uppercase tracking-widest text-xs rounded transition-colors">
                Adicionar ao Deck
              </button>
            </div>
          </div>
        </div>
      )}

      <header className="h-16 border-b border-yellow-900/50 bg-black/80 flex items-center justify-between px-6 shrink-0 relative z-20">
        <div className="flex items-center gap-6">
          <button onClick={() => setScreen('FACTION_SELECT')} className="text-xs font-bold uppercase tracking-widest text-neutral-500 hover:text-yellow-500 transition-colors">← Voltar</button>
          <div className="w-px h-8 bg-neutral-800"></div>
          <div className="flex flex-col justify-center">
            <span className="text-[10px] font-bold uppercase tracking-widest text-neutral-500">Clã: <span className="text-white capitalize">{selectedFaction.faction}</span></span>
            <span className="text-[10px] font-bold uppercase tracking-widest text-neutral-500">Ramificação: <span className="text-white capitalize">{selectedFaction.branch}</span></span>
          </div>
          <div className="w-px h-8 bg-neutral-800"></div>
          <div className="flex items-center gap-2">
            {selectedFaction.faction === 'Sangriatus' && (
              <>
                <button onClick={() => loadPrebuilt(PREBUILT_SANGRIATUS.roloCompressor)} className="px-3 py-1.5 bg-red-950/30 border border-red-900 text-red-500 hover:bg-red-900 hover:text-white text-[10px] font-bold uppercase tracking-widest rounded transition-colors">Rolo Compressor</button>
                <button onClick={() => loadPrebuilt(PREBUILT_SANGRIATUS.cercoDeAco)} className="px-3 py-1.5 bg-red-950/30 border border-red-900 text-red-500 hover:bg-red-900 hover:text-white text-[10px] font-bold uppercase tracking-widest rounded transition-colors">Cerco de Aço</button>
                <button onClick={() => loadPrebuilt(PREBUILT_SANGRIATUS.blitzkrieg)} className="px-3 py-1.5 bg-red-950/30 border border-red-900 text-red-500 hover:bg-red-900 hover:text-white text-[10px] font-bold uppercase tracking-widest rounded transition-colors">Blitzkrieg</button>
              </>
            )}
            {selectedFaction.faction === 'Iluminados' && (
              <>
                <button onClick={() => loadPrebuilt(PREBUILT_ILUMINADOS.controleArcano)} className="px-3 py-1.5 bg-blue-950/30 border border-blue-900 text-blue-500 hover:bg-blue-900 hover:text-white text-[10px] font-bold uppercase tracking-widest rounded transition-colors">Controle Arcano</button>
                <button onClick={() => loadPrebuilt(PREBUILT_ILUMINADOS.vanguardaArcana)} className="px-3 py-1.5 bg-blue-950/30 border border-blue-900 text-blue-500 hover:bg-blue-900 hover:text-white text-[10px] font-bold uppercase tracking-widest rounded transition-colors">Vanguarda Arcana</button>
                <button onClick={() => loadPrebuilt(PREBUILT_ILUMINADOS.mestresDaIlusao)} className="px-3 py-1.5 bg-blue-950/30 border border-blue-900 text-blue-500 hover:bg-blue-900 hover:text-white text-[10px] font-bold uppercase tracking-widest rounded transition-colors">Mestres da Ilusão</button>
              </>
            )}
            <button onClick={() => { setDeckCount({}); setChampion(null); setLocais([]); }} className="px-3 py-1.5 border border-neutral-700 text-neutral-500 hover:bg-neutral-800 hover:text-white text-[10px] font-bold uppercase tracking-widest rounded transition-colors ml-2">
              Limpar Tudo
            </button>
          </div>
        </div>

        {warning && (
          <div className="absolute right-64 px-4 py-2 bg-red-950 border border-red-800 text-red-200 font-bold uppercase text-xs rounded animate-bounce">
            ⚠️ {warning}
          </div>
        )}

        <button 
          onClick={openLobby}
          className={`px-6 py-2 text-xs font-bold uppercase tracking-widest rounded transition-colors border
            ${(totalCards === 46 && champion && locais.length === 3) 
              ? 'bg-green-900/40 border-green-600 text-green-400 hover:bg-green-800 hover:text-white' 
              : 'bg-neutral-900 border-neutral-700 text-neutral-500 cursor-not-allowed'}`}
        >
          Marchar para Batalha
        </button>
      </header>

      <main className="flex-1 flex overflow-hidden">
        <section className="w-2/3 flex flex-col border-r border-yellow-900/30 bg-neutral-900/10">
          <div className="p-4 border-b border-yellow-900/30 bg-black/40 flex flex-wrap gap-2 shrink-0">
            {FILTERS.map(f => (
              <button key={f} onClick={() => setFilter(f)} 
                className={`px-3 py-1.5 text-xs font-bold uppercase rounded border transition-colors
                ${filter === f ? 'bg-yellow-900/40 border-yellow-600 text-yellow-500' : 'bg-neutral-900 border-neutral-800 text-neutral-500 hover:border-neutral-600'}`}>
                {f}
              </button>
            ))}
          </div>
          <div className="flex-1 overflow-y-auto p-4 flex flex-col gap-2 no-scrollbar">
            {cardsToShow.map(card => {
              const qty = deckCount[card.id] || 0;
              const isAdded = qty > 0 || champion?.id === card.id || locais.some(l => l.id === card.id);
              return (
                <div key={card.id} className={`p-3 rounded border flex justify-between items-center transition-colors 
                  ${isAdded ? 'bg-yellow-950/20 border-yellow-900/50' : 'bg-neutral-900/40 border-neutral-800 hover:border-neutral-700'}`}>
                  <div className="flex items-center gap-3 min-w-0 pr-4">
                    <h3 className="text-sm font-bold text-neutral-200 truncate">{card.name}</h3>
                    {qty > 0 && <span className="text-[10px] bg-yellow-600 text-black px-1.5 py-0.5 font-bold rounded">x{qty}</span>}
                  </div>
                  <div className="flex gap-2 shrink-0">
                    <button onClick={() => setInfoCard(card)} className="px-3 py-2 bg-neutral-800 border border-neutral-700 hover:border-blue-500 hover:text-blue-400 rounded text-[10px] font-black uppercase tracking-widest transition-all">
                      Info
                    </button>
                    <button onClick={() => handleAdd(card)} className="px-3 py-2 bg-neutral-800 border border-neutral-700 hover:border-yellow-600 hover:text-yellow-500 rounded text-[10px] font-black uppercase tracking-widest transition-all">
                      Adicionar
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        <section className="w-1/3 flex flex-col bg-neutral-900/30">
          <div className="p-4 border-b border-yellow-900/30 bg-black/60 shrink-0">
            <h2 className="text-sm font-black uppercase tracking-widest text-yellow-500">Resumo do Exército</h2>
            <div className="mt-2 flex justify-between text-xs font-bold text-neutral-400">
              <span>Cartas no Baralho</span>
              <span className={totalCards === 46 ? 'text-green-500' : 'text-yellow-600'}>{totalCards} / 46</span>
            </div>
          </div>
          <div className="flex-1 overflow-y-auto p-4 flex flex-col gap-6 no-scrollbar pb-10">
            <div>
              <h3 className="text-[10px] uppercase tracking-widest text-yellow-600 mb-2 border-b border-yellow-900/30 pb-1">Líder (Obrigatório)</h3>
              {champion ? (
                <AddedRow name={champion.name} onRemove={() => handleRemove(champion.id, false, true)} />
              ) : <p className="text-xs text-neutral-600 italic">Nenhum líder escolhido.</p>}
            </div>
            <div>
              <h3 className="text-[10px] uppercase tracking-widest text-purple-500 mb-2 border-b border-purple-900/30 pb-1">Locais Ocultos ({locais.length}/3)</h3>
              <div className="flex flex-col gap-2">
                {locais.map(l => <AddedRow key={l.id} name={l.name} onRemove={() => handleRemove(l.id, true)} />)}
                {locais.length === 0 && <p className="text-xs text-neutral-600 italic">Nenhum local escolhido.</p>}
              </div>
            </div>
            <div>
              <h3 className="text-[10px] uppercase tracking-widest text-red-500 mb-2 border-b border-red-900/30 pb-1">Baralho Principal</h3>
              <div className="flex flex-col gap-2">
                {Object.keys(deckCount).length === 0 && <p className="text-xs text-neutral-600 italic">Adicione cartas do catálogo.</p>}
                {Object.entries(deckCount).map(([id, qty]) => {
                  const card = allCards.find(c => c.id === id);
                  if (!card) return null;
                  return <AddedRow key={id} name={card.name} qty={qty} onRemove={() => handleRemove(id)} />;
                })}
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}

function AddedRow({ name, qty, onRemove }: any) {
  return (
    <div className="flex justify-between items-center bg-black/40 border border-neutral-800 p-2 rounded group hover:border-neutral-600 transition-colors">
      <div className="min-w-0 pr-2 flex items-center gap-2">
        <p className="text-xs font-bold text-neutral-300 truncate">{name}</p>
        {qty && <span className="text-[10px] bg-yellow-900/50 text-yellow-500 px-1.5 py-0.5 font-bold rounded">x{qty}</span>}
      </div>
      <button onClick={onRemove} className="text-neutral-600 hover:text-red-500 px-2 transition-colors font-black">✕</button>
    </div>
  );
}