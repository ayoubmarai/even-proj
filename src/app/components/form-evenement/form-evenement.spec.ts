import { ComponentFixture, TestBed } from '@angular/core/testing';
import { FormEvenement } from './form-evenement';

describe('FormEvenement', () => {
  let component: FormEvenement;
  let fixture: ComponentFixture<FormEvenement>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FormEvenement],
    }).compileComponents();

    fixture = TestBed.createComponent(FormEvenement);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
