import { createContext, ReactNode } from 'react';
import { IGoogleSignInProvider } from '../infra/providers/auth/google-sign-in.provider';

interface IGlobalContextProviderProps {
  children: ReactNode;
  googleSignInProvider: IGoogleSignInProvider;
}

export const GlobalContext = createContext(null);

export const GlobalContextProvider = ({
  children,
}: IGlobalContextProviderProps) => {
  return <GlobalContext value={null}>{children}</GlobalContext>;
};
