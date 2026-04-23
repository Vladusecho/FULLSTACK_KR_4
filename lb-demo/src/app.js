import express from 'express';

export const createApp = (serverName, port) => {
  const app = express();
  let requestCount = 0;

  app.get('/', (_req, res) => {
    requestCount += 1;
    res.json({
      server: serverName,
      port,
      requestCount,
      timestamp: Math.floor(Date.now() / 1000),
    });
  });

  app.get('/status', (_req, res) => {
    res.json({ status: 'ok', server: serverName, port });
  });

  return app;
};
