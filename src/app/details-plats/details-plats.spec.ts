import { ComponentFixture, TestBed } from '@angular/core/testing';
import { DetailsPlats } from './details-plats';

describe('DetailsPlats', () => {
  let component: DetailsPlats;
  let fixture: ComponentFixture<DetailsPlats>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DetailsPlats],
    }).compileComponents();

    fixture = TestBed.createComponent(DetailsPlats);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
