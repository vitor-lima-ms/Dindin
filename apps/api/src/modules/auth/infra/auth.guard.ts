import { FindUserByIdUC } from '../../user/app/useCases/findById.useCase.js';
import { IsPublic } from './isPublic.decorator.js';
import { Reflector } from '@nestjs/core';
import { Request } from 'express';
import UnauthorizedError from '../app/errors/unauthorized.error.js';
import User from '../../user/domain/entities/user.entity.js';
import UserNotFoundError from '../../user/app/errors/userNotFound.error.js';
import {
  AUTH_SERVICE,
  IAuthServicePort,
} from '../app/ports/auth.service.port.js';
import {
  CanActivate,
  ExecutionContext,
  Inject,
  Injectable,
  InternalServerErrorException,
  NotFoundException,
  UnauthorizedException,
} from '@nestjs/common';

@Injectable()
export default class AuthGuard implements CanActivate {
  constructor(
    @Inject(AUTH_SERVICE)
    private readonly authService: IAuthServicePort,
    private readonly findUserByIdUC: FindUserByIdUC,
    private readonly reflector: Reflector,
  ) {}

  public async canActivate(context: ExecutionContext): Promise<boolean> {
    interface IReqUser {
      readonly email: string;
      readonly firstName: string;
      readonly id: string;
      readonly lastName: string;
    }

    try {
      const isPublic = this.reflector.get(IsPublic, context.getHandler());
      if (isPublic) return true;

      const req = context.switchToHttp().getRequest<Request>();
      const authHeader = req.headers.authorization;
      if (!authHeader) throw new UnauthorizedException();
      const [type, token] = authHeader.split(' ');
      if (type.toLowerCase() !== 'bearer') throw new UnauthorizedException();
      const verifiedAndDecoded = this.authService.verify(token);
      if (!verifiedAndDecoded) throw new UnauthorizedException();
      const existingUser = await this.findUserByIdUC.execute(
        User.toFindById(verifiedAndDecoded.sub),
      );
      req.user = {
        email: existingUser.getEmail().getValue(),
        firstName: existingUser.getFirstName().getValue(),
        id: existingUser.getId().getValue(),
        lastName: existingUser.getLastName().getValue(),
      } satisfies IReqUser;
      return true;
    } catch (error) {
      if (error instanceof UnauthorizedException) throw error;

      if (error instanceof UnauthorizedError) throw new UnauthorizedException();

      if (error instanceof UserNotFoundError) throw new NotFoundException();

      throw new InternalServerErrorException(undefined, { cause: error });
    }
  }
}
