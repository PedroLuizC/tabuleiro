'use client';

import React, { useEffect, useState } from 'react';
import { useGameStore, CardData } from '../store/useGameStore';
import { useStorage, useMutation, useSelf, useOthers } from '../../liveblocks.config';
import { formatCardToMarkdown } from '../utils/cardFormatter';
import { ALL_CARDS } from '../data';

export default function MesaDeSaque() {
  const { 
    playerDeckConfig, initialChampion, selectedLocais, selectedFaction, playerName, gameMode,
    playerDrawPile, playerHand, playerDiscardPile, hasDrawnInitialHand, hasUsedMulligan,
    setDrawPile, drawInitialHand, mulligan, drawPlayerCard, discardFromHand, drawSpecificCard, retrieveFromDiscard, setScreen 
  } = useGameStore();

  const globalDecks = useStorage((root) => root.globalDecks);
  const globalLog = useStorage((root) => root.globalLog);
  const currentRound = useStorage((root) => root.currentRound);
  const currentTurn = useStorage((root) => root.currentTurn);
  
  const self = useSelf();
  const others = useOthers();

  const [initialized, setInitialized] = useState(false);
  const [copyFeedback, setCopyFeedback] = useState<string | null>(null);
  
  const [activeModal, setActiveModal] = useState<'NONE' | 'MENU' | 'SEARCH_DECK' | 'CEMETERY'>('NONE');

  const pushJoinLog = useMutation(({ storage }, name: string) => {
    storage.get('globalLog').insert({
      type: 'Sistema',
      name: `🟢 ${name} entrou na sala.`,
      uniqueId: `join-${Date.now()}-${Math.random()}`
    }, 0);
  }, []);

  useEffect(() => {
    if (self && globalLog && !initialized && playerName) {
      pushJoinLog(playerName);
      setInitialized(true);
      
      if (playerDrawPile.length === 0 && playerHand.length === 0 && playerDiscardPile.length === 0 && !hasDrawnInitialHand) {
        let deckToShuffle: CardData[] = [];
        Object.entries(playerDeckConfig).forEach(([id, qty]) => {
          const template = ALL_CARDS.find((c: any) => c.id === id);
          if (template) {
            for (let i = 0; i < qty; i++) {
              deckToShuffle.push({ 
                ...template, 
                uniqueId: `deck-${id}-${Math.random().toString(36).substring(7)}` 
              });
            }
          }
        });
        
        for (let i = deckToShuffle.length - 1; i > 0; i--) {
          const j = Math.floor(Math.random() * (i + 1));
          [deckToShuffle[i], deckToShuffle[j]] = [deckToShuffle[j], deckToShuffle[i]];
        }
        
        setDrawPile(deckToShuffle);
      }
    }
  }, [self, globalLog, initialized, playerName, playerDeckConfig, setDrawPile, pushJoinLog, playerDrawPile.length, playerHand.length, playerDiscardPile.length, hasDrawnInitialHand]);

  const drawSharedCard = useMutation(({ storage }, deckName: 'ferramentas'|'artefatos'|'criaturas'|'locais') => {
    const decksObj = storage.get('globalDecks');
    const targetDeckList = decksObj.get(deckName);

    if (targetDeckList.length === 0) return;

    const randomIndex = Math.floor(Math.random() * targetDeckList.length);
    const card = targetDeckList.get(randomIndex);

    if (!card) return;

    targetDeckList.delete(randomIndex);

    storage.get('globalLog').insert({
      ...card,
      uniqueId: `global-${card.id}-${Math.random().toString(36).substring(7)}`
    } as any, 0); 
  }, []);

  const drawBoss = useMutation(({ storage }) => {
    const decksObj = storage.get('globalDecks');
    const criaturasList = decksObj.get('criaturas');
    
    if (criaturasList.length === 0) return;

    const bossIndexes: number[] = [];
    for (let i = 0; i < criaturasList.length; i++) {
      const c = criaturasList.get(i);
      if (c && c.tier && c.tier >= 3) {
        bossIndexes.push(i);
      }
    }

    if (bossIndexes.length === 0) return;

    const chosenIdx = bossIndexes[Math.floor(Math.random() * bossIndexes.length)];
    const bossCard = criaturasList.get(chosenIdx);

    if (!bossCard) return;

    criaturasList.delete(chosenIdx);

    storage.get('globalLog').insert({
      ...bossCard,
      uniqueId: `boss-${bossCard.id}-${Math.random().toString(36).substring(7)}`
    } as any, 0);

    storage.get('globalLog').insert({
      type: 'Sistema',
      name: `⚠️ ALERTA: AMEAÇA MÁXIMA DETECTADA!`,
      uniqueId: `alert-${Date.now()}`
    }, 0);
  }, []);

  const triggerEspionageLog = useMutation(({ storage }) => {
    storage.get('globalLog').insert({
      type: 'Sistema',
      name: `👁️ [AÇÃO]: ${playerName} usou ROUBO DE ARQUIVOS. O Oponente deve revelar sua mão e descartar 1 carta!`,
      uniqueId: `espionage-${Date.now()}-${Math.random()}`
    }, 0);
  }, [playerName]);

  const removeSharedLog = useMutation(({ storage }, uniqueId: string) => {
    const logList = storage.get('globalLog');
    const index = logList.findIndex((c: any) => c.uniqueId === uniqueId);
    if (index !== -1) logList.delete(index);
  }, []);

  const clearSharedLog = useMutation(({ storage }) => {
    storage.get('globalLog').clear();
  }, []);

  const passTurn = useMutation(({ storage }) => {
    storage.get('globalLog').insert({
      type: 'Sistema',
      name: `⏩ ${playerName} passou a vez.`,
      uniqueId: `turn-${Date.now()}-${Math.random()}`
    }, 0);
    
    const otherPlayers = others.map(o => o.presence.playerName);
    if (otherPlayers.length > 0) {
      storage.set('currentTurn', otherPlayers[0] as string);
    }

    const newTurnCount = storage.get('turnCount') + 1;
    storage.set('turnCount', newTurnCount);

    if (newTurnCount % 2 === 0) {
      const newRound = storage.get('currentRound') + 1;
      storage.set('currentRound', newRound);
      storage.get('globalLog').insert({
        type: 'Sistema',
        name: `🔄 Rodada ${newRound} iniciada.`,
        uniqueId: `round-${Date.now()}-${Math.random()}`
      }, 0);
    }
  }, [others, playerName]);

  const handleTreasureMap = () => {
    setActiveModal('NONE');
    drawSharedCard('ferramentas');
    setTimeout(() => drawSharedCard('ferramentas'), 300);
    setTimeout(() => drawSharedCard('ferramentas'), 600);
  };

  const handleEspionage = () => {
    setActiveModal('NONE');
    triggerEspionageLog();
  };

  const championCard = ALL_CARDS.find(c => c.id === initialChampion);
  
  const locaisCards = selectedLocais.map(id => {
    const local = ALL_CARDS.find(c => c.id === id);
    if (local) return { ...local, type: 'Local Oculto' } as CardData;
    return null;
  }).filter(Boolean) as CardData[];
  
  const factionBase = ALL_CARDS.find(c => 
    c.type === 'Construção' && 
    c.clan === selectedFaction?.faction && 
    (c.name.includes('Base') || c.name.includes('Quartel'))
  );

  const handleCopy = (card: CardData) => {
    const markdown = formatCardToMarkdown(card);
    navigator.clipboard.writeText(markdown).then(() => {
      setCopyFeedback(`Copiado: ${card.name}`);
      setTimeout(() => setCopyFeedback(null), 2000);
    });
  };

  if (!globalDecks || !globalLog) return null;

  return (
    <div className="h-screen bg-[#050505] text-neutral-200 font-serif flex flex-col relative">
      
      {activeModal !== 'NONE' && (
        <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/90 backdrop-blur-sm p-4" onClick={() => setActiveModal('NONE')}>
          <div className="bg-neutral-900 border border-yellow-600/50 w-full max-w-2xl rounded-lg overflow-hidden shadow-[0_0_50px_rgba(202,138,4,0.15)] flex flex-col max-h-[80vh]" onClick={e => e.stopPropagation()}>
            
            <div className="p-4 bg-black border-b border-yellow-900/50 flex justify-between items-center shrink-0">
              <h2 className="text-xl font-black uppercase tracking-widest text-yellow-500">
                {activeModal === 'MENU' && 'Ações Especiais'}
                {activeModal === 'SEARCH_DECK' && 'Procurar no Grimório'}
                {activeModal === 'CEMETERY' && 'Cemitério (Descarte)'}
              </h2>
              <button onClick={() => setActiveModal('NONE')} className="text-neutral-500 hover:text-red-500 font-black text-xl">✕</button>
            </div>

            <div className="p-6 overflow-y-auto flex-1 no-scrollbar flex flex-col gap-4">
              {activeModal === 'MENU' && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <ActionButton 
                    icon="🔍" title="Procurar Carta" desc="Abre o grimório. Você escolhe uma carta e embaralha o resto. (Ex: Saber Arcano)"
                    onClick={() => setActiveModal('SEARCH_DECK')} 
                  />
                  <ActionButton 
                    icon="🪦" title="Acessar Cemitério" desc="Visualiza cartas descartadas para trazê-las de volta. (Ex: Livro da Vida)"
                    onClick={() => setActiveModal('CEMETERY')} 
                  />
                  <ActionButton 
                    icon="👁️" title="Roubo de Arquivos" desc="Alerta o sistema. O oponente deve revelar a mão e descartar 1 carta."
                    onClick={handleEspionage} 
                  />
                  <ActionButton 
                    icon="🏴‍☠️" title="Mapa do Tesouro" desc="Saca 3 Ferramentas do deck global instantaneamente."
                    onClick={handleTreasureMap} 
                  />
                </div>
              )}

              {activeModal === 'SEARCH_DECK' && (
                <div className="flex flex-col gap-2">
                  <p className="text-xs text-neutral-400 italic mb-2">Selecione uma carta para adicioná-la à sua mão. O grimório será embaralhado automaticamente em seguida.</p>
                  {playerDrawPile.map(card => (
                    <button key={card.uniqueId} onClick={() => { drawSpecificCard(card.uniqueId!); setActiveModal('NONE'); }} className="p-3 bg-black border border-neutral-800 hover:border-blue-500 hover:bg-blue-950/30 rounded flex justify-between items-center text-left transition-colors">
                      <div>
                        <span className="text-[10px] font-bold text-blue-500 uppercase block">{card.type}</span>
                        <span className="text-sm font-bold text-neutral-200">{card.name}</span>
                      </div>
                      <span className="text-xs font-bold uppercase text-neutral-500">Puxar</span>
                    </button>
                  ))}
                  {playerDrawPile.length === 0 && <p className="text-center text-neutral-500 py-10">O grimório está vazio.</p>}
                </div>
              )}

              {activeModal === 'CEMETERY' && (
                <div className="flex flex-col gap-2">
                  <p className="text-xs text-neutral-400 italic mb-2">Selecione uma carta descartada para trazê-la de volta à sua mão.</p>
                  {playerDiscardPile.map(card => (
                    <button key={card.uniqueId} onClick={() => { retrieveFromDiscard(card.uniqueId!); setActiveModal('NONE'); }} className="p-3 bg-black border border-neutral-800 hover:border-green-500 hover:bg-green-950/30 rounded flex justify-between items-center text-left transition-colors">
                      <div>
                        <span className="text-[10px] font-bold text-green-500 uppercase block">{card.type}</span>
                        <span className="text-sm font-bold text-neutral-200">{card.name}</span>
                      </div>
                      <span className="text-xs font-bold uppercase text-neutral-500">Ressuscitar</span>
                    </button>
                  ))}
                  {playerDiscardPile.length === 0 && <p className="text-center text-neutral-500 py-10">O cemitério está vazio.</p>}
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      <header className="h-16 border-b border-yellow-900/50 bg-black/80 flex items-center justify-between px-6 shrink-0 relative z-10">
        <div className="flex items-center gap-4">
          <h1 className="text-xl font-black uppercase tracking-widest text-yellow-600 truncate">
            {gameMode === 'SOBREVIVENCIA' ? 'Campo de Sobrevivência' : 'Mesa de Operações'}
          </h1>
          <span className="text-xs font-bold text-neutral-400 bg-neutral-900 px-3 py-1 rounded border border-neutral-800">
            {playerName}
          </span>
        </div>
        <div className="flex gap-4 shrink-0 items-center">
          <button onClick={() => setActiveModal('MENU')} className="px-4 py-2 bg-purple-950/50 border border-purple-800 text-purple-400 hover:bg-purple-900 hover:text-white text-xs font-bold uppercase rounded transition-colors shadow-[0_0_10px_rgba(168,85,247,0.2)] mr-2">
            🌟 Ações Especiais
          </button>
          <div className="flex bg-neutral-900 border border-neutral-700 rounded overflow-hidden">
            <div className="px-4 py-2 bg-neutral-800 text-yellow-500 text-xs font-bold uppercase border-r border-neutral-700 flex items-center">
              Rodada {currentRound}
            </div>
            <button onClick={passTurn} className="px-4 py-2 bg-neutral-800 hover:bg-neutral-700 text-blue-400 text-xs font-bold uppercase transition-colors">
              Passar Vez
            </button>
          </div>
          <button onClick={() => setScreen('DECKBUILDING')} className="text-xs font-bold uppercase tracking-widest text-neutral-500 hover:text-white transition-colors ml-4">
            Sair
          </button>
        </div>
      </header>

      {copyFeedback && (
        <div className="fixed top-20 left-1/2 -translate-x-1/2 bg-green-900 border border-green-500 text-green-100 px-6 py-2 rounded-md font-bold uppercase tracking-widest text-xs z-50 shadow-2xl">
          ✓ {copyFeedback}
        </div>
      )}

      <main className="flex-1 flex overflow-hidden">
        <section className="w-1/2 flex flex-col border-r border-yellow-900/30 bg-neutral-900/10">
          <div className="p-4 border-b border-yellow-900/30 bg-black/40 flex flex-col lg:flex-row justify-between items-start lg:items-center gap-3 shrink-0">
            <div className="shrink-0">
              <h2 className="text-sm font-black uppercase tracking-widest text-yellow-500">Seu Grimório (Privado)</h2>
              <p className="text-xs font-bold text-neutral-400 mt-1">
                <span className="text-yellow-600">{playerDrawPile.length}</span> restantes | <span className="text-red-500">{playerDiscardPile.length}</span> no cemitério
              </p>
            </div>
            <div className="flex flex-wrap gap-2">
              {!hasDrawnInitialHand ? (
                <button onClick={drawInitialHand} className="px-4 py-2 bg-yellow-900/30 border border-yellow-700 text-yellow-500 hover:bg-yellow-700 hover:text-white text-xs font-bold uppercase rounded transition-colors shrink-0">
                  Mão Inicial (6)
                </button>
              ) : !hasUsedMulligan ? (
                <button onClick={mulligan} className="px-4 py-2 bg-neutral-800 border border-neutral-600 text-neutral-400 hover:border-yellow-600 hover:text-yellow-500 text-xs font-bold uppercase rounded transition-colors shrink-0">
                  Mulligan (1)
                </button>
              ) : null}
              <button onClick={() => drawPlayerCard(1)} className="px-4 py-2 border border-neutral-700 hover:border-yellow-600 hover:text-yellow-500 text-xs font-bold uppercase rounded transition-colors shrink-0 disabled:opacity-30 disabled:hover:border-neutral-700" disabled={playerDrawPile.length === 0}>
                Sacar (1)
              </button>
            </div>
          </div>
          
          <div className="flex-1 overflow-y-auto p-4 flex flex-col gap-6 no-scrollbar">
            <div className="flex flex-col gap-2">
              <h3 className="text-[10px] uppercase tracking-widest text-yellow-600 mb-1 border-b border-yellow-900/30 pb-1">Em Campo (Setup)</h3>
              {championCard && <CardRow card={championCard} onCopy={() => handleCopy(championCard as CardData)} isSetup />}
              {factionBase && <CardRow card={factionBase} onCopy={() => handleCopy(factionBase as CardData)} isSetup />}
              {locaisCards.map((l, i) => <CardRow key={l.id + i} card={l} onCopy={() => handleCopy(l)} isSetup />)}
            </div>

            <div className="flex flex-col gap-2 pb-10">
              <h3 className="text-[10px] uppercase tracking-widest text-blue-500 mb-1 border-b border-blue-900/30 pb-1">Sua Mão</h3>
              {playerHand.length === 0 ? (
                <p className="text-center text-neutral-600 text-xs italic mt-4">Sua mão está vazia. Saque cartas do Grimório.</p>
              ) : (
                playerHand.map((card: CardData) => (
                  <CardRow 
                    key={card.uniqueId} 
                    card={card} 
                    onCopy={() => handleCopy(card)} 
                    onDelete={() => discardFromHand(card.uniqueId!)}
                  />
                ))
              )}
            </div>
          </div>
        </section>

        <section className="w-1/2 flex flex-col bg-neutral-900/20">
          <div className="p-4 border-b border-yellow-900/30 bg-black/40 flex flex-col lg:flex-row justify-between items-start lg:items-center gap-3 shrink-0">
            <h2 className={`text-sm font-black uppercase tracking-widest shrink-0 ${gameMode === 'SOBREVIVENCIA' ? 'text-orange-500' : 'text-red-500'}`}>
              {gameMode === 'SOBREVIVENCIA' ? 'Zona de Ameaça' : `Mesa Global ${currentTurn ? `- Turno: ${currentTurn}` : ''}`}
            </h2>
            <div className="flex flex-wrap gap-2">
              <GlobalBtn label="Ferramenta" count={globalDecks.ferramentas.length} color="border-blue-700 text-blue-500" onClick={() => drawSharedCard('ferramentas')} />
              <GlobalBtn label="Artefato" count={globalDecks.artefatos.length} color="border-purple-700 text-purple-500" onClick={() => drawSharedCard('artefatos')} />
              
              {gameMode === 'SOBREVIVENCIA' ? (
                <button onClick={drawBoss} className="px-3 py-1.5 border border-orange-700 bg-orange-950/50 text-orange-400 hover:bg-orange-900 hover:text-white text-xs font-bold uppercase rounded transition-colors flex items-center gap-1.5 shrink-0 shadow-[0_0_10px_rgba(234,88,12,0.3)]">
                  <span>💀 Invocar Chefe</span>
                </button>
              ) : (
                <GlobalBtn label="Besta" count={globalDecks.criaturas.length} color="border-red-700 text-red-500" onClick={() => drawSharedCard('criaturas')} />
              )}
              
              <GlobalBtn label="Local" count={globalDecks.locais.length} color="border-emerald-700 text-emerald-500" onClick={() => drawSharedCard('locais')} />
              <button onClick={clearSharedLog} className="px-3 py-1.5 border border-neutral-800 bg-black/50 text-xs uppercase font-bold text-neutral-600 hover:text-red-500 hover:border-red-900/50 rounded transition-colors shrink-0">
                Limpar
              </button>
            </div>
          </div>
          
          <div className="flex-1 overflow-y-auto p-4 flex flex-col gap-2 no-scrollbar pb-10">
            {globalLog.length === 0 ? (
              <p className="text-center text-neutral-600 text-xs italic mt-4">Nenhum evento global gerado ainda.</p>
            ) : (
              globalLog.map((rawItem) => {
                const card = rawItem as unknown as CardData;
                if (card.type === 'Sistema') {
                  return (
                    <div key={card.uniqueId} className={`p-3 rounded border flex items-center justify-center ${card.name.includes('ALERTA') || card.name.includes('AÇÃO') ? 'bg-red-950/50 border-red-900 text-red-500 animate-pulse shadow-[0_0_15px_rgba(220,38,38,0.2)]' : 'border-neutral-800 bg-neutral-900/50'}`}>
                      <p className="text-xs font-bold uppercase tracking-widest text-neutral-400 text-center">{card.name}</p>
                    </div>
                  );
                }
                return (
                  <CardRow 
                    key={card.uniqueId} 
                    card={card} 
                    onCopy={() => handleCopy(card)} 
                    onDelete={() => removeSharedLog(card.uniqueId!)}
                    isGlobal 
                  />
                );
              })
            )}
          </div>
        </section>
      </main>
    </div>
  );
}

function ActionButton({ icon, title, desc, onClick }: any) {
  return (
    <button onClick={onClick} className="flex flex-col items-start p-4 bg-black border border-neutral-800 hover:border-yellow-600 hover:bg-yellow-900/20 rounded-lg transition-all text-left group">
      <div className="flex items-center gap-3 mb-2">
        <span className="text-2xl">{icon}</span>
        <h3 className="text-sm font-black uppercase text-neutral-200 group-hover:text-yellow-500 transition-colors">{title}</h3>
      </div>
      <p className="text-xs text-neutral-500 leading-relaxed group-hover:text-neutral-300">{desc}</p>
    </button>
  );
}

function GlobalBtn({ label, count, onClick, color }: any) {
  const isEmpty = count === 0;
  return (
    <button 
      onClick={onClick} 
      disabled={isEmpty}
      className={`px-3 py-1.5 border text-xs font-bold uppercase rounded transition-colors flex items-center gap-1.5 shrink-0
        ${isEmpty ? 'bg-neutral-900/50 border-neutral-800 text-neutral-600 cursor-not-allowed opacity-60' : `bg-black/50 hover:bg-neutral-800 ${color}`}
      `}
    >
      <span>+ {label}</span>
      <span className={`text-[10px] px-1 rounded ${isEmpty ? 'bg-neutral-800' : 'bg-neutral-900/80 border border-neutral-700'}`}>
        {count}
      </span>
    </button>
  );
}

function CardRow({ card, onCopy, onDelete, isGlobal = false, isSetup = false }: any) {
  return (
    <div className={`p-3 rounded border flex justify-between items-center group transition-colors ${
      isSetup ? 'bg-yellow-950/20 border-yellow-900/30' : 
      isGlobal ? 'bg-black/40 border-neutral-800 hover:border-neutral-600' : 
      'bg-neutral-900 border-neutral-800 hover:border-yellow-700/50'
    }`}>
      <div className="flex-1 min-w-0 pr-4">
        <div className="flex gap-2 items-center mb-1">
          <span className={`text-[10px] font-bold uppercase tracking-widest ${isSetup ? 'text-yellow-700' : 'text-neutral-500'}`}>
            {card.type}
          </span>
          {card.tier && <span className={`text-[9px] bg-neutral-900 px-1.5 py-0.5 rounded border ${card.tier >= 3 ? 'text-orange-500 border-orange-900/50' : 'text-yellow-600 border-yellow-900/50'}`}>T{card.tier}</span>}
        </div>
        <h3 className={`text-sm font-bold truncate ${isSetup ? 'text-yellow-500' : isGlobal && card.tier && card.tier >= 3 ? 'text-orange-500 group-hover:text-orange-400' : 'text-neutral-300 group-hover:text-white'}`}>
          {card.name}
        </h3>
      </div>
      
      <div className="flex items-center gap-2 shrink-0">
        <button 
          onClick={onCopy}
          className={`px-3 py-2 bg-neutral-800 border hover:bg-neutral-700 rounded text-xs font-black uppercase tracking-widest transition-all active:scale-95 flex items-center gap-2 ${
            isSetup ? 'border-yellow-900/50 text-yellow-600 hover:text-yellow-400' : 'border-neutral-700 text-neutral-400 hover:text-white hover:border-yellow-600'
          }`}
        >
          <span>Copiar</span> 📋
        </button>
        
        {!isSetup && onDelete && (
          <button 
            onClick={onDelete}
            title={isGlobal ? "Excluir Evento" : "Descartar Carta (Enviar ao Cemitério)"}
            className="p-2 border border-transparent hover:border-red-900/50 hover:bg-red-950/30 text-neutral-600 hover:text-red-500 rounded transition-colors"
          >
            🗑️
          </button>
        )}
      </div>
    </div>
  );
}