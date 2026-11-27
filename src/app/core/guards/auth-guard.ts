import { CanActivateFn, Router } from '@angular/router';
import { inject } from '@angular/core';
import { AuthService } from '../services/auth.service';

export const authGuard: CanActivateFn = (route, state) => {
  const authService = inject(AuthService);
  const router = inject(Router);

  // Read the signal from our AuthService
  // if (authService.isLoggedIn()) {
  //   return true; // Allow access
  // }

  // Block access and redirect to login
  return router.createUrlTree(['/login']);
};