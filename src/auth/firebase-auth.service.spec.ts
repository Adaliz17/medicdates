import { UnauthorizedException } from '@nestjs/common';
import { App as FirebaseApp } from 'firebase-admin/app';
import { Auth, DecodedIdToken, getAuth } from 'firebase-admin/auth';
import {
  FirebaseAuthService,
  INVALID_AUTH_TOKEN_MESSAGE,
} from './firebase-auth.service';

jest.mock('firebase-admin/auth', () => ({
  getAuth: jest.fn(),
}));

describe('FirebaseAuthService', () => {
  const firebaseApp = {} as FirebaseApp;
  const verifyIdToken = jest.fn() as jest.MockedFunction<Auth['verifyIdToken']>;
  const mockedGetAuth = jest.mocked(getAuth);
  let service: FirebaseAuthService;

  beforeEach(() => {
    jest.clearAllMocks();
    mockedGetAuth.mockReturnValue({ verifyIdToken } as unknown as Auth);
    service = new FirebaseAuthService(firebaseApp);
  });

  it('retorna el token decodificado y comprueba revocación', async () => {
    const decodedToken = { uid: 'firebase-user-uid' } as DecodedIdToken;
    verifyIdToken.mockResolvedValue(decodedToken);

    await expect(service.verifyIdToken('valid-token')).resolves.toBe(
      decodedToken,
    );
    expect(verifyIdToken).toHaveBeenCalledWith('valid-token', true);
  });

  it('convierte errores internos de Firebase en UnauthorizedException', async () => {
    verifyIdToken.mockRejectedValue(
      new Error('auth/id-token-revoked: internal detail'),
    );

    await expect(service.verifyIdToken('invalid-token')).rejects.toEqual(
      new UnauthorizedException(INVALID_AUTH_TOKEN_MESSAGE),
    );
  });

  it('no expone el error interno de Firebase', async () => {
    verifyIdToken.mockRejectedValue(new Error('sensitive Firebase detail'));

    try {
      await service.verifyIdToken('invalid-token');
      fail('Se esperaba UnauthorizedException');
    } catch (error: unknown) {
      expect(error).toBeInstanceOf(UnauthorizedException);
      expect((error as UnauthorizedException).message).toBe(
        INVALID_AUTH_TOKEN_MESSAGE,
      );
      expect((error as UnauthorizedException).message).not.toContain(
        'sensitive Firebase detail',
      );
    }
  });
});
