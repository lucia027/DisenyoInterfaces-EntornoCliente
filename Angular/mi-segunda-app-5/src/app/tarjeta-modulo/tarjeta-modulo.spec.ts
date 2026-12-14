import { ComponentFixture, TestBed } from '@angular/core/testing';
import { TarjetaModulo } from './tarjeta-modulo';

describe('TarjetaModulo', () => {
  let component: TarjetaModulo;
  let fixture: ComponentFixture<TarjetaModulo>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TarjetaModulo],
    }).compileComponents();

    fixture = TestBed.createComponent(TarjetaModulo);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
