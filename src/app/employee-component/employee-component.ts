import { Component, OnInit, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';

import { Employee } from '../models/employee';
import { EmployeeService } from '../services/employee-service';

@Component({
  selector: 'app-employee',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './employee-component.html',
  styleUrl: './employee-component.css'
})
export class EmployeeComponent implements OnInit {

  private employeeService = inject(EmployeeService);

  employees: Employee[] = [];

  employee: Employee = this.emptyEmployee();

  isEditMode = false;

  ngOnInit(): void {
    this.loadEmployees();
  }

  emptyEmployee(): Employee {
    return {
      id: 0,
      name: '',
      email: '',
      department: '',
      salary: 0
    };
  }

  // Get employees
  loadEmployees(): void {
    this.employeeService.getEmployees().subscribe({
      next: (data) => {
        this.employees = data;
      },
      error: (error) => {
        console.error('Error loading employees', error);
      }
    });
  }

  // Save employee
  saveEmployee(): void {

    if (this.isEditMode) {

      this.employeeService.updateEmployee(
        this.employee.id,
        this.employee
      ).subscribe({
        next: () => {
          alert('Employee updated successfully!');
          this.resetForm();
          this.loadEmployees();
        },
        error: (error) => {
          console.error(error);
          alert('Unable to update employee');
        }
      });

    } else {

      this.employeeService.addEmployee(this.employee)
        .subscribe({
          next: () => {
            alert('Employee added successfully!');
            this.resetForm();
            this.loadEmployees();
          },
          error: (error) => {
            console.error(error);
            alert('Unable to add employee');
          }
        });
    }
  }

  // Edit employee
  editEmployee(emp: Employee): void {
    this.employee = { ...emp };
    this.isEditMode = true;
  }

  // Delete employee
  deleteEmployee(id: number): void {

    if (confirm('Are you sure you want to delete this employee?')) {

      this.employeeService.deleteEmployee(id).subscribe({
        next: () => {
          alert('Employee deleted successfully!');
          this.loadEmployees();
        },
        error: (error) => {
          console.error(error);
          alert('Unable to delete employee');
        }
      });
    }
  }

  // Reset form
  resetForm(): void {
    this.employee = this.emptyEmployee();
    this.isEditMode = false;
  }
}
