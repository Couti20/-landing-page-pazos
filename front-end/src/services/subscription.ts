import type { AuthUser } from '../types/auth';

const NON_PAYING_PLAN = 'light';

export function isNonPayingUser(user?: AuthUser | null): boolean {
  if (!user || user.isAdmin) return false;
  return (user.plan ?? NON_PAYING_PLAN) === NON_PAYING_PLAN || Boolean(user.usuarioTeste);
}
