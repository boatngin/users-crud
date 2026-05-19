import { Component } from '@angular/core';
import { UsersComponent } from './pages/users/users';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [UsersComponent],
  template: `<app-users />`,
})
export class App {}
