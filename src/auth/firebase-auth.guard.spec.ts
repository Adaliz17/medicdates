import { ExecutionContext, UnauthorizedException } from '@nestjs/common';
import { DecodedIdToken } from 'firebase-admin/auth';
import { Request } from 'express';
import { FirebaseAuthGuard } from './firebase-auth.guard';
import {
  FirebaseAuthService,
  INVALID_AUTH_TOKEN_MESSAGE,
} from './firebase-auth.service';

jest.mock('firebase-admin/auth', () => ({
  getAuth: jest.fn(),
}));

describe('FirebaseAuthGuard', () => {
  const verifyIdToken = jest.fn() as jest.MockedFunction<
    FirebaseAuthService['verifyIdToken']
  >;
  const firebaseAuthService = { verifyIdToken } as FirebaseAuthService;
  let guard: FirebaseAuthGuard;

  function createContext(authorization?: string): {
    context: ExecutionContext;
    request: Request;
  } {
    const request = {
      headers: authorization === undefined ? {} : { authorization },
    } as Request;
    const context = {
      switchToHttp: () => ({
        getRequest: () => request,
      }),
    } as ExecutionContext;

    return { context, request };
  }

  beforeEach(() => {
    jest.clearAllMocks();
    guard = new FirebaseAuthGuard(firebaseAuthService);
  });

  it('rechaza un header ausente', async () => {
    const { context } = createContext();

    await expect(guard.canActivate(context)).rejects.toEqual(
      new UnauthorizedException(INVALID_AUTH_TOKEN_MESSAGE),
    );
  });

  it('rechaza un esquema diferente de Bearer', async () => {
    const { context } = createContext('Basic credentials');

    await expect(guard.canActivate(context)).rejects.toBeInstanceOf(
      UnauthorizedException,
    );
  });

  it('rechaza Bearer sin token', async () => {
    const { context } = createContext('Bearer');

    await expect(guard.canActivate(context)).rejects.toBeInstanceOf(
      UnauthorizedException,
    );
  });

  it('rechaza un token inválido', async () => {
    const { context } = createContext('Bearer invalid-token');
    verifyIdToken.mockRejectedValue(
      new UnauthorizedException(INVALID_AUTH_TOKEN_MESSAGE),
    );

    await expect(guard.canActivate(context)).rejects.toBeInstanceOf(
      UnauthorizedException,
    );
  });

  it('asigna request.user y permite continuar con un token válido', async () => {
    const decodedToken = { uid: 'firebase-user-uid' } as DecodedIdToken;
    const { context, request } = createContext('Bearer valid-token');
    verifyIdToken.mockResolvedValue(decodedToken);

    await expect(guard.canActivate(context)).resolves.toBe(true);
    expect(verifyIdToken).toHaveBeenCalledWith('valid-token');
    expect(request.user).toBe(decodedToken);
  });
});
