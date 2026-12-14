import { Component, input } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-app-pie',
  styleUrl: './app-pie.css',
  templateUrl: './app-pie.html',
})
export class AppPie {
    readonly holis = input.required<string>();
}
