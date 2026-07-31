import { TestBed } from '@angular/core/testing';

import { ApprovallogsService } from './approvallogs.service';

describe('ApprovallogsService', () => {
  let service: ApprovallogsService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(ApprovallogsService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
