import { Injectable, signal } from '@angular/core';
import { EmpInterface } from '../models/emp-interface';

@Injectable({
  providedIn: 'root',
})
export class EmpService {

  employees= signal<EmpInterface[]>([]);

  addEmployee(employee:EmpInterface){
    this.employees.update(list =>
    [...list,employee]
    );
    
  }

  deleteEmployee(id:number){
    this.employees.update(list =>
      list.filter(emp =>
        emp.id !== id
      )
    );

  }

  updateEmployee(updatedEmployee:EmpInterface){

    this.employees.update(list =>

      list.map(emp =>
        emp.id === updatedEmployee.id ? updatedEmployee : emp
      )
    );
  }
  
}
