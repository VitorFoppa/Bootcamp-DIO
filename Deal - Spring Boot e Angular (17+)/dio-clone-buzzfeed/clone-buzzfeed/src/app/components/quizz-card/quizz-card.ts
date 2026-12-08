import { Component, Input, Output, EventEmitter } from '@angular/core';

@Component({
  selector: 'app-quizz-card',
  standalone: true,
  imports: [],
  templateUrl: './quizz-card.html',
  styleUrl: './quizz-card.css'
})
export class QuizzCardComponent { // <- Verifique se o nome está exatamente assim
  @Input() title: string = '';
  @Output() quizSelected = new EventEmitter<void>();

  onSelect() {
    this.quizSelected.emit();
  }
}