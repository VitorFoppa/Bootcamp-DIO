import { ComponentFixture, TestBed } from '@angular/core/testing';

import { QuizzCard } from './quizz-card';

describe('QuizzCard', () => {
  let component: QuizzCard;
  let fixture: ComponentFixture<QuizzCard>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [QuizzCard],
    }).compileComponents();

    fixture = TestBed.createComponent(QuizzCard);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
