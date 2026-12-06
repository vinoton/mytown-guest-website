import { ComponentFixture, TestBed } from '@angular/core/testing';
import { PlanYourTrip } from './plan-your-trip';

describe('PlanYourTrip', () => {
  let component: PlanYourTrip;
  let fixture: ComponentFixture<PlanYourTrip>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PlanYourTrip],
    }).compileComponents();

    fixture = TestBed.createComponent(PlanYourTrip);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
