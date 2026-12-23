import { ComponentFixture, TestBed } from '@angular/core/testing';
import { OrganisateurModifier } from './organisateur-modifier';

describe('OrganisateurModifier', () => {
  let component: OrganisateurModifier;
  let fixture: ComponentFixture<OrganisateurModifier>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [OrganisateurModifier],
    }).compileComponents();

    fixture = TestBed.createComponent(OrganisateurModifier);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
