const port = Number(process.env.PORT ?? 3000);
const nodeEnv = process.env.NODE_ENV ?? 'development';
const allowedEnvironments = ['development', 'test', 'production'];

if (!Number.isInteger(port) || port <= 0 || port > 65535) {
  throw new Error('Invalid port');
}

if (!allowedEnvironments.includes(nodeEnv)) {
  throw new Error('Invalid NODE_ENV');
}

export { port, nodeEnv };
