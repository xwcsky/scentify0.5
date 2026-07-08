import { Module } from '@nestjs/common';
import { MailerModule } from '@nestjs-modules/mailer';
import { MailService } from './mail.service';
import { MailController } from './mail.controller';

@Module({
  imports: [
    MailerModule.forRoot({
      transport: {
        host: 'smtp.hostinger.com', 
        port: 465,
        secure: true,
        auth: {
          user: 'hello@vendx.pl', 
          pass: 'PopekMonster121!', 
        },
        tls: {
          rejectUnauthorized: false
        }
      },
      defaults: {
        from: '"VENDX Scentify" <hello@vendx.pl>', 
      },
    }),
  ],
  providers: [MailService],
  controllers: [MailController],
})
export class MailModule {}