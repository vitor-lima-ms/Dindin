import { ConfigService } from '@nestjs/config';
import EmailVerification from '../../domain/entities/emailVerification.entity.js';
import { IMailerServicePort } from '../../app/ports/mailer.service.port.js';
import { Injectable } from '@nestjs/common';
import { Resend } from 'resend';
import User from '../../../user/domain/entities/user.entity.js';

@Injectable()
export default class ResendMailerService implements IMailerServicePort {
  constructor(private readonly configService: ConfigService) {}

  public async sendEmailConfirmationMail(
    emailVerification: EmailVerification,
    user: User,
  ): Promise<void> {
    const resend = new Resend(this.configService.get('RESEND_API_KEY'));

    await resend.emails.send({
      from: this.configService.get('FROM_EMAIL'),
      // Podemos utilizar '!' nas variáveis a seguir pois, na inicialização do projeto, há uma verificação das variáveis de ambiente obrigatórias
      template: {
        id: this.configService.get('TEMPLATE_ID')!,
        variables: {
          API_BASE_URL: this.configService.get('TEMPLATE_ID')!,
          MAILER_ENDPOINT: this.configService.get('MAILER_ENDPOINT')!,
          USER_ID: user.getId().getValue(),
          VERIFICATION_TOKEN: emailVerification
            .getVerificationToken()
            .getValue(),
        },
      },
      to: user.getEmail().getValue(),
    });
  }
}
