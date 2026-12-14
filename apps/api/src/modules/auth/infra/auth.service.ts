import { ConfigService } from '@nestjs/config';
import { Injectable } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { SignOutput } from '../app/ports/auth.service.port.js';
import User from '../../user/domain/entities/user.entity.js';
import {
  IAuthServicePort,
  VerifyOutput,
} from '../app/ports/auth.service.port.js';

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

  public verify(token: string): VerifyOutput | null {
    const verifiedAndDecoded = this.jwtService.verify(token, {
      secret: this.configService.get('JWT_SECRET'),
    });
    if (!verifiedAndDecoded) return null;

    return new VerifyOutput(
      verifiedAndDecoded.email,
      verifiedAndDecoded.firstName,
      verifiedAndDecoded.lastName,
      verifiedAndDecoded.sub,
    );
  }
}
