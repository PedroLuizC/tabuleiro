export const PREBUILT_SANGRIATUS = {
  // ─── DECK 1: ROLO COMPRESSOR (Agressivo / Infantaria Pesada) ───
  roloCompressor: {
    name: "Rolo Compressor",
    leader: 'SANG-C-01', // Baruf, O Conquistador (Focado em Táticas extras)
    locais: ['LOC-19', 'LOC-20', 'LOC-24'], // Locais de combate e utilidade goblin
    cards: {
      // Unidades (32 cartas)
      'SANG-U-01': 10, // Guerreiro com Escudo (T1)
      'SANG-U-02': 10, // Guerreiro de Espada Larga (T1)
      'SANG-U-03': 6,  // Arqueiro (T1)
      'SANG-U-06': 2,  // Catapulta (T2)
      'SANG-U-08': 2,  // Cavalaria Leve (T3)
      'SANG-U-09': 2,  // Cavalaria Pesada (T3)
      
      // Construções (2 cartas - Max 1 cada)
      'SANG-B-04': 1,  // Estábulo
      'SANG-B-06': 1,  // Ferreiro
      
      // Campeão Reserva (1 carta)
      'SANG-C-02': 1,  // Constantino, O Barão
      
      // Ações e Táticas (11 cartas - Max 3 cada)
      'TG-04': 3,      // Investida
      'TG-08': 3,      // Ataque Coordenado
      'AM-02': 3,      // Estocada
      'AM-06': 2       // Arrancada
    }
  },

  // ─── DECK 2: CERCO DE AÇO (Defensivo / Artilharia e Controle) ───
  cercoDeAco: {
    name: "Cerco de Aço",
    leader: 'SANG-C-02', // Constantino, O Barão (Focado em sacrifício e inspiração)
    locais: ['LOC-20', 'LOC-25', 'LOC-33'], // Reino dos Elfos para cura, Cemitério para anti-magia
    cards: {
      // Unidades (26 cartas)
      'SANG-U-01': 12, // Excesso de Escudos
      'SANG-U-03': 10, // Foco em Arqueiros
      'SANG-U-06': 4,  // Muitas Catapultas
      
      // Construções (4 cartas)
      'SANG-B-02': 1,  // Muralha de Espinhos
      'SANG-B-03': 1,  // Torre de Vigia
      'SANG-B-05': 1,  // Hall dos Heróis
      'SANG-B-06': 1,  // Ferreiro
      
      // Campeão Reserva (1 carta)
      'SANG-C-01': 1,  // Baruf
      
      // Ações e Táticas (15 cartas)
      'TG-10': 3,      // Base de Campanha (Transforma campo em base)
      'TG-03': 3,      // Sacrifício Nobre (Combina com Constantino)
      'TG-02': 3,      // Emboscada
      'AM-07': 3,      // Mente de Aço (Anular magia)
      'AM-08': 3       // Cultivo Inabalável
    }
  },

  // ─── DECK 3: BLITZKRIEG (Mobilidade Extrema / Cavalaria) ───
  blitzkrieg: {
    name: "Blitzkrieg",
    leader: 'SANG-C-01', // Baruf
    locais: ['LOC-24', 'LOC-35', 'LOC-19'], // Fadas e Centro do Mundo (Focado em Teleporte)
    cards: {
      // Unidades (24 cartas)
      'SANG-U-02': 8,  // Apenas Espadas (Sem escudos pesados)
      'SANG-U-08': 6,  // Foco massivo em Cavalaria Leve
      'SANG-U-09': 6,  // Foco massivo em Cavalaria Pesada
      'SANG-U-03': 4,  // Arqueiros montados (lore)
      
      // Construções (2 cartas)
      'SANG-B-04': 1,  // Estábulo (Essencial)
      'SANG-B-05': 1,  // Hall dos Heróis
      
      // Campeão Reserva (1 carta)
      'SANG-C-02': 1,  // Constantino
      
      // Ações e Táticas (19 cartas - Muita ação, muito movimento)
      'TG-04': 3,      // Investida
      'TG-09': 3,      // Exploração Tática (Ignorar penalidade de terreno)
      'AM-01': 3,      // Passos do Vazio (Furtividade)
      'AM-06': 3,      // Arrancada (Dobrar movimento)
      'TG-08': 3,      // Ataque Coordenado
      'AM-02': 2,      // Estocada
      'TG-01': 2       // Difamação (Atrasar o inimigo enquanto avança)
    }
  }
};