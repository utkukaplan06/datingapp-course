import { Component, inject, output } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { AccountService } from '../_services/account.service';
import { CommonModule } from '@angular/common';
import { TextInput } from '../_forms/text-input/text-input';
import { DatePicker } from '../_forms/date-picker/date-picker';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [CommonModule, FormsModule, TextInput, DatePicker],
  templateUrl: './register.html',
  styleUrl: './register.css'
})
export class RegisterComponent {
  private accountService = inject(AccountService);

  cancelRegister = output<boolean>();

  model: any = {};
  validationErrors: string[] | undefined;

  maxDate = new Date();

  constructor() {
    this.maxDate.setFullYear(this.maxDate.getFullYear() - 18);
  }

  register() {
    console.log('Register model:', this.model);

    this.accountService.register(this.model).subscribe({
      next: () => {
        this.cancel();
      },
      error: error => {
        this.validationErrors = this.formatValidationErrors(error);
      }
    });
  }

  private formatValidationErrors(errors: string[]): string[] {
    return errors.map((err: string) => {
      if (err.includes('missing required properties') && err.includes('userName')) {
        return 'Username is required.';
      }

      if (err.includes('The registerDto field is required')) {
        return 'Please fill in the register form correctly.';
      }

      if (err.includes('minimum length')) {
        return 'Password is too short.';
      }

      if (err.includes('maximum length')) {
        return 'Password is too long.';
      }

      return err;
    });
  }

  cancel() {
    this.cancelRegister.emit(false);
  }
}