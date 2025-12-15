import { Injectable, signal } from "@angular/core";

@Injectable({ providedIn: 'root' })
export class AuthService {
  private readonly loggedIn = signal<boolean>(this.loadInitialState());

  public readonly isLoggedIn = this.loggedIn.asReadonly();

  private loadInitialState(): boolean {
    if (typeof window === 'undefined') return false; // SSR safe
    return localStorage.getItem('isLoggedIn') === 'true';
  }

  isLoggedInValue(): boolean {
    return this.loggedIn();
  }

  login(): void {
    this.loggedIn.set(true);
    localStorage.setItem('isLoggedIn', 'true');
  }

  logout(): void {
    this.loggedIn.set(false);
    localStorage.removeItem('isLoggedIn');
  }
}
