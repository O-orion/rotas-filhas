import { Component, inject } from '@angular/core';
import { RouterLink } from '@angular/router';
import { AuthService } from '../services/auth';


@Component({
  selector: 'app-public',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './public.html',
  styleUrl: './public.css'
})
export class PublicComponent {
  private authService = inject(AuthService);

  // Expor o Signal para o template
  public isLoggedIn = this.authService.isLoggedIn;

  login() {
    this.authService.login();
  }

  logout() {
    this.authService.logout();
  }
}
