import { ComponentFixture, TestBed } from '@angular/core/testing';
import { RetourEvenement } from './retour-evenement';

describe('RetourEvenement', () => {
  let component: RetourEvenement;
  let fixture: ComponentFixture<RetourEvenement>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RetourEvenement],
    }).compileComponents();

    fixture = TestBed.createComponent(RetourEvenement);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
