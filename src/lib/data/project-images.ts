import type { StaticImageData } from 'next/image';
import moviesync from '@/assets/moviesync.png';
import omnifood from '@/assets/omnifood.png';
import simonGame from '@/assets/simon-game.png';
import rosebudStays from '@/assets/rosebud-stays.png';
import rosebudManager from '@/assets/rosebud-manager.png';
import tidbit from '@/assets/tidbit.png';
import earthly from '@/assets/earthly.png';
import spinTheWheel from '@/assets/spin-the-wheel.jpeg';

export const projectImages: Record<string, StaticImageData> = {
  moviesync,
  omnifood,
  'simon-game': simonGame,
  'rosebud-manager': rosebudManager,
  'roasebud-stays': rosebudStays,
  tidbit: tidbit,
  earthly: earthly,
  'spin-the-wheel': spinTheWheel,
};
