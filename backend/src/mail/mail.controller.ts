import { Controller, Post, Body } from '@nestjs/common';
import { MailService } from './mail.service';

@Controller('mail')
export class MailController {
  constructor(private readonly mailService: MailService) {}

  @Post('send-code')
  async sendCode(@Body() body: { email: string; code: string; quantity: number }) {
    return this.mailService.sendCodeEmail(body.email, body.code, body.quantity);
  }
}