import {
  CanActivate,
  ExecutionContext,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import type { Request } from 'express';
import {
  FirebaseAuthService,
  INVALID_AUTH_TOKEN_MESSAGE,
} from './firebase-auth.service';

@Injectable()
export class FirebaseAuthGuard implements CanActivate {
  constructor(private readonly firebaseAuthService: FirebaseAuthService) {}

  async canActivate(context: ExecutionContext): Promise<boolean> {
    const request = context.switchToHttp().getRequest<Request>();
    const authorization = request.headers.authorization;

    if (typeof authorization !== 'string') {
      throw new UnauthorizedException(INVALID_AUTH_TOKEN_MESSAGE);
    }

    const match = /^Bearer ([^\s]+)$/i.exec(authorization);
    if (!match) {
      throw new UnauthorizedException(INVALID_AUTH_TOKEN_MESSAGE);
    }

    const idToken = match[1];
    request.user = await this.firebaseAuthService.verifyIdToken(idToken);
    return true;
  }
}
