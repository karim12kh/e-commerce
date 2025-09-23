import { TestBed } from '@angular/core/testing';

import { Folwbite } from './folwbite';

describe('Folwbite', () => {
  let service: Folwbite;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(Folwbite);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
