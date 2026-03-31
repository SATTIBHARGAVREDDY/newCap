import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import {
  FormBuilder,
  FormGroup,
  ReactiveFormsModule,
  Validators
} from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterLink],
  templateUrl: './register.component.html',
  styleUrls:['./register.component.css'],
})
export class RegisterComponent {

  registerForm: FormGroup;

  constructor(
    private fb: FormBuilder,
    private authService: AuthService,
    private router: Router
  ) {
    this.registerForm = this.fb.group({
      username: ['', [
        Validators.required,
        Validators.minLength(5)
      ]],

      email: ['', [
        Validators.required,
        Validators.email
      ]],

      password: ['', [
        Validators.required,
        Validators.pattern(
          /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/
        )
      ]],

      role: ['', Validators.required]
    });
  }
register(): void {

  if (this.registerForm.invalid) {
    alert('Please enter valid registration details');
    return;
  }

  this.authService.register(this.registerForm.value).subscribe({
    next: () => {
      alert('✅ Registration successful');
      this.router.navigate(['/login']);
    },
  error: (err) => {

  console.log("BACKEND ERROR:", err);

  const backendMsg = err?.error?.message;   // <-- THIS IS THE FIX

  if (backendMsg === "Username already exists! Try another username.") {
    alert("❌ Username already exists. Please try another.");
  } else {
    alert("❌ Registration failed. Try again.");
  }
}
});
}}
