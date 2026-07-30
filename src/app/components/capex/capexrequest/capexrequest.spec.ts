import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Capexrequest } from './capexrequest';

describe('Capexrequest', () => {
  let component: Capexrequest;
  let fixture: ComponentFixture<Capexrequest>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Capexrequest],
    }).compileComponents();

    fixture = TestBed.createComponent(Capexrequest);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
