import { Component } from '@angular/core';

import { GameCard } from '../../components/game-card/game-card';

import { gamesData } from '../../data/gamesData';

@Component({
  selector: 'app-home',
  standalone: true,

  imports: [GameCard],

  templateUrl: './home.html',
  styleUrl: './home.css'
})
export class Home {

  games = gamesData;

}