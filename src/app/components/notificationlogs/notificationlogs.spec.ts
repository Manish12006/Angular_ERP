import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Notificationlogs } from './notificationlogs';

describe('Notificationlogs', () => {
  let component: Notificationlogs;
  let fixture: ComponentFixture<Notificationlogs>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Notificationlogs],
    }).compileComponents();

    fixture = TestBed.createComponent(Notificationlogs);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
