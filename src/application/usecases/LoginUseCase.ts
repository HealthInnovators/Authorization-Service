import type { User } from '../../domain/entities/User';
import { issueTokens } from '../../infrastructure/security/jwt';

export class LoginUseCase {
  async execute(user: User) {
    const tokens = await issueTokens({ sub: user.id, role: user.role, email: user.email });
    return tokens;
  }
}
