import { fallbackPortrait } from './portraits';

/* El profe (se busca romero.png en src/assets/fotos) */
export const TEACHER = {
  photos: ['Profe Romero', 'Profe', 'Romero', 'Cristian Romero', 'CristianRomero', 'Maestro'],
  svg: fallbackPortrait('#d8a47f', '#222222', '#3b82f6', true, false, true),
};

/* Personaje que corre en el nivel bonus */
export const BONUS_RUNNER = {
  name: 'Joseph García Leyva',
  photos: ['josephquieto.jpg', 'Joseph.jpg', 'Joseph'],
  spritePalette: { skin: '#d6a17c', hair: '#181818', shirt: '#ea580c', pants: '#1e293b' },
  svg: fallbackPortrait('#d6a17c', '#181818', '#ffffff'),
};
