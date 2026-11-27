import { Component, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { AuthService } from '../../core/services/auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [ReactiveFormsModule], // Required for Reactive Forms
  templateUrl: './login.component.html',
  // template: `
  //   <div style="max-width: 400px; margin: 50px auto; padding: 2rem; border: 1px solid #ccc; border-radius: 8px;">
  //     <h2>Login to Reading Tracker</h2>
      
  //     <!-- Bind the formGroup directive to our TypeScript form -->
  //     <form [formGroup]="loginForm" (ngSubmit)="onSubmit()">
  //       <div style="margin-bottom: 1rem;">
  //         <label>Email</label>
  //         <input type="email" formControlName="email" style="width: 100%; padding: 8px;" />
  //       </div>
        
  //       <div style="margin-bottom: 1rem;">
  //         <label>Password</label>
  //         <input type="password" formControlName="password" style="width: 100%; padding: 8px;" />
  //       </div>
        
  //       <button type="submit" [disabled]="loginForm.invalid" style="width: 100%; padding: 10px;">
  //         Login
  //       </button>
  //     </form>
  //   </div>
  // `
})
export class LoginComponent {
  // private fb = inject(FormBuilder);
  // private authService = inject(AuthService);

  // // Define the form structure and synchronous validators
  // loginForm = this.fb.group({
  //   email: ['', [Validators.required, Validators.email]],
  //   password: ['', [Validators.required, Validators.minLength(6)]]
  // });

  // onSubmit() {
  //   if (this.loginForm.valid) {
  //     // The interceptor we built earlier will NOT intercept this specific call 
  //     // because there is no token in localStorage yet.
  //     this.authService.login(this.loginForm.value).subscribe({
  //       error: (err) => console.error('Login failed', err)
  //     });
  //   }
  // }
}