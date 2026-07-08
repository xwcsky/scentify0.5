import { Component, OnInit, OnDestroy, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms'; // 👈 IMPORT POTRZEBNY DO POLA E-MAIL
import { ApplePayButtonComponent } from '../payment/components/apple-pay-button/apple-pay-button.component';
import { GooglePayButtonComponent } from '../payment/components/google-pay-button/google-pay-button.component';
import { OSType } from '../common/model/enums'; 
import { DiscountsApiService } from '../admin/services/discounts-api.service';

@Component({
  selector: 'app-service-landing',
  standalone: true,
  imports: [CommonModule, FormsModule, ApplePayButtonComponent, GooglePayButtonComponent], // 👈 DODANY FormsModule
  templateUrl: './service-landing.html',
  styleUrls: ['./service-landing.scss']
})
export class ServiceLandingComponent implements OnInit, OnDestroy {

  currentPrice: string = '15.00';
  currentQuantity: number = 1;
  system: OSType | undefined;
  protected readonly OSType = OSType; 

  // Nowe zmienne dla formularza i logiki sukcesu
  userEmail: string = '';
  generatedCode: string | null = null;
  isGenerating: boolean = false;

  // Zmienne dla licznika czasu
  countdown: number = 30;
  private timerInterval: any;

  constructor(
    private discountsApi: DiscountsApiService,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.system = this.detectMobileOS();
  }

  // Czyścimy licznik, jeśli użytkownik wyjdzie ze strony w trakcie odliczania
  ngOnDestroy(): void {
    this.clearTimer();
  }

  // Sprawdza, czy wpisano poprawny e-mail (zawiera @ i kropkę)
  get isEmailValid(): boolean {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(this.userEmail);
  }

  onPackageSelect(event: Event): void {
    const selectElement = event.target as HTMLSelectElement;
    this.currentPrice = selectElement.value;
    
    if (this.currentPrice === '15.00') this.currentQuantity = 1;
    if (this.currentPrice === '35.00') this.currentQuantity = 3;
    if (this.currentPrice === '50.00') this.currentQuantity = 5;
  }

  onPaymentSuccess(tokenOrEvent?: any): void {
    this.isGenerating = true;
    this.cdr.detectChanges();

    const randomString = Math.random().toString(36).substring(2, 7).toUpperCase();
    const newCodeName = `VENDX-${randomString}`;

    this.discountsApi.create({
       code: newCodeName,
       percent: 100,
       maxUsages: this.currentQuantity
    }).subscribe({
       next: () => {
          this.generatedCode = newCodeName;
          this.isGenerating = false;
          
          // 🔥 TUTAJ W PRZYSZŁOŚCI WYŚLESZ MAILA PRZEZ BACKEND 🔥
          // Np: this.ordersApi.sendCodeToEmail(this.userEmail, newCodeName).subscribe();
          console.log(`Symulacja: Wysłano e-mail z kodem ${newCodeName} na adres: ${this.userEmail}`);

          this.startTimer(); // Uruchamiamy odliczanie 30 sekund
          this.cdr.detectChanges();
       },
       error: (err) => {
          alert('Wystąpił błąd podczas generowania kodu. Skontaktuj się z obsługą!');
          this.isGenerating = false;
          this.cdr.detectChanges();
       }
    });
  }

  // Logika odliczania 30s
  startTimer(): void {
    this.countdown = 30;
    this.timerInterval = setInterval(() => {
      this.countdown--;
      if (this.countdown <= 0) {
        this.resetForm();
      }
      this.cdr.detectChanges();
    }, 1000); // Co 1 sekundę
  }

  clearTimer(): void {
    if (this.timerInterval) {
      clearInterval(this.timerInterval);
    }
  }

  // Ręczny (lub automatyczny) reset ekranu do stanu początkowego
  resetForm(): void {
    this.clearTimer();
    this.generatedCode = null;
    this.isGenerating = false;
    this.userEmail = '';
    this.currentPrice = '15.00';
    this.currentQuantity = 1;
    
    // Przewiń płynnie na górę (opcjonalne, fajny efekt)
    window.scrollTo({ top: 0, behavior: 'smooth' });
    this.cdr.detectChanges();
  }

  detectMobileOS(): OSType {
    const userAgent = navigator.userAgent || navigator.vendor || (window as any).opera;
    if (/android/i.test(userAgent)) return OSType.Android;
    if (/iPad|iPhone|iPod/.test(userAgent) && !(window as any).MSStream) return OSType.iOS;
    if (/Macintosh|Mac Intel|MacPPC|Mac68K/.test(userAgent)) return OSType.iOS;
    return OSType.Other;
  }
}