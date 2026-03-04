import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { User } from '../_models/user';
import { UsersService } from '../_services/users.service';

@Component({
  selector: 'app-users',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './users.component.html'
})
export class UsersComponent {
  users: User[] = [];

  constructor(private usersService: UsersService) {}

  loadUsers() {
    this.usersService.getUsers().subscribe({
      next: (users) => this.users = users,
      error: (err) => console.log(err)
    });
  }
}