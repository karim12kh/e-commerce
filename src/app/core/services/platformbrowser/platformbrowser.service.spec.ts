import { TestBed } from '@angular/core/testing';

import { PlatformbrowserService } from './platformbrowser.service';

describe('PlatformbrowserService', () => {
  let service: PlatformbrowserService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(PlatformbrowserService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
