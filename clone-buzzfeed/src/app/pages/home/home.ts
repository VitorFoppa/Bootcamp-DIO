import { Component, OnInit } from '@angular/core';
import { QuizzComponent } from '../../components/quizz/quizz'; // Ajustado sem o .component
import { QuizzCardComponent } from '../../components/quizz-card/quizz-card'; // Ajustado sem o .component
import { QuizzData } from '../../models/quizz.model';

// Importa o JSON da sua pasta public
import quizzQuestions from '../../../../public/assets/data/quizz_questions.json';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [QuizzComponent, QuizzCardComponent],
  templateUrl: './home.html', // Apontando para o seu arquivo real
  styleUrl: './home.css'       // Apontando para o seu arquivo real
})
export class HomeComponent implements OnInit {
  quizData!: QuizzData;
  isQuizActive: boolean = false;

  ngOnInit(): void {
    if (quizzQuestions) {
      this.quizData = quizzQuestions as QuizzData;
    }
  }

  startQuiz(): void {
    this.isQuizActive = true;
  }
}