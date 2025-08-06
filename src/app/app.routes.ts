import { Routes } from '@angular/router';
import { LoginComponent } from './login/login.component';
import { RegistroComponent } from './registro/registro.component';
import { DashboardComponent } from './dashboard/dashboard.component';
import { AuthGuard } from './auth/auth.guard'; 
import { FeedsComponent } from './feeds/feeds.component';
import { FeedChartComponent } from './feed-chart/feed-chart.component';

export const routes: Routes = [
  { path: 'login', component: LoginComponent},
  { path: '', redirectTo: 'login', pathMatch: 'full' },
  {path: 'register', component: RegistroComponent },
  {path: 'dashboard', component: DashboardComponent, canActivate: [AuthGuard] },
  {path: 'feeds', component: FeedsComponent, canActivate: [AuthGuard] },
  {path: 'feed-chart/:feedKey', component: FeedChartComponent, canActivate: [AuthGuard] },
];
