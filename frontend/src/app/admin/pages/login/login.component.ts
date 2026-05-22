import { CommonModule } from '@angular/common';
import { Component, OnInit, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { AdminAuthService } from '../../services/admin-auth.service';
import { LoginRequest } from '../../models';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './login.component.html',
  styleUrl: './login.component.scss',
})
export class AdminLoginComponent implements OnInit {
  private readonly auth = inject(AdminAuthService);
  private readonly router = inject(Router);

  loading = false;
  error = '';
  form: LoginRequest = {
    username: 'admin',
    password: 'Admin@123',
  };

  ngOnInit(): void {
    if (this.auth.isLoggedIn()) {
      void this.router.navigate(['/admin/dashboard']);
    }
  }

  login(): void {
    this.loading = true;
    this.error = '';
    this.auth.login(this.form).subscribe({
      next: (response) => {
        this.auth.saveSession(response);
        this.loading = false;
        void this.router.navigate(['/admin/dashboard']);
      },
      error: () => {
        this.loading = false;
        this.error = 'Invalid admin credentials or backend is not running.';
      },
    });
  }
}
