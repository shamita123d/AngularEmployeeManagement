import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { EmpComponent } from './components/emp-component/emp-component';

@Component({
  selector: 'app-root',
  imports: [EmpComponent],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('employee2-management');
}
