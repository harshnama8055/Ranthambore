import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FooterComponent } from '../../components/footer/footer.component';
import { ExplorerSectionComponent } from '../../components/explorer-section/explorer-section.component';
import { NavbarComponent } from '../../components/navbar/navbar.component';

@Component({
  selector: 'app-explorer-page',
  standalone: true,
  imports: [CommonModule, NavbarComponent, ExplorerSectionComponent, FooterComponent],
  templateUrl: './explorer-page.component.html',
  styleUrl: './explorer-page.component.scss',
})
export class ExplorerPageComponent {}
