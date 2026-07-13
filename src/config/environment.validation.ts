import { readFileSync, statSync } from 'node:fs';
import { resolve } from 'node:path';

interface ServiceAccountFile {
  type?: unknown;
  project_id?: unknown;
  private_key?: unknown;
  client_email?: unknown;
}

function requireNonEmptyString(
  config: Record<string, unknown>,
  variableName: string,
): string {
  const value = config[variableName];

  if (typeof value !== 'string' || value.trim() === '') {
    throw new Error(`La variable ${variableName} es obligatoria`);
  }

  return value.trim();
}

function validateCredentialsFile(credentialsPath: string): void {
  let fileContents: string;

  try {
    if (!statSync(credentialsPath).isFile()) {
      throw new Error('La ruta no apunta a un archivo');
    }
    fileContents = readFileSync(credentialsPath, 'utf8');
  } catch (error: unknown) {
    const detail = error instanceof Error ? error.message : 'Error desconocido';
    throw new Error(
      `GOOGLE_APPLICATION_CREDENTIALS no apunta a un archivo accesible: ${detail}`,
    );
  }

  let serviceAccount: ServiceAccountFile;
  try {
    serviceAccount = JSON.parse(fileContents) as ServiceAccountFile;
  } catch {
    throw new Error('GOOGLE_APPLICATION_CREDENTIALS contiene un JSON inválido');
  }

  const isServiceAccount =
    serviceAccount.type === 'service_account' &&
    typeof serviceAccount.project_id === 'string' &&
    serviceAccount.project_id.length > 0 &&
    typeof serviceAccount.private_key === 'string' &&
    serviceAccount.private_key.length > 0 &&
    typeof serviceAccount.client_email === 'string' &&
    serviceAccount.client_email.length > 0;

  if (!isServiceAccount) {
    throw new Error(
      'GOOGLE_APPLICATION_CREDENTIALS no contiene una cuenta de servicio válida',
    );
  }
}

export function validateEnvironment(
  config: Record<string, unknown>,
): Record<string, unknown> {
  const nodeEnv = requireNonEmptyString(config, 'NODE_ENV');
  const configuredPort = requireNonEmptyString(config, 'PORT');
  const port = Number(configuredPort);

  if (!Number.isInteger(port) || port < 1 || port > 65_535) {
    throw new Error('La variable PORT debe ser un puerto válido');
  }

  const configuredCredentialsPath = requireNonEmptyString(
    config,
    'GOOGLE_APPLICATION_CREDENTIALS',
  );
  const credentialsPath = resolve(process.cwd(), configuredCredentialsPath);

  validateCredentialsFile(credentialsPath);
  process.env.GOOGLE_APPLICATION_CREDENTIALS = credentialsPath;

  return {
    ...config,
    NODE_ENV: nodeEnv,
    PORT: port,
    GOOGLE_APPLICATION_CREDENTIALS: credentialsPath,
  };
}
