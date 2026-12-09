import { ComponentFixture, TestBed } from '@angular/core/testing';
import { BureauVoteListe } from './bureau-vote-liste';

describe('BureauVoteListe', () => {
  let component: BureauVoteListe;
  let fixture: ComponentFixture<BureauVoteListe>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [BureauVoteListe],
    }).compileComponents();

    fixture = TestBed.createComponent(BureauVoteListe);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
