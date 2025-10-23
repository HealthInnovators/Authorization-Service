import type { Context, Next } from 'hono';

export const errorMiddleware = async (c: Context, next: Next) => {
  try {
    await next();
  } catch (e: any) {
    c.status(500);
    return c.json({ error: e?.message || 'internal_error' });
  }
};
