import { createClient, LiveList, LiveObject } from "@liveblocks/client";
import { createRoomContext } from "@liveblocks/react";
import { CardData } from "./src/store/useGameStore";

const client = createClient({
  publicApiKey: process.env.NEXT_PUBLIC_LIVEBLOCKS_PUBLIC_KEY as string, 
});

type Presence = {
  playerName: string;
}; 

export type Storage = {
  globalDecks: LiveObject<{
    ferramentas: LiveList<CardData>;
    artefatos: LiveList<CardData>;
    criaturas: LiveList<CardData>;
    locais: LiveList<CardData>;
  }>;
  globalLog: LiveList<any>;
  currentRound: number;
  currentTurn: string;
  turnCount: number;
};

export const {
  RoomProvider,
  useStorage,
  useMutation,
  useSelf,
  useOthers,
  useUpdateMyPresence
} = createRoomContext<Presence, Storage>(client);