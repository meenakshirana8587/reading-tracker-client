import { Routes } from '@angular/router';
import { LoginComponent } from './features/login/login.component';
import { authGuard } from './core/guards/auth-guard';
import { ReadingSessionComponent } from './features/reading-session/reading-session';
// Assume you generated a Dashboard or Library component for the main view
// import { DashboardComponent } from './features/dashboard/dashboard.component'; 

export const routes: Routes = [
  { path: 'login', component: LoginComponent },
  
  // Protect the main application route using our functional guard
  { 
    path: '', 
    component: ReadingSessionComponent, 
    canActivate: [authGuard] 
  },
  {
    path: 'register',
    loadComponent: () =>
      import('./features/auth/register/register.component').then(
        (m) => m.RegisterComponent
      ),
  },
  
  // Fallback route
  { path: '**', redirectTo: '' }
];