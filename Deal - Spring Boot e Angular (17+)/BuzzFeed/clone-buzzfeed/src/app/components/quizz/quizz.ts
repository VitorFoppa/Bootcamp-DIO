import { Component, Input, OnInit } from '@angular/core';
import { QuizzData, QuizzQuestion } from '../../models/quizz.model';

@Component({
  selector: 'app-quizz',
  standalone: true,
  imports: [],
  templateUrl: './quizz.html',
  styleUrl: './quizz.css' 
})
export class QuizzComponent implements OnInit {
  @Input() data!: QuizzData;

  questionIndex: number = 0;
  questionSelected!: QuizzQuestion;
  answers: string[] = [];
  selectedResult: string = '';
  isFinished: boolean = false;

  ngOnInit(): void {
    if (this.data) {
      this.questionSelected = this.data.questions[this.questionIndex];
    }
  }

  playerChoose(alias: string): void {
    this.answers.push(alias);
    this.nextStep();
  }

  async nextStep() {
    this.questionIndex++;

    if (this.data.questions.length > this.questionIndex) {
      this.questionSelected = this.data.questions[this.questionIndex];
    } else {
      const finalResult = await this.checkResult(this.answers);
      this.isFinished = true;
      this.selectedResult = this.data.results[finalResult];
    }
  }

  async checkResult(answers: string[]): Promise<string> {
    const result = answers.reduce((previous, current, i, arr) => {
      if (
        arr.filter(item => item === previous).length >
        arr.filter(item => item === current).length
      ) {
        return previous;
      } else {
        return current;
      }
    });

    return result;
  }

  restartQuiz(): void {
    this.answers = [];
    this.questionIndex = 0;
    if (this.data) {
      this.questionSelected = this.data.questions[this.questionIndex];
    }
    this.isFinished = false;
    this.selectedResult = '';
  }
}