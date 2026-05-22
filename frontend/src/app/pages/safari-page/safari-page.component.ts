import { CommonModule } from '@angular/common';
import { Component, inject, OnInit } from '@angular/core';
import { NavbarComponent } from '../../components/navbar/navbar.component';
import { SafariSectionComponent } from '../../components/safari-section/safari-section.component';
import { FooterComponent } from '../../components/footer/footer.component';
import { BookingApiService } from '../../booking-api.service';
import { HomeResponse, SafariPackage } from '../../models';

@Component({
  selector: 'app-safari-page',
  standalone: true,
  imports: [CommonModule, NavbarComponent, SafariSectionComponent, FooterComponent],
  templateUrl: './safari-page.component.html',
  styleUrl: './safari-page.component.scss',
})
export class SafariPageComponent implements OnInit {
  private readonly api = inject(BookingApiService);
  home?: HomeResponse;
  loading = true;
  error = '';

  ngOnInit(): void {
    this.api.getHome().subscribe({
      next: (home) => {
        this.home = home;
        this.loading = false;
      },
      error: () => {
        this.loading = false;
        this.error = 'Backend not reachable. Start the Spring Boot app on port 8080.';
      },
    });
  }

  selectSafari(safari: SafariPackage): void {
    window.location.hash = '#contact';
    localStorage.setItem('selectedSafari', JSON.stringify(safari));
  }
}
