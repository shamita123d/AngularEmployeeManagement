import { Component, inject } from '@angular/core';
import { FormControl, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { EmpService } from '../../services/emp-service';
import { EmpInterface } from '../../models/emp-interface';
import { EmployeeCard } from '../employee-card/employee-card';

@Component({
  selector: 'app-emp-component',
  imports: [ReactiveFormsModule,EmployeeCard],
  templateUrl: './emp-component.html',
  styleUrl: './emp-component.css',
})
export class EmpComponent {

  empService= inject(EmpService);
selectedEmployeeId :number |null=null;
  employeeForm= new FormGroup({

    name:new FormControl('',Validators.required),
    email:new FormControl('',[Validators.required,Validators.email]),
    department:new FormControl('',Validators.required),
    salary:new FormControl(0,Validators.required),
  });

//Add Employee

  addEmployee(){
    if(this.employeeForm.invalid){
      return;
    }

    const employee={
      // id:Date.now(),=>add employee
      id:this.isEditMode ? this.selectedEmployeeId!
      : Date.now(),
      name:this.employeeForm.value.name!,
      email:this.employeeForm.value.email!,
      department:this.employeeForm.value.department!,
      salary:Number(this.employeeForm.value.salary ?? 0),
    };

    if(this.isEditMode){
      this.empService.updateEmployee(employee);
      console.log("Employee Updated:", employee);
    }else {
      this.empService.addEmployee(employee);
      console.log("Employee Added:", employee);
    }
    
    console.log("Employee Added Sucessfully");
    console.log("New Employee:", employee);
    console.log("All Employees:",
    this.empService.employees()
  );
    this.employeeForm.reset();
    this.isEditMode =false;
  }

  employeeList=this.empService.employees;

  deleteEmployee(id:number){
    this.empService.deleteEmployee(id);
    console.log("Employee Deleted:", id);

  console.log("Updated Employee List:"),
    this.empService.employees();
  }
  isEditMode=false;

  editEmployee(emp:EmpInterface){
    this.isEditMode=true;
    this.selectedEmployeeId=emp.id;

    this.employeeForm.patchValue(
      {
        name:emp.name,
        email:emp.email,
        department:emp.department,
        salary:emp.salary
      }
    );
  }
}
