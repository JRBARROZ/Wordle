import {
  getAuth,
  GoogleAuthProvider,
  signInWithCredential,
} from '@react-native-firebase/auth';
import { UserData } from '../../../screens/game/game.type';
import {
  GoogleSignInProviderSingleton,
  IGoogleSignInProvider,
} from './google-sign-in.provider';

export enum AuthProviderOptions {
  GOOGLE = 'GOOGLE',
  APPLE = 'APPLE',
}

export interface IFirebaseAuthProvider {
  authenticate(authType: AuthProviderOptions): Promise<UserData>;
}

class FirebaseAuthProvider implements IFirebaseAuthProvider {
  constructor(private googleSignInProviderSingleton: IGoogleSignInProvider) {}
  
  async authenticate(authType: AuthProviderOptions) {
    const authOptions: Record<AuthProviderOptions, () => Promise<any>> = {
      GOOGLE: async () => {
        const token = await this.googleSignInProviderSingleton.getToken();
        return GoogleAuthProvider.credential(token);
      },
      APPLE: async () => {},
    };

    const authCredential = await authOptions[authType]();

    const {
      user: { email, photoURL, uid },
    } = await signInWithCredential(getAuth(), authCredential);

    return {
      email,
      photoURL,
      uid,
    };
  }
}

export const FirebaseAuthProviderSingleton = new FirebaseAuthProvider(
  GoogleSignInProviderSingleton,
);
