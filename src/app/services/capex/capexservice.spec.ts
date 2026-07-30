import { TestBed } from '@angular/core/testing';

import { Capexservice } from './capexservice';

describe('Capexservice', () => {
  let service: Capexservice;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(Capexservice);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
