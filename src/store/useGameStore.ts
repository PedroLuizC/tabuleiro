import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export type CardData = {
  id: string;
  name: string;
  type: string;
  clan?: string;
  tier?: number;
  stats?: Record<string, any>;
  abilities?: Record<string, any>[];
  description?: string;
  toolType?: string;
  uses?: string | number;
  attackType?: string;
  uniqueId?: string;
  lore?: string;
  isUnion?: boolean;
  unionReq?: number;
  [key: string]: any; 
};

interface GameState {
  screen: 'MENU' | 'FACTION_SELECT' | 'DECKBUILDING' | 'GAMEPLAY';
  gameMode: 'SOBREVIVENCIA' | 'CONQUISTA' | 'TESTE' | null;
  selectedFaction: { faction: string; branch: string } | null;
  roomId: string;
  playerName: string;
  playerDeckConfig: Record<string, number>;
  initialChampion: string | null;
  selectedLocais: string[];
  playerDrawPile: CardData[];
  playerHand: CardData[];
  playerDiscardPile: CardData[];
  hasDrawnInitialHand: boolean;
  hasUsedMulligan: boolean;
  setScreen: (screen: GameState['screen']) => void;
  setGameMode: (mode: GameState['gameMode']) => void;
  setFaction: (faction: string, branch: string) => void;
  setRoomId: (id: string) => void;
  setPlayerName: (name: string) => void;
  saveSetup: (deck: Record<string, number>, championId: string, locaisIds: string[]) => void;
  setDrawPile: (cards: CardData[]) => void;
  drawInitialHand: () => void;
  mulligan: () => void;
  drawPlayerCard: (amount: number) => void;
  discardFromHand: (uniqueId: string) => void;
  drawSpecificCard: (uniqueId: string) => void;
  retrieveFromDiscard: (uniqueId: string) => void;
}

export const useGameStore = create<GameState>()(
  persist(
    (set, get) => ({
      screen: 'MENU',
      gameMode: null,
      selectedFaction: null,
      roomId: 'taverna-padrao',
      playerName: '',
      playerDeckConfig: {},
      initialChampion: null,
      selectedLocais: [],
      playerDrawPile: [],
      playerHand: [],
      playerDiscardPile: [],
      hasDrawnInitialHand: false,
      hasUsedMulligan: false,
      
      setScreen: (screen) => set({ screen }),
      setGameMode: (gameMode) => set({ gameMode }),
      setFaction: (faction, branch) => set({ selectedFaction: { faction, branch } }),
      setRoomId: (roomId) => set({ roomId }),
      setPlayerName: (playerName) => set({ playerName }),
      
      saveSetup: (playerDeckConfig, initialChampion, selectedLocais) => set({ 
        playerDeckConfig, 
        initialChampion, 
        selectedLocais, 
        screen: 'GAMEPLAY',
        hasDrawnInitialHand: false,
        hasUsedMulligan: false,
        playerHand: [],
        playerDrawPile: [],
        playerDiscardPile: []
      }),

      setDrawPile: (cards) => set({ playerDrawPile: cards }),
      
      drawInitialHand: () => {
        const { playerDrawPile, playerHand, hasDrawnInitialHand } = get();
        if (hasDrawnInitialHand || playerDrawPile.length < 6) return;
        
        const drawn = playerDrawPile.slice(0, 6);
        const remaining = playerDrawPile.slice(6);
        
        set({ 
          playerHand: [...playerHand, ...drawn], 
          playerDrawPile: remaining,
          hasDrawnInitialHand: true
        });
      },

      mulligan: () => {
        const { playerDrawPile, playerHand, hasUsedMulligan } = get();
        if (hasUsedMulligan) return; 
        
        let newDeck = [...playerDrawPile, ...playerHand];
        for (let i = newDeck.length - 1; i > 0; i--) {
          const j = Math.floor(Math.random() * (i + 1));
          [newDeck[i], newDeck[j]] = [newDeck[j], newDeck[i]];
        }
        
        const drawn = newDeck.slice(0, 6);
        const remaining = newDeck.slice(6);
        
        set({ 
          playerHand: drawn, 
          playerDrawPile: remaining, 
          hasUsedMulligan: true 
        });
      },

      drawPlayerCard: (amount) => {
        const { playerDrawPile, playerHand } = get();
        if (playerDrawPile.length === 0) return;
        const drawn = playerDrawPile.slice(0, amount);
        const remaining = playerDrawPile.slice(amount);
        set({ playerHand: [...playerHand, ...drawn], playerDrawPile: remaining });
      },

      discardFromHand: (uniqueId) => {
        const { playerHand, playerDiscardPile } = get();
        const cardToDiscard = playerHand.find(c => c.uniqueId === uniqueId);
        if (!cardToDiscard) return;

        set({ 
          playerHand: playerHand.filter(c => c.uniqueId !== uniqueId),
          playerDiscardPile: [...playerDiscardPile, cardToDiscard]
        });
      },

      drawSpecificCard: (uniqueId) => {
        const { playerDrawPile, playerHand } = get();
        const cardIndex = playerDrawPile.findIndex(c => c.uniqueId === uniqueId);
        if (cardIndex === -1) return;

        const card = playerDrawPile[cardIndex];
        let newDeck = [...playerDrawPile];
        newDeck.splice(cardIndex, 1);

        for (let i = newDeck.length - 1; i > 0; i--) {
          const j = Math.floor(Math.random() * (i + 1));
          [newDeck[i], newDeck[j]] = [newDeck[j], newDeck[i]];
        }

        set({
          playerHand: [...playerHand, card],
          playerDrawPile: newDeck
        });
      },

      retrieveFromDiscard: (uniqueId) => {
        const { playerDiscardPile, playerHand } = get();
        const cardIndex = playerDiscardPile.findIndex(c => c.uniqueId === uniqueId);
        if (cardIndex === -1) return;

        const card = playerDiscardPile[cardIndex];
        const newDiscard = [...playerDiscardPile];
        newDiscard.splice(cardIndex, 1);

        set({
          playerHand: [...playerHand, card],
          playerDiscardPile: newDiscard
        });
      }
    }),
    {
      name: 'tabuleiro-game-storage',
    }
  )
);