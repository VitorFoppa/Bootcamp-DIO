import { Component, input } from '@angular/core';

@Component({
  selector: 'app-game-card',
  standalone: true,

  imports: [],

  templateUrl: './game-card.html',

  styleUrl: './game-card.css'
})
export class GameCard {

  gameCover = input<string>('');

  gameLabel = input<string>('');

  gameType = input<string>('');

  gamePrice = input<string>('');

}