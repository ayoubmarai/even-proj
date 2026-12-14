import { ComponentFixture, TestBed } from '@angular/core/testing';
import { EvenementReserver } from './evenement-reserver';

describe('EvenementReserver', () => {
  let component: EvenementReserver;
  let fixture: ComponentFixture<EvenementReserver>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [EvenementReserver],
    }).compileComponents();

    fixture = TestBed.createComponent(EvenementReserver);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
