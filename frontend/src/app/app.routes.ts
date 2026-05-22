import { Routes } from '@angular/router';
import { HomePageComponent } from './pages/home-page/home-page.component';
import { SafariPageComponent } from './pages/safari-page/safari-page.component';
import { HotelPageComponent } from './pages/hotel-page/hotel-page.component';
import { ExplorerPageComponent } from './pages/explorer-page/explorer-page.component';
import { ContactPageComponent } from './pages/contact-page/contact-page.component';
import { AdminDashboardComponent } from './admin/pages/dashboard/dashboard.component';
import { AdminLoginComponent } from './admin/pages/login/login.component';
import { BookingsComponent } from './admin/pages/bookings/bookings.component';
import { TimetableComponent } from './admin/pages/timetable/timetable.component';
import { SettingsComponent } from './admin/pages/settings/settings.component';
import { ChartsComponent } from './admin/pages/charts/charts.component';
import { authGuard } from './admin/guards/auth.guard';

export const routes: Routes = [
  {
    path: '',
    component: HomePageComponent,
  },
  {
    path: 'safari',
    component: SafariPageComponent,
  },
  {
    path: 'hotel',
    component: HotelPageComponent,
  },
  {
    path: 'explorer',
    component: ExplorerPageComponent,
  },
  {
    path: 'contact',
    component: ContactPageComponent,
  },
  {
    path: 'admin',
    children: [
      {
        path: '',
        pathMatch: 'full',
        redirectTo: 'login',
      },
      {
        path: 'login',
        component: AdminLoginComponent,
      },
      {
        path: 'dashboard',
        component: AdminDashboardComponent,
        canActivate: [authGuard],
      },
      {
        path: 'bookings',
        component: BookingsComponent,
        canActivate: [authGuard],
      },
      {
        path: 'timetable',
        component: TimetableComponent,
        canActivate: [authGuard],
      },
      {
        path: 'settings',
        component: SettingsComponent,
        canActivate: [authGuard],
      },
      {
        path: 'charts',
        component: ChartsComponent,
        canActivate: [authGuard],
      },
    ],
  },
  {
    path: '**',
    redirectTo: '',
  },
];
