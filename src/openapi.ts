import { OpenAPIHono, createRoute, z } from '@hono/zod-openapi';

export const openapiApp = () => {
  const app = new OpenAPIHono();

  app.openapi(
    createRoute({
      method: 'post',
      path: '/auth/login',
      request: {
        body: {
          content: {
            'application/json': {
              schema: z.object({
                email: z.string().email().optional(),
                password: z.string().optional(),
                provider: z.enum(['password', 'google', 'abdm']).optional()
              })
            }
          }
        }
      },
      responses: {
        200: {
          description: 'Login success',
          content: {
            'application/json': {
              schema: z.object({
                tokens: z.object({ accessToken: z.string(), refreshToken: z.string(), tokenType: z.string(), expiresIn: z.number() }),
                user: z.any()
              })
            }
          }
        }
      }
    }),
    (c) => c.text('ok')
  );

  app.doc('/openapi.json', {
    openapi: '3.1.0',
    info: { title: 'Authorization Service', version: '0.1.0' }
  });

  return app;
};
