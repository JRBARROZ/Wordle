import { UserData } from '../../screens/game/game.type';
import {
  AuthProviderOptions,
  FirebaseAuthProviderSingleton,
  IFirebaseAuthProvider,
} from '../../infra/providers/auth/firebase-auth.provider';

export interface ISignInService {
  exec: (provider: AuthProviderOptions) => Promise<UserData>;
}

class SignInService implements ISignInService {
  constructor(private firebaseAuthProvider: IFirebaseAuthProvider) {}
  async exec(provider: AuthProviderOptions) {
    const data = await this.firebaseAuthProvider.authenticate(provider);

    return data;
  }
}

export const SignInServiceSingleton = new SignInService(
  FirebaseAuthProviderSingleton,
);
