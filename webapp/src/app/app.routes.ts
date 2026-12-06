import { Routes } from '@angular/router';
import { LoginComponent } from './auth/login/login.component';
import { authGuard } from './auth/auth.guard';
import { ShopComponent } from './shop/views/shop/shop.component';
import { PayComponent } from './payment/views/pay.component/pay.component';
import { ConfirmComponent } from './payment/views/confirm.component/confirm.component';
import { ErrorComponent } from './payment/views/error.component/error.component';
import { ScreensaverComponent } from './screensaver/screensaver';
import { DashboardComponent } from './admin/dashboard/dashboard';
import { CouponsComponent } from './admin/coupons/coupons';
import { DevicesComponent } from './admin/devices/devices';
import { StatisticsComponent } from './admin/statistics/statistics';
import { ServiceLandingComponent } from './service-landing/service-landing';

export const routes: Routes = [
  // --- STREFY PUBLICZNE (Dostępne dla każdego) ---
  { path: '', redirectTo: 'shop', pathMatch: 'full' },

  // 1. Ekran startowy (fake sklep)
  { path: 'shop', component: ServiceLandingComponent, data: { breadcrumb: 'Sklep z kodami' } },

  // 2. Kiosk / Sklep automatów i wygaszacz
  { path: 'scentify/shop', component: ShopComponent, data: { breadcrumb: 'Sklep automatów' } },
  { path: 'screensaver', component: ScreensaverComponent },

  // 3. Logowanie
  { path: 'scentify/login', component: LoginComponent, data: { breadcrumb: 'Logowanie' } },

  // 4. Płatności (zgodne z linkiem z kodu QR i pay.component.ts)
  { path: 'payment/pay', component: PayComponent, data: { breadcrumb: 'Płatność' } },
  { path: 'payment/confirm', component: ConfirmComponent, data: { breadcrumb: 'Potwierdzenie' } },
  { path: 'payment/error', component: ErrorComponent, data: { breadcrumb: 'Błąd płatności' } },

  // --- STREFY CHRONIONE (Wymagają logowania) ---
  {
    path: 'admin',
    canActivate: [authGuard],
    children: [
      { path: '', component: DashboardComponent, data: { breadcrumb: 'Panel admina' } },
      { path: 'kody-rabatowe', component: CouponsComponent, data: { breadcrumb: 'Kody Rabatowe' } },
      { path: 'devices', component: DevicesComponent, data: { breadcrumb: 'Urządzenia' } },
      { path: 'statistics', component: StatisticsComponent, data: { breadcrumb: 'Statystyki' } },
    ],
  },

  // --- FALLBACK (Dla błędnych adresów) ---
  { path: '**', redirectTo: 'screensaver' },
];