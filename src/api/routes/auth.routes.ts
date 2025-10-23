import { Hono } from 'hono';
import { authController } from '../controllers/auth.controller';

export const authRouter = () => {
  const r = new Hono();
  const ctrl = authController();

  r.post('/login', ctrl.login);
  r.post('/signup', ctrl.signup);
  r.post('/otp/initiate', ctrl.otpInitiate);
  r.post('/otp/verify', ctrl.otpVerify);
  r.post('/refresh', ctrl.refresh);
  r.post('/logout', ctrl.logout);
  r.get('/session', ctrl.session);
  r.get('/roles', ctrl.roles);

  return r;
};
