import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent {

  loginForm: FormGroup;
  isSubmitting = false;
  errorMessage = '';

  constructor(
    private fb: FormBuilder,
    private authService: AuthService,
    private router: Router
  ) {
    this.loginForm = this.fb.group({
      username: ['', Validators.required],
      password: ['', Validators.required],
      // role: ['', Validators.required]
    });
  }

  onLogin(): void {
    if (this.loginForm.invalid) {
      this.errorMessage = 'Please fill all fields';
      return;
    }

    this.isSubmitting = true;
    this.errorMessage = '';

    this.authService.login(this.loginForm.value).subscribe({
      next: (user) => {
        localStorage.setItem('user', JSON.stringify(user));

        if (user.role === 'PLANNER') {
          this.router.navigate(['/planner-dashboard']);
        } else if (user.role === 'STAFF') {
          this.router.navigate(['/staff-dashboard']);
        } else {
          this.router.navigate(['/client-dashboard']);
        }
      },
      error: () => {
        this.errorMessage = 'Invalid username, password, or role';
        this.isSubmitting = false;
      }
    });
  }

  // ✅ REGISTER ROUTE NAVIGATION
  goToRegister(): void {
    this.router.navigate(['/register']);
  }
}