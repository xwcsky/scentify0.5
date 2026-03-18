import { Routes } from '@angular/router';
import { LoginComponent } from './auth/login/login.component';
import { authGuard } from './auth/auth.guard';
import { PayComponent } from './payment/views/pay.component/pay.component';
import { ConfirmComponent } from './payment/views/confirm.component/confirm.component';
import { ErrorComponent } from './payment/views/error.component/error.component';
import { CouponsComponent } from './admin/coupons/coupons';
import { DevicesComponent } from './admin/devices/devices';
import { StatisticsComponent } from './admin/statistics/statistics';
import {AdminLayout} from './admin/admin-layout/admin-layout';
import {ShopLayout} from './shop/shop-layout/shop-layout';
import {HomeComponent} from './shop/views/home/home.component';

export const routes: Routes = [

  {
    path: 'login',
    component: LoginComponent,
    data: {
      breadcrumb: 'Logowanie'
    }
  },
  {
    path: 'admin',
    component: AdminLayout,
    canActivate: [authGuard],
    data: {
      breadcrumb: 'Panel admina'
    },
    children: [
      {
        path: 'kody-rabatowe',
        pathMatch: 'full',
        component: CouponsComponent,
        data: {
          breadcrumb: 'Kody Rabatowe'
        }
      },
      {
        path: 'devices',
        component: DevicesComponent,
        data: {
          breadcrumb: 'Urządzenia'
        }
      },
      {
        path: 'statistics',
        component: StatisticsComponent,
        data: {
          breadcrumb: 'Statystyki'
        }
      },
    ]
  },
  {
    path: 'shop',
    component: ShopLayout,
    canActivate: [authGuard],
    data: {
      breadcrumb: 'Sklep'
    },
    children: [
      {
        path: '',
        redirectTo: 'home',
        pathMatch: 'full'
      },
      {
        path: 'home',
        component: HomeComponent,
        data: {
          breadcrumb: 'Home'
        }
      }
    ]
  },
  {
    path: 'payment',
    component: PayComponent,
    data: {
      breadcrumb: 'Płatność'
    },
    children: [
      {
        path: 'pay',
        component: PayComponent,
        data: {
          breadcrumb: 'Płatność'
        }
      },
      {
        path: 'confirm',
        component: ConfirmComponent,
        data: {
          breadcrumb: 'Potwierdzenie'
        }
      },
      {
        path: 'error',
        component: ErrorComponent,
        data: {
          breadcrumb: 'Błąd płatności'
        }
      },
    ]
  },
  {
    path: '',
    redirectTo: 'shop',
    pathMatch: 'full'
  },
  {
    path: '**',
    redirectTo: 'screensaver'
  },
];
