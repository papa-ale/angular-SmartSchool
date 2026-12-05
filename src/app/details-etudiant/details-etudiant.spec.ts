import { ComponentFixture, TestBed } from '@angular/core/testing';
import { DetailsEtudiant } from './details-etudiant';

describe('DetailsEtudiant', () => {
  let component: DetailsEtudiant;
  let fixture: ComponentFixture<DetailsEtudiant>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DetailsEtudiant],
    }).compileComponents();

    fixture = TestBed.createComponent(DetailsEtudiant);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
