import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Approvallogs } from './approvallogs';

describe('Approvallogs', () => {
  let component: Approvallogs;
  let fixture: ComponentFixture<Approvallogs>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Approvallogs],
    }).compileComponents();

    fixture = TestBed.createComponent(Approvallogs);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
