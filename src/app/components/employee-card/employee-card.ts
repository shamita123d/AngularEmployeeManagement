import { Component, EventEmitter, Input, Output } from '@angular/core';
import { EmpInterface } from '../../models/emp-interface';

@Component({
  selector: 'app-employee-card',
  imports: [],
  templateUrl: './employee-card.html',
  styleUrl: './employee-card.css',
})
export class EmployeeCard {

  @Input() employee!:EmpInterface;

  @Output() delete = new EventEmitter<number>();

  deleteEmployee(){
    this.delete.emit(this.employee.id);
  }
}
