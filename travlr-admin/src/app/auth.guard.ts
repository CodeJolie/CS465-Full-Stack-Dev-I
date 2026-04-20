import { Injectable } from '@angular/core';
import { CanActivate, Router } from '@angular/router';
import { AuthService } from './auth.service';
import { map, take } from 'rxjs/operators';

@Injectable({
  providedIn: 'root'
})
export class AuthGuard implements CanActivate {
  constructor(private auth: AuthService, private router: Router) {}

  canActivate() {
    console.log('AuthGuard: checking...');
    return this.auth.isLoggedIn().pipe(
      take(1),
      map(isLoggedIn => {
        console.log('AuthGuard: isLoggedIn =', isLoggedIn);
        if (isLoggedIn) {
          console.log('AuthGuard: allowing access');
          return true;
        } else {
          console.log('AuthGuard: redirecting to /login');
          this.router.navigate(['/login']);
          return false;
        }
      })
    );
  }
}
