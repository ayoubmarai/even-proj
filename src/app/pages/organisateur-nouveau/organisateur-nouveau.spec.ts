import { ComponentFixture, TestBed } from '@angular/core/testing';
import { OrganisateurNouveau } from './organisateur-nouveau';

describe('OrganisateurNouveau', () => {
  let component: OrganisateurNouveau;
  let fixture: ComponentFixture<OrganisateurNouveau>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [OrganisateurNouveau],
    }).compileComponents();

    fixture = TestBed.createComponent(OrganisateurNouveau);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
