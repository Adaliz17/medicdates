import { Inject, Injectable, UnauthorizedException } from '@nestjs/common';
import type { App as FirebaseApp } from 'firebase-admin/app';
import { getAuth } from 'firebase-admin/auth';
import type { DecodedIdToken } from 'firebase-admin/auth';
import { FIREBASE_ADMIN } from '../firebase/firebase.constants';

export const INVALID_AUTH_TOKEN_MESSAGE =
  'El token de autenticación no es válido o ha expirado';

@Injectable()
export class FirebaseAuthService {
  constructor(
    @Inject(FIREBASE_ADMIN) private readonly firebaseApp: FirebaseApp,
  ) {}

  async verifyIdToken(idToken: string): Promise<DecodedIdToken> {
    try {
      return await getAuth(this.firebaseApp).verifyIdToken(idToken, true);
    } catch {
      throw new UnauthorizedException(INVALID_AUTH_TOKEN_MESSAGE);
    }
  }
}
