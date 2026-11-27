import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { EmployeeComponent } from './employee-component/employee-component';

@Component({
  imports: [RouterOutlet, EmployeeComponent],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
   template: `
    <app-employee-component></app-employee-component>
  `
})
export class App {
  protected readonly title = signal('CompanyAPIFrontendProject');
}
