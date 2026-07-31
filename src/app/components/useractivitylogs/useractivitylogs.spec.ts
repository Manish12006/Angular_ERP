import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Useractivitylogs } from './useractivitylogs';

describe('Useractivitylogs', () => {
  let component: Useractivitylogs;
  let fixture: ComponentFixture<Useractivitylogs>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Useractivitylogs],
    }).compileComponents();

    fixture = TestBed.createComponent(Useractivitylogs);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
