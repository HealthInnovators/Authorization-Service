 import 'dotenv/config';
 import { serve } from '@hono/node-server';
 import { createServer } from './server';
 
 const port = Number(process.env.PORT || 4001);
 const app = createServer();
 
 console.log(`[auth-service] starting on :${port}`);
 
 // Start HTTP server (Node)
 serve({ fetch: app.fetch, port });
 
 export default app;
