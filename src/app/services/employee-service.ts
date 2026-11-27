import { HttpClient } from '@angular/common/http';
import { Injectable, Service } from '@angular/core';
import { Observable } from 'rxjs';

//@Service()

@Injectable({
  providedIn: 'root'
})

export class EmployeeService {

    private apiUrl =
    //'http://localhost:44385/api/employees';
      'https://localhost:44385/api/employees';

  constructor(private http: HttpClient) {}

  getEmployees(): Observable<any[]> {

    return this.http.get<any[]>(this.apiUrl);

}
}