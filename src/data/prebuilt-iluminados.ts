export const PREBUILT_ILUMINADOS = {
  // ─── DECK 1: CONTROLE ARCANO (Magia em Área / Básico) ───
  controleArcano: {
    name: "Controle Arcano",
    leader: 'ILUM-C-01', // Herbert, O Rei Sábio (Focado em magias baratas)
    locais: ['LOC-35', 'LOC-32', 'LOC-24'], // Centro do Mundo, Ninfas e Fadas
    cards: {
      // Unidades (26 cartas)
      'ILUM-U-05': 8, // Mago Aprendiz (Reduz custo de magia)
      'ILUM-U-03': 6, // Elemental (Dano em aura)
      'ILUM-U-01': 6, // Servos Invisíveis (Geração de esforço)
      'ILUM-U-02': 6, // Lobo Familiar (Mobilidade)
      
      // Construções (3 cartas)
      'ILUM-B-02': 1, // Obelisco Azul
      'ILUM-B-05': 1, // Torre do Mago
      'ILUM-B-04': 1, // Biblioteca Ancestral
      
      // Campeão Reserva (1 carta)
      'ILUM-C-04': 1, // Harold, O Dobrador
      
      // Magias Arcanas e Elementais (16 cartas)
      'M-ARC-01': 3,  // Raio Arcano
      'M-ARC-02': 3,  // Laser Prismático
      'M-ARC-03': 3,  // Escudo de Mana
      'M-FOG-02': 3,  // Bola de Fogo
      'M-GEL-01': 2,  // Lança de Gelo
      'M-RAI-03': 2   // Raios Saltitantes
    }
  },

  // ─── DECK 2: VANGUARDA ARCANA (Frontline Magos de Batalha) ───
  vanguardaArcana: {
    name: "Vanguarda Arcana",
    leader: 'ILUM-C-03', // Kainel, 1ª Maga de Batalha (Bônus por alvos na região)
    locais: ['LOC-19', 'LOC-20', 'LOC-25'], // Goblins, Orcs, Elfos (Foco militar)
    cards: {
      // Unidades (30 cartas - Foco em durabilidade)
      'ILUM-U-04': 8, // Constructor (Tank)
      'ILUM-U-06': 8, // Fantasma Assassino
      'ILUM-U-03': 8, // Elemental
      'ILUM-U-08': 6, // Mago de Batalha
      
      // Construções (2 cartas)
      'ILUM-B-06': 1, // Base Iluminada (QG)
      'ILUM-B-07': 1, // Salão de Teletransporte
      
      // Campeão Reserva (1 carta)
      'ILUM-C-02': 1, // Kaelil
      
      // Magias Arcanas e Elementais focadas em controle e sobrevivência (13 cartas)
      'M-ARC-03': 3,  // Escudo de Mana
      'M-ARC-35': 3,  // Transfusão (Repassa debuffs)
      'M-FOG-02': 3,  // Bola de Fogo (Limpeza de área)
      'M-GEL-01': 2,  // Lança de Gelo (Controle de mobilidade)
      'M-RAI-03': 2   // Raios Saltitantes
    }
  },

  // ─── DECK 3: MESTRES DA ILUSÃO (Controle Mental e Dano Indireto) ───
  mestresDaIlusao: {
    name: "Mestres da Ilusão",
    leader: 'ILUM-C-02', // Kaelil, O Maestro (Focado em fusão de feitiços complexos)
    locais: ['LOC-31', 'LOC-32', 'LOC-35'], // Locais mágicos e de utilidade
    cards: {
      // Unidades (24 cartas - Dano Indireto)
      'ILUM-U-06': 8, // Fantasma Assassino (Furtividade)
      'ILUM-U-01': 6, // Servos Invisíveis
      'ILUM-U-07': 4, // Mind Flayer (Controle Mental)
      'ILUM-U-09': 6, // Artífices (Sacrifício para itens mágicos)
      
      // Construções (3 cartas)
      'ILUM-B-01': 1, // Estátua de Luna (Imunidade)
      'ILUM-B-03': 1, // Central Ritualística
      'ILUM-B-05': 1, // Torre do Mago
      
      // Campeão Reserva (1 carta)
      'ILUM-C-05': 1, // Aeron, O Mestre Alquimista
      
      // Magias Arcanas de manipulação e alto impacto (18 cartas)
      'M-ARC-36': 3,  // Telecinese
      'M-ARC-35': 3,  // Transfusão
      'M-ARC-37': 3,  // Sobrecarregar Magia
      'M-ARC-02': 3,  // Laser Prismático
      'M-RAI-03': 3,  // Raios Saltitantes
      'M-ARC-01': 3   // Raio Arcano
    }
  }
};