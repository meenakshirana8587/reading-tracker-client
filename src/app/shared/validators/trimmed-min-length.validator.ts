import { AbstractControl, ValidationErrors, ValidatorFn } from '@angular/forms';

export function trimmedMinLengthValidator(minLength: number): ValidatorFn {
  return (control: AbstractControl): ValidationErrors | null => {
    const value = (control.value ?? '') as string;
    if (!value) return null; // Let Validators.required handle empty strings

    return value.trim().length >= minLength
      ? null
      : { trimmedMinLength: { requiredLength: minLength } };
  };
}