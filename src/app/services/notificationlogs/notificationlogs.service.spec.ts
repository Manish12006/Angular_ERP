import { TestBed } from '@angular/core/testing';

import { Notificationlogs } from './notificationlogs';

describe('Notificationlogs', () => {
  let service: Notificationlogs;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(Notificationlogs);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
