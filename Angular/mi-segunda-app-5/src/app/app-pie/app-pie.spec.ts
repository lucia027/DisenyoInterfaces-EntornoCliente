import { ComponentFixture, TestBed } from '@angular/core/testing';
import { AppPie } from './app-pie';

describe('AppPie', () => {
  let component: AppPie;
  let fixture: ComponentFixture<AppPie>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AppPie],
    }).compileComponents();

    fixture = TestBed.createComponent(AppPie);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
