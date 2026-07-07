import { Component } from '@angular/core';
import {Router, RouterOutlet} from '@angular/router';
import {AuthService} from '../../auth/auth.service';

@Component({
  selector: 'app-admin-layout',
  imports: [
    RouterOutlet
  ],
  templateUrl: './admin-layout.html',
  styleUrl: './admin-layout.scss',
})
export class AdminLayout {
  constructor(
    private router: Router,
    private authService: AuthService) {
  }
  logout() {
    this.authService.logout();
    this.router.navigate(['/']);
  }
}
