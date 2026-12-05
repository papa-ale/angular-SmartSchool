import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ListePlats } from './liste-plats';

describe('ListePlats', () => {
  let component: ListePlats;
  let fixture: ComponentFixture<ListePlats>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ListePlats],
    }).compileComponents();

    fixture = TestBed.createComponent(ListePlats);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
