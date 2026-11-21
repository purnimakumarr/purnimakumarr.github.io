import type { StaticImageData } from 'next/image';
import moviesync from '@/assets/moviesync.png';
import omnifood from '@/assets/omnifood.png';
import simonGame from '@/assets/simon-game.png';
import wildOasisBookings from '@/assets/the-wild-oasis-bookings-cabins.png';
import wildOasisDashboard from '@/assets/the-wild-oasis-resort-dashboard.png';
import todayILearnt from '@/assets/today-i-learnt.png';

export const projectImages: Record<string, StaticImageData> = {
  moviesync,
  omnifood,
  'simon-game': simonGame,
  'the-wild-oasis-bookings-cabins': wildOasisBookings,
  'the-wild-oasis-resort-dashboard': wildOasisDashboard,
  'today-i-learnt': todayILearnt,
};
