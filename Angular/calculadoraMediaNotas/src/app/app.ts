import { Component, computed, signal } from '@angular/core';

// Paso 1: Constantes
const PESO_EXAMEN = 0.6;
const PESO_PRACTICAS = 0.3;
const PESO_ACTITUD = 0.1;

// Paso 5: Tipo unión
type Calificacion = 'Insuficiente' | 'Suficiente' | 'Bien' | 'Notable' | 'Sobresaliente';

@Component({
  selector: 'app-root',
  imports: [],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  // Paso 2: Signals
  protected readonly examen = signal<number>(0);
  protected readonly practicas = signal<number>(0);
  protected readonly actitud = signal<number>(0);

  // Paso 3: Cambiar las notas
  protected cambiar(nota: 'examen' | 'practicas' | 'actitud', campo: HTMLInputElement): void {
    this[nota].set(campo.valueAsNumber);
  }

  // Paso 4: Nota final
  protected readonly notaFinal = computed(() => this.examen() * PESO_EXAMEN + this.practicas() * PESO_PRACTICAS + this.actitud() * PESO_ACTITUD);

  // Paso 5: Calificación
  protected readonly calificacion = computed<Calificacion>(() => {
    const nota = this.notaFinal();

    if (!this.aprobado()) return 'Insuficiente';
    if (nota < 6) return 'Suficiente';
    if (nota < 7) return 'Bien';
    if (nota < 9) return 'Notable';

    return 'Sobresaliente';
  });

  // Paso 6: Nota mínima en los tres apartados
  protected readonly notaMinima = computed(() => this.examen() >= 4 && this.practicas() >= 4 && this.actitud() >= 4);
  protected readonly aprobado = computed(() => this.notaMinima() && this.notaFinal() >= 5);

  // Paso 7: Validación de errores
  protected readonly errores = computed(() => {
    const errores: string[] = [];

    const notas = [
      { nombre: 'Examen', valor: this.examen() },
      { nombre: 'Prácticas', valor: this.practicas() },
      { nombre: 'Actitud', valor: this.actitud() }
    ];

    for (const nota of notas) {
      if (Number.isNaN(nota.valor) || nota.valor < 0 || nota.valor > 10) {
        errores.push(`${nota.nombre}: introduce una nota entre 0 y 10.`);
      }
    }

    return errores;
  });
}