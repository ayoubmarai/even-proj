import { TestBed } from '@angular/core/testing';
import { Evenementservice } from './evenementservice';

describe('Evenementservice', () => {
  let service: Evenementservice;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(Evenementservice);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
