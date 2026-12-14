import { Component, computed, signal } from '@angular/core';

interface Modulo {
  nombre: string;
  horas: number;
  superado: boolean;
}

@Component({
  selector: 'app-root',
  imports: [],
  templateUrl: './app.html',
  styleUrl: './app.css',
})

export class App {
  protected readonly modulos = signal<Modulo[]>([
    { nombre: 'Desarrollo Web en Entorno Cliente', horas: 140, superado: true },
    { nombre: 'Desarrollo Web en Entorno Servidor', horas: 160, superado: true },
    { nombre: 'Despliegue de Aplicaciones Web', horas: 80, superado: true },
    { nombre: 'Diseño de Interfaces Web', horas: 120, superado: true },
  ]);

  protected readonly total = computed(() => this.modulos()[0].horas + this.modulos()[1].horas + this.modulos()[2].horas + this.modulos()[3].horas);

  protected readonly soloPendientes = signal(false);

  // Lista que se muestra: depende de dos signals
  protected readonly visibles = computed(() =>
    this.soloPendientes() ? this.modulos().filter((m) => !m.superado) : this.modulos(),
  );

  protected readonly nivel = signal<'basico' | 'medio' | 'avanzado' | 'experto'>('basico');

  protected cambiarNivel(valor: string): void {
    this.nivel.set(valor as 'basico' | 'medio' | 'avanzado' | 'experto');
  }
}
