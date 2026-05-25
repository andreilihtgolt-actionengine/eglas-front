import type { Role } from '../types/auth';

export const ROLE_HOME: Record<Role, string> = {
  SUPER_ADMIN: '/super-admin',
  ADMIN: '/admin',
  USER: '/user',
};

export function getRoleHome(role: Role): string {
  return ROLE_HOME[role];
}
