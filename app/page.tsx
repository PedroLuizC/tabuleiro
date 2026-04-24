'use client';

import React from 'react';
import { useGameStore } from '../src/store/useGameStore';
import MainMenu from '../src/components/MainMenu';
import FactionSelect from '../src/components/FactionSelect';
import Deckbuilder from '../src/components/Deckbuilder';
import GameRoom from '../src/components/GameRoom'; // <-- Importação alterada!

export default function AppRouter() {
  const { screen } = useGameStore();

  return (
    <main className="w-screen h-screen bg-[#050505] overflow-hidden text-white font-sans select-none">
      {screen === 'MENU' && <MainMenu />}
      {screen === 'FACTION_SELECT' && <FactionSelect />}
      {screen === 'DECKBUILDING' && <Deckbuilder />}
      
      {/* GAMEPLAY agora aponta para GameRoom, que envelopa a MesaDeSaque com o RoomProvider do Liveblocks */}
      {screen === 'GAMEPLAY' && <GameRoom />}
    </main>
  );
}