 import type { Context } from 'hono';
 import { issueTokens } from '../../infrastructure/security/jwt';
import { InMemoryUserRepo } from '../../infrastructure/repositories/InMemoryUserRepo';
import { mapToFhir } from '../../infrastructure/mapper/fhirMapper';
import { z } from 'zod';

const userRepo = new InMemoryUserRepo();

const LoginSchema = z.object({
  email: z.string().email().optional(),
  password: z.string().min(6).optional(),
  provider: z.enum(['password', 'google', 'abdm']).default('password'),
  mobile: z.string().optional(),
  otp: z.string().optional()
});

export const authController = () => {
  return {
    login: async (c: Context) => {
      const body = await c.req.json().catch(() => ({}));
      const parsed = LoginSchema.safeParse(body);
      if (!parsed.success) return c.json({ error: 'invalid request' }, 400);

      // Minimal mock auth for now
      const { email = 'demo@demo.test', provider } = parsed.data;
      let user = await userRepo.findByEmail(email);
      if (!user) {
        user = await userRepo.create({
          email,
          fullName: 'Demo User',
          role: 'patient',
          verified: true
        });
      }

      const tokens = await issueTokens({ sub: user.id, role: user.role, email: user.email });
      const fhir = mapToFhir(user);
      return c.json({ tokens, user: fhir, provider });
    },
    signup: async (c: Context) => {
      const body = await c.req.json().catch(() => ({}));
      const email: string = body.email || `user${Date.now()}@example.com`;
      const fullName: string = body.fullName || 'New User';
      const role = body.role ?? 'patient';
      const user = await userRepo.create({ email, fullName, role, verified: false });
      return c.json({ user: mapToFhir(user) }, 201);
    },
    otpInitiate: async (c: Context) => {
      // Placeholder for ABDM OTP initiate
      const body = await c.req.json().catch(() => ({}));
      const mobile = body.mobile;
      if (!mobile) return c.json({ error: 'mobile required' }, 400);
      return c.json({ txnId: 'mock-txn-id', message: 'OTP sent' });
    },
    otpVerify: async (c: Context) => {
      const body = await c.req.json().catch(() => ({}));
      if (!body.txnId || !body.otp) return c.json({ error: 'txnId and otp required' }, 400);
      const email = `abdm_${body.txnId}@example.com`;
      let user = await userRepo.findByEmail(email);
      if (!user) user = await userRepo.create({ email, fullName: 'ABDM User', role: 'patient', verified: true });
      const tokens = await issueTokens({ sub: user.id, role: user.role, email: user.email });
      return c.json({ tokens, user: mapToFhir(user), method: 'abdm-otp' });
    },
    refresh: async (c: Context) => {
      const body = await c.req.json().catch(() => ({}));
      const refresh = body.refreshToken as string | undefined;
      if (!refresh) return c.json({ error: 'refreshToken required' }, 400);
      // For mock, just issue new tokens
      const claims = { sub: body.sub || 'unknown', role: body.role || 'patient' };
      const tokens = await issueTokens(claims as any);
      return c.json({ tokens });
    },
    logout: async (c: Context) => {
      return c.json({ success: true });
    },
    session: async (c: Context) => {
      return c.json({ active: true });
    },
    roles: async (c: Context) => {
      return c.json({ roles: ['patient', 'doctor', 'admin'] });
    }
  };
};
