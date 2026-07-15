import { Injectable } from '@nestjs/common';
import { MailerService } from '@nestjs-modules/mailer';

@Injectable()
export class MailService {
  constructor(private mailerService: MailerService) {}

  async sendCodeEmail(email: string, code: string, quantity: number) {
    try {
      await this.mailerService.sendMail({
        to: email,
        subject: 'Twój kod przedpłacony VENDX',
        html: `
          <div style="font-family: Arial, sans-serif; background-color: #0a0a0a; color: #fff; padding: 40px; text-align: center; max-width: 600px; margin: 0 auto;">
            <h1 style="letter-spacing: 5px; color: #fff;">V E N D X</h1>
            <p style="color: #aaa; font-size: 16px;">Dziękujemy za zakup pakietu na ${quantity} dozowań!</p>
            
            <div style="margin: 30px 0; background: #111; border: 2px dashed #c9a050; padding: 20px; border-radius: 8px;">
              <p style="color: #c9a050; font-size: 32px; letter-spacing: 5px; margin: 0; font-weight: bold;">
                ${code}
              </p>
            </div>
            
            <p style="color: #888; font-size: 14px; line-height: 1.5;">
              Wpisz powyższy kod na ekranie dowolnego automatu Scentify.<br>
              Kod traci ważność dopiero po wykorzystaniu wszystkich dostępnych użyć.
            </p>
            
            <hr style="border: 0; border-top: 1px solid #333; margin: 40px 0;">
            <p style="color: #444; font-size: 12px;">VENDX Sp. z o.o. © 2026</p>
          </div>
        `,
      });
      return { success: true };
    } catch (error) {
      console.error('Błąd wysyłki e-maila:', error);
      throw error;
    }
  }
}