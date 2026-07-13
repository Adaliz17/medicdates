import { mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, relative, resolve } from 'node:path';
import { validateEnvironment } from './environment.validation';

describe('validateEnvironment', () => {
  const originalCredentialsPath = process.env.GOOGLE_APPLICATION_CREDENTIALS;
  let temporaryDirectory: string;
  let credentialsPath: string;

  beforeEach(() => {
    temporaryDirectory = mkdtempSync(join(tmpdir(), 'firebase-config-'));
    credentialsPath = join(temporaryDirectory, 'service-account.json');
    writeFileSync(
      credentialsPath,
      JSON.stringify({
        type: 'service_account',
        project_id: 'test-project',
        private_key: 'test-private-key',
        client_email: 'test@example.invalid',
      }),
    );
  });

  afterEach(() => {
    rmSync(temporaryDirectory, { recursive: true, force: true });
    if (originalCredentialsPath === undefined) {
      delete process.env.GOOGLE_APPLICATION_CREDENTIALS;
    } else {
      process.env.GOOGLE_APPLICATION_CREDENTIALS = originalCredentialsPath;
    }
  });

  it('acepta variables presentes y convierte PORT a número', () => {
    const result = validateEnvironment({
      NODE_ENV: 'test',
      PORT: '3100',
      GOOGLE_APPLICATION_CREDENTIALS: credentialsPath,
    });

    expect(result.NODE_ENV).toBe('test');
    expect(result.PORT).toBe(3100);
  });

  it('resuelve la ruta de credenciales a una ruta absoluta', () => {
    const relativePath = relative(process.cwd(), credentialsPath);
    const result = validateEnvironment({
      NODE_ENV: 'test',
      PORT: '3000',
      GOOGLE_APPLICATION_CREDENTIALS: relativePath,
    });

    expect(result.GOOGLE_APPLICATION_CREDENTIALS).toBe(
      resolve(process.cwd(), relativePath),
    );
    expect(process.env.GOOGLE_APPLICATION_CREDENTIALS).toBe(
      resolve(process.cwd(), relativePath),
    );
  });

  it('produce un error claro cuando el archivo no existe', () => {
    expect(() =>
      validateEnvironment({
        NODE_ENV: 'test',
        PORT: '3000',
        GOOGLE_APPLICATION_CREDENTIALS: join(
          temporaryDirectory,
          'missing.json',
        ),
      }),
    ).toThrow(
      'GOOGLE_APPLICATION_CREDENTIALS no apunta a un archivo accesible',
    );
  });
});
