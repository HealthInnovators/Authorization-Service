import { randomUUID } from 'node:crypto';
import type { User } from '../../domain/entities/User';

export class InMemoryUserRepo {
  private users: Record<string, User> = {};

  async findByEmail(email: string) {
    return Object.values(this.users).find((u) => u.email === email) || null;
  }

  async create(partial: Partial<User>) {
    const user: User = {
      id: randomUUID(),
      email: partial.email || '',
      fullName: partial.fullName || '',
      role: (partial.role as any) || 'patient',
      verified: !!partial.verified
    };
    this.users[user.id] = user;
    return user;
  }
}
