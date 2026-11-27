import { Component, inject, signal } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { ThemeService } from '../../../core/services/theme.service';
import { NonNullableFormBuilder, Validators, ReactiveFormsModule } from '@angular/forms';
import { passwordMatchValidator } from '../../../shared/validators/password-match.validator';
import { USER_CONSTRAINTS } from '../../../core/constants/user.constants';
import { trimmedMinLengthValidator } from '../../../shared/validators/trimmed-min-length.validator';
import { AuthService } from '../../../core/services/auth.service';
import { finalize } from 'rxjs';
import { HttpErrorResponse } from '@angular/common/http';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [RouterLink, ReactiveFormsModule],
  templateUrl: './register.component.html',
  styleUrl: './register.component.scss',
})
export class RegisterComponent {
  readonly themeService = inject(ThemeService);
  readonly showPassword = signal(false);
  private readonly fb = inject(NonNullableFormBuilder);
  private readonly authService = inject(AuthService);
  readonly constraints = USER_CONSTRAINTS;
  readonly isSubmitting = signal(false);
  readonly serverError = signal<string | null>(null);
  private readonly router = inject(Router);

  readonly registerForm = this.fb.group(
    {
      displayName: [
        '',
        [
          Validators.required,
          trimmedMinLengthValidator(USER_CONSTRAINTS.minDisplayNameLength),
          Validators.maxLength(USER_CONSTRAINTS.maxDisplayNameLength),
        ],
      ],
      email: [
        '',
        [
          Validators.required,
          Validators.email,
          Validators.maxLength(USER_CONSTRAINTS.maxEmailLength),
        ],
      ],
      password: [
        '',
        [
          Validators.required,
          Validators.minLength(USER_CONSTRAINTS.minPasswordLength),
          Validators.maxLength(USER_CONSTRAINTS.maxPasswordLength),
          ...(USER_CONSTRAINTS.requireDigit ? [Validators.pattern(/[0-9]/)] : []),
        ],
      ],
      confirmPassword: ['', [Validators.required]],
    },
    { validators: [passwordMatchValidator] }
  );
  togglePasswordVisibility(): void {
    this.showPassword.update((v) => !v);
  }

  // Clean getter for template access
  get f() {
    return this.registerForm.controls;
  }

  isFieldInvalid(fieldName: keyof typeof this.registerForm.controls): boolean {
    const control = this.registerForm.controls[fieldName];
    return control.invalid && (control.dirty || control.touched);
  }

  onSubmit(): void {
    if (this.registerForm.invalid) {
      this.registerForm.markAllAsTouched();
      return;
    }

    this.isSubmitting.set(true);
    this.serverError.set(null);

    const { displayName, email, password } = this.registerForm.getRawValue();

    this.authService
      .register({
        displayName: displayName.trim(),
        email: email.trim(),
        password,
      })
      .pipe(finalize(() => this.isSubmitting.set(false)))
      .subscribe({
        next: () => {
          this.router.navigate(['/login']);
        },
        error: (err: HttpErrorResponse) => this.handleApiError(err),
      });
  }

  private handleApiError(err: HttpErrorResponse): void {
    // Map .NET FluentValidation / ProblemDetails field errors directly to inputs
    const fieldErrors = err.error?.errors as Record<string, string[]> | undefined;

    if (err.status === 400 && fieldErrors) {
      for (const [key, messages] of Object.entries(fieldErrors)) {
        // Convert PascalCase ("DisplayName") from .NET to camelCase ("displayName")
        const controlName = key.charAt(0).toLowerCase() + key.slice(1);
        const control = this.registerForm.get(controlName);

        if (control && messages.length > 0) {
          control.setErrors({ serverError: messages[0] });
          control.markAsTouched();
        }
      }
      return;
    }

    // Fallback for 409 Conflict, 500 Server Error, or API offline
    this.serverError.set(
      err.error?.detail ||
      err.error?.message ||
      'Something went wrong. Please try again.'
    );
  }
}