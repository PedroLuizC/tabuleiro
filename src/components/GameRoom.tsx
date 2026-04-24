'use client';

import React from 'react';
import { RoomProvider } from '../../liveblocks.config';
import { ClientSideSuspense } from '@liveblocks/react';
import { LiveList, LiveObject } from '@liveblocks/client';
import MesaDeSaque from './MesaDeSaque';
import { useGameStore, CardData } from '../store/useGameStore';
import { DECK_ARTEFATOS, DECK_FERRAMENTAS, DECK_CRIATURAS, DECK_LOCAIS } from '../data';

export default function GameRoom() {
  const { roomId, playerName } = useGameStore();

  return (
    <RoomProvider 
      id={roomId || 'taverna-padrao'} 
      initialPresence={{ playerName: playerName || 'Jogador Desconhecido' }}
      initialStorage={{
        globalDecks: new LiveObject({
          ferramentas: new LiveList<CardData>(DECK_FERRAMENTAS as CardData[]),
          artefatos: new LiveList<CardData>(DECK_ARTEFATOS as CardData[]),
          criaturas: new LiveList<CardData>(DECK_CRIATURAS as CardData[]),
          locais: new LiveList<CardData>(DECK_LOCAIS.map((l: any) => ({ ...l, type: 'Local Oculto' })) as CardData[])
        }),
        globalLog: new LiveList<any>([]),
        currentRound: 1,
        currentTurn: playerName || 'Jogador Desconhecido',
        turnCount: 0
      }}
    >
      <ClientSideSuspense fallback={
        <div className="h-screen bg-[#050505] flex items-center justify-center">
          <div className="text-center">
            <span className="text-4xl block mb-4 animate-bounce">⏳</span>
            <h1 className="text-xl font-black uppercase tracking-widest text-yellow-600 animate-pulse">
              Conectando à Sala: {roomId}
            </h1>
          </div>
        </div>
      }>
        {() => <MesaDeSaque />}
      </ClientSideSuspense>
    </RoomProvider>
  );
}