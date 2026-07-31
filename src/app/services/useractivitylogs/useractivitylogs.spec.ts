import { TestBed } from '@angular/core/testing';

import { UseractivitylogsService } from './useractivitylogs.service';

describe('UseractivitylogsService', () => {
  let service: UseractivitylogsService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(UseractivitylogsService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
