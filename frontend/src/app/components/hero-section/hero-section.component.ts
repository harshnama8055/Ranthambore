import { CommonModule } from '@angular/common';
import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-hero-section',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './hero-section.component.html',
  styleUrl: './hero-section.component.scss',
})
export class HeroSectionComponent {
  @Input() title = '';
  @Input() subtitle = '';
  @Input() stats?: Record<string, number>;
  @Input() loading = false;
  heroImage = 'assets/forest/forest.jpg';
}
