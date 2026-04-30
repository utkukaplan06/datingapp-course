import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { User } from '../_models/user';
import { UsersService } from '../_services/users.service';

@Component({
  selector: 'app-users',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './users.component.html',
  styleUrl: './users.component.css'
})
export class UsersComponent implements OnInit {
  users: User[] = [];
  isLoading = false;
  errorMessage = '';

  constructor(private usersService: UsersService) {}

  ngOnInit(): void {
    this.loadUsers();
  }

  loadUsers(): void {
    this.isLoading = true;
    this.errorMessage = '';

    this.usersService.getUsers().subscribe({
      next: (users) => {
        console.log('Users from API:', users);

        this.users = this.removeDuplicateUsers(users);

        this.isLoading = false;
      },
      error: (err) => {
        console.log(err);
        this.errorMessage = 'Failed to load members.';
        this.isLoading = false;
      }
    });
  }

  getUsername(user: any): string {
    return user.username || user.userName || user.knownAs || 'Unknown user';
  }

  getUserInitial(user: any): string {
    return this.getUsername(user).charAt(0).toUpperCase();
  }

  private removeDuplicateUsers(users: User[]): User[] {
    const uniqueUsers = new Map<string, User>();

    users.forEach((user: any) => {
      const key = user.id || user.username || user.userName || user.knownAs;

      if (key && !uniqueUsers.has(key)) {
        uniqueUsers.set(key, user);
      }
    });

    return Array.from(uniqueUsers.values());
  }
}