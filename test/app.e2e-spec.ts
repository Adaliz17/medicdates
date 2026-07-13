import { Test, TestingModule } from '@nestjs/testing';
import { INestApplication } from '@nestjs/common';
import request from 'supertest';
import { App } from 'supertest/types';
import { AppModule } from './../src/app.module';

jest.mock('../src/config/environment.validation', () => ({
  validateEnvironment: (
    config: Record<string, unknown>,
  ): Record<string, unknown> => ({
    ...config,
    NODE_ENV: 'test',
    PORT: 3000,
    GOOGLE_APPLICATION_CREDENTIALS: 'mocked-credentials.json',
  }),
}));

jest.mock('firebase-admin/app', () => ({
  applicationDefault: jest.fn(),
  getApps: jest.fn(() => [{}]),
  initializeApp: jest.fn(),
}));

jest.mock('firebase-admin/auth', () => ({
  getAuth: jest.fn(),
}));

describe('AppController (e2e)', () => {
  let app: INestApplication<App>;

  beforeEach(async () => {
    const moduleFixture: TestingModule = await Test.createTestingModule({
      imports: [AppModule],
    }).compile();

    app = moduleFixture.createNestApplication();
    await app.init();
  });

  it('/ (GET)', () => {
    return request(app.getHttpServer())
      .get('/')
      .expect(200)
      .expect('Hello World!');
  });

  it('/auth/me (GET) rejects a request without a Bearer token', () => {
    return request(app.getHttpServer()).get('/auth/me').expect(401);
  });
});
