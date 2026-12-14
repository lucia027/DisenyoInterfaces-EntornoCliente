import { Component, input, signal } from '@angular/core';

@Component({
  selector: 'app-tarjeta-modulo',
  imports: [],
  templateUrl: './tarjeta-modulo.html',
  styleUrl: './tarjeta-modulo.css',
})
export class TarjetaModulo {
  // input(): dato que llega desde el componente padre (se verá a fondo más adelante)
  readonly nombre = input.required<string>();
  readonly curso = input.required<string>();
  readonly horas = input(0);

  // Cada tarjeta tiene su propio estado, independiente de las demás
  protected readonly favorita = signal(false);
}
