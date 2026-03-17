import './style.css';
import { FortliteGame } from './game/game';

const root = document.querySelector<HTMLDivElement>('#app');

if (!root) {
  throw new Error('App root not found.');
}

const game = new FortliteGame(root);
game.start();
