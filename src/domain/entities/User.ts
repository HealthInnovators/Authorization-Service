export type UserRole = 'patient' | 'doctor' | 'admin';

export interface User {
  id: string;
  fullName: string;
  email: string;
  role: UserRole;
  abdmId?: string;
  abhaNumber?: string;
  verified: boolean;
}
