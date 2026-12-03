import { createContext, useContext, useMemo, type ReactNode } from 'react';

export type UserRole = 'client' | 'professional';
export interface SessionUser {
  id: string;
  name: string;
  role: UserRole;
}
interface AuthState {
  user: SessionUser | null;
  status: 'anonymous' | 'authenticated';
}

const AuthContext = createContext<AuthState>({ user: null, status: 'anonymous' });

/**
 * Ponto único de integração da autenticação.
 * TODO: conectar ao provedor de auth definido pelo projeto (ex.: Supabase Auth). Enquanto isso, todo visitante é anônimo.
 */
export function AuthProvider({ children }: { children: ReactNode }) {
  const value = useMemo<AuthState>(() => ({ user: null, status: 'anonymous' }), []);
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export const useAuth = () => useContext(AuthContext);
