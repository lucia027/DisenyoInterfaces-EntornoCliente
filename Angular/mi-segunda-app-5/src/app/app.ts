import { Component } from '@angular/core';
import { TarjetaModulo } from './tarjeta-modulo/tarjeta-modulo';
import { AppPie } from './app-pie/app-pie';

@Component({
  selector: 'app-root',
  imports: [TarjetaModulo, AppPie],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  protected readonly ciclo = '2º DAW';
}