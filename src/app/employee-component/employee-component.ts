import { Component, OnInit } from '@angular/core';
import { EmployeeService } from '../services/employee-service';
import { CommonModule } from '@angular/common';

@Component({
  imports: [CommonModule],
  selector: 'app-employee-component',
  styleUrl: './employee-component.css',
  templateUrl: './employee-component.html',
})
export class EmployeeComponent implements OnInit {

  employees: any[] = [];

  errorMessage = '';

  constructor(
    private employeeService: EmployeeService
  ) {}

  ngOnInit(): void {

      this.employeeService.getEmployees().subscribe({

      next: (data: any[]) => {

        console.log('Employees received:', data);

        this.employees = data;

        console.log('Employee count:', this.employees.length);

      },

      error: (error) => {
        console.error(error);
        this.errorMessage = 'Unable to load employees';
      }

    });
    
  }
}
