import { ConfigService } from '@nestjs/config';
import { Injectable } from '@nestjs/common';
import InternalError from '../../../shared/errors/internal.error.js';
import { JwtService } from '@nestjs/jwt';
import { SignOutput } from '../app/ports/auth.service.port.js';
import UnauthorizedError from '../app/errors/unauthorized.error.js';
import User from '../../user/domain/entities/user.entity.js';
import {
  IAuthServicePort,
  VerifyOutput,
} from '../app/ports/auth.service.port.js';
import { JsonWebTokenError, TokenExpiredError } from '@nestjs/jwt';

@Injectable()
export default class AuthService implements IAuthServicePort {
  constructor(
    private readonly configService: ConfigService,
    private readonly jwtService: JwtService,
  ) {}

  public sign(user: User): SignOutput {
    const accessToken = this.jwtService.sign({
      email: user.getEmail().getValue(),
      firstName: user.getFirstName().getValue(),
      lastName: user.getLastName().getValue(),
      sub: user.getId().getValue(),
    });

    return new SignOutput(accessToken);
  }

  public verify(token: string): VerifyOutput {
    try {
      const verifiedAndDecoded = this.jwtService.verify(token, {
        secret: this.configService.get('JWT_SECRET'),
      });

      return new VerifyOutput(
        verifiedAndDecoded.email,
        verifiedAndDecoded.firstName,
        verifiedAndDecoded.lastName,
        verifiedAndDecoded.sub,
      );
    } catch (error) {
      if (
        error instanceof JsonWebTokenError
        || error instanceof TokenExpiredError
      )
        throw new UnauthorizedError();

      throw new InternalError(error);
    }
  }
}
