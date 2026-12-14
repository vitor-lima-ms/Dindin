import { ConfigService } from '@nestjs/config';
import EmailVerification from '../../domain/entities/emailVerification.entity.js';
import { IMailerServicePort } from '../../app/ports/mailer.service.port.js';
import { Injectable } from '@nestjs/common';
import MailerServiceError from '../../app/errors/mailerService.error.js';
import { randomUUIDv7 } from 'node:crypto';
import { setTimeout } from 'node:timers/promises';
import User from '../../../user/domain/entities/user.entity.js';
import { CreateEmailOptions, ErrorResponse, Resend } from 'resend';

@Injectable()
export default class ResendMailerService implements IMailerServicePort {
  constructor(private readonly configService: ConfigService) {}

  public async sendEmailConfirmationMail(
    emailVerification: EmailVerification,
    user: User,
  ): Promise<void> {
    const resend = new Resend(this.configService.get('RESEND_API_KEY'));
    const emailOptions: CreateEmailOptions = {
      from: this.configService.get('FROM_MAIL'),
      // Podemos utilizar '!' nas variáveis a seguir pois, na inicialização do projeto, há uma verificação das variáveis de ambiente obrigatórias, e elas estão entre estas
      template: {
        id: this.configService.get('TEMPLATE_ID')!,
        variables: {
          FRONTEND_BASE_URL: this.configService.get('FRONTEND_BASE_URL')!,
          MAILER_ENDPOINT: this.configService.get('MAILER_ENDPOINT')!,
          USER_ID: emailVerification.getUserId().getValue(),
          VERIFICATION_TOKEN: emailVerification
            .getVerificationToken()
            .getValue(),
        },
      },
      to: user.getEmail().getValue(),
    };
    const idempotencyKey = randomUUIDv7();
    let { error } = await resend.emails.send(emailOptions, { idempotencyKey });
    const transientErrors: ErrorResponse['name'][] = [
      'application_error',
      'concurrent_idempotent_requests',
      'internal_server_error',
      'rate_limit_exceeded',
    ];
    if (error && !transientErrors.includes(error.name))
      throw new MailerServiceError(error);

    let retries = 0;
    while (error && transientErrors.includes(error.name) && retries < 3) {
      await setTimeout(1000 * 2 ** retries);

      const { error: retryError } = await resend.emails.send(emailOptions, {
        idempotencyKey,
      });
      error = retryError;
      retries++;
    }

    if (error) throw new MailerServiceError(error);
  }
}
