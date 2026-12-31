import process from 'node:process';

try {
  process.loadEnvFile(new URL('.env', import.meta.url));
} catch (error) {
  // The .env file is optional: on CI and Scalingo, variables come from the environment.
  if (error.code !== 'ENOENT') {
    throw error;
  }
}
