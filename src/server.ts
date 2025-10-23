import { Hono } from 'hono';
import { logger } from 'hono/logger';
import { cors } from 'hono/cors';
import { prettyJSON } from 'hono/pretty-json';
import { authRouter } from './api/routes/auth.routes';
import { openapiApp } from './openapi';

export const createServer = () => {
  const app = new Hono();

  app.use('*', logger());
  app.use('*', cors());
  app.use('*', prettyJSON());

  app.route('/auth', authRouter());

  // OpenAPI docs
  app.route('/', openapiApp());

  app.get('/health', (c) => c.json({ status: 'ok', service: 'auth-service' }));

  return app;
};
