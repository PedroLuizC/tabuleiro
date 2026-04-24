import sangriatus from './sangriatus.json';
import iluminados from './iluminados.json';
import artesMarciais from './artes-marciais.json';
import taticas from './taticas.json';
import locais from './locais.json';
import magiasArcanas from './magias-arcanas.json';
import magiasElementais from './magias-elementais.json';
import artefatos from './artefatos.json';
import ferramentas from './ferramentas.json';
import criaturas from './criaturas.json';

export const ALL_CARDS: any[] = [
  ...sangriatus,
  ...iluminados,
  ...artesMarciais,
  ...taticas,
  ...locais,
  ...magiasArcanas,
  ...magiasElementais,
  ...artefatos,
  ...ferramentas,
  ...criaturas
];

export const DECK_ARTEFATOS = artefatos;
export const DECK_FERRAMENTAS = ferramentas;
export const DECK_CRIATURAS = criaturas;
export const DECK_LOCAIS = locais;