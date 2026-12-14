import { Component, computed, effect, signal } from '@angular/core';
import { Tarea } from './tarea';

const CLAVE = 'mis-tareas';

function leerGuardadas(): Tarea[] | null {
  try {
    const texto = localStorage.getItem(CLAVE);
    return texto ? (JSON.parse(texto) as Tarea[]) : null;
  } catch {
    return null;
  }
}

@Component({
  selector: 'app-root',
  imports: [],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  protected readonly tareas = signal<Tarea[]>(leerGuardadas() ?? [
    { id: 1, texto: 'Instalar Node.js LTS', hecha: true },
    { id: 2, texto: 'Instalar Angular CLI', hecha: true },
    { id: 3, texto: 'Crear mi primer proyecto con ng new', hecha: false },
  ]);

  protected readonly pendientes = computed(() => this.tareas().filter((t) => !t.hecha).length);

  private siguienteId = Math.max(0, ...this.tareas().map((t) => t.id)) + 1;

  constructor() {
    effect(() => {
      try {
        localStorage.setItem(CLAVE, JSON.stringify(this.tareas()));
      } catch {
        console.warn('No se pudo guardar en localStorage');
      }
    });
  }

  protected anadir(campo: HTMLInputElement): void {
    const texto = campo.value.trim();
    if (!texto) return;

    if (this.tareas().some(tarea => tarea.texto === texto)) {
      alert('¡Esta tarea ya existe!');
    return;
  }

    // Nunca modificamos el array: creamos uno nuevo con la tarea añadida
    this.tareas.update((lista) => [...lista, { id: this.siguienteId++, texto, hecha: false }]);
    campo.value = '';
  }

  protected seleccionarTodas(): void {
    this.tareas.update((lista) => lista.map((t) => ({ ...t, hecha: true })));
  }

  protected alternar(id: number): void {
    this.tareas.update((lista) => lista.map((t) => (t.id === id ? { ...t, hecha: !t.hecha } : t)));
  }

  protected borrar(id: number): void {
    this.tareas.update((lista) => lista.filter((t) => t.id !== id));
  }

  protected limpiarHechas(): void {
    this.tareas.update((lista) => lista.filter((t) => !t.hecha));
  }
}
