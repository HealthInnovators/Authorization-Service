import { SignJWT, jwtVerify } from 'jose';

const secret = new TextEncoder().encode(process.env.JWT_SECRET || 'dev-secret-change');

export const issueTokens = async (claims: { sub: string; role: string; email?: string }) => {
  const now = Math.floor(Date.now() / 1000);
  const access = await new SignJWT({ role: claims.role, email: claims.email })
    .setProtectedHeader({ alg: 'HS256' })
    .setSubject(claims.sub)
    .setIssuedAt(now)
    .setExpirationTime('15m')
    .sign(secret);
  const refresh = await new SignJWT({ type: 'refresh' })
    .setProtectedHeader({ alg: 'HS256' })
    .setSubject(claims.sub)
    .setIssuedAt(now)
    .setExpirationTime('7d')
    .sign(secret);
  return { accessToken: access, refreshToken: refresh, tokenType: 'Bearer', expiresIn: 900 };
};

export const verifyToken = async (token: string) => {
  const { payload } = await jwtVerify(token, secret);
  return payload;
};
