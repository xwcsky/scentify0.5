import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ApplePayButtonComponent } from '../payment/components/apple-pay-button/apple-pay-button.component';
import { GooglePayButtonComponent } from '../payment/components/google-pay-button/google-pay-button.component';
import { OSType } from '../common/model/enums'; 

@Component({
  selector: 'app-service-landing',
  standalone: true,
  imports: [CommonModule, ApplePayButtonComponent, GooglePayButtonComponent],
  templateUrl: './service-landing.html',
  styleUrls: ['./service-landing.scss'] // Zmień na .css jeśli u siebie masz rozszerzenie .css
})
export class ServiceLandingComponent implements OnInit {

  // Dane testowe usługi premium
  serviceId: string = 'konsultacja-premium-149';
  deviceId: string = 'web-checkout';
  quantity: number = 1;

  // Mechanika wykrywania systemu z oryginalnego PayComponent
  system: OSType | undefined;
  protected readonly OSType = OSType; 

  constructor() {}

  ngOnInit(): void {
    this.system = this.detectMobileOS();
  }

  detectMobileOS(): OSType {
    const userAgent = navigator.userAgent || navigator.vendor || (window as any).opera;
    
    // Android -> Google Pay
    if (/android/i.test(userAgent)) {
      return OSType.Android;
    }
    
    // iPhone / iPad -> Apple Pay
    if (/iPad|iPhone|iPod/.test(userAgent) && !(window as any).MSStream) {
      return OSType.iOS;
    }
    
    // MacBook / Mac (Safari) -> Apple Pay
    if (/Macintosh|Mac Intel|MacPPC|Mac68K/.test(userAgent)) {
       return OSType.iOS;
    }
    
    // Reszta (np. Windows) -> Wyświetlimy Google Pay jako domyślny lub poprosimy o użycie telefonu
    return OSType.Other;
  }
}