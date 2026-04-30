import { Component, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, NgForm } from '@angular/forms';
import { Router, RouterLink, RouterLinkActive } from '@angular/router';
import { AccountService } from '../_services/account.service';

@Component({
  selector: 'app-nav',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink, RouterLinkActive],
  templateUrl: './nav.component.html',
  styleUrl: './nav.component.css'
})
export class NavComponent implements OnInit {
  accountService = inject(AccountService);
  private router = inject(Router);

  model: any = {};

  ngOnInit(): void {
    const userString = localStorage.getItem('user');

    if (userString) {
      const user = JSON.parse(userString);
      this.accountService.setCurrentUser(user);
    }
  }

  login(form: NgForm): void {
    this.accountService.login(this.model).subscribe({
      next: () => {
        this.router.navigateByUrl('/members');
        form.reset();
      },
      error: error => {
        console.log(error);
      }
    });
  }

  logout(): void {
    this.accountService.logout();
    this.model = {};
    this.router.navigateByUrl('/');
  }

  getCurrentUsername(): string {
    const user = this.accountService.currentUser();

    return user?.username || user?.userName || '';
  }
}