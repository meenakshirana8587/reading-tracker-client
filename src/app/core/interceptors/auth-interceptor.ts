import { HttpInterceptorFn, HttpErrorResponse } from '@angular/common/http';
import { inject } from '@angular/core';
import { Router } from '@angular/router';
import { catchError, throwError } from 'rxjs';

export const authInterceptor: HttpInterceptorFn = (req, next) => {
  // 1. Retrieve the token (e.g., from localStorage or a Signal-based Auth Service)
  const token = localStorage.getItem('jwt_token');
  const router = inject(Router);

  // 2. HTTP Requests in Angular are IMMUTABLE. You cannot modify 'req' directly.
  // You must clone it to attach the new headers.
  let clonedRequest = req;
  if (token) {
    clonedRequest = req.clone({
      setHeaders: {
        Authorization: `Bearer ${token}`
      }
    });
  }

  // 3. Pass the cloned request to the next handler, and pipe the response to catch errors
  return next(clonedRequest).pipe(
    catchError((error: HttpErrorResponse) => {
      // 4. Globally intercept 401 Unauthorized errors
      if (error.status === 401) {
        console.warn('[Audit] Token expired or invalid. Redirecting to login.');
        // In a real app, you might trigger a Refresh Token logic here instead
        localStorage.removeItem('jwt_token');
        router.navigate(['/login']);
      }
      
      // Rethrow the error so the component can still handle it if needed
      return throwError(() => error);
    })
  );
};