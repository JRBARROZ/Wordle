import { GoogleSignin, User } from '@react-native-google-signin/google-signin';

export interface IGoogleSignInProvider {
  configure: () => void;
  getToken(): Promise<User['idToken']>;
}

export class GoogleSignInProvider implements IGoogleSignInProvider {
  configure() {
    GoogleSignin.configure({
      webClientId:
        '992104112611-j4366mnms88csb9q7pjeb0npktn19p3j.apps.googleusercontent.com',
    });
  }
  async getToken(): Promise<User['idToken']> {
    const { data: googleSignTokenPayload } = await GoogleSignin.signIn();

    if (!googleSignTokenPayload?.idToken) {
      return null;
    }

    return googleSignTokenPayload?.idToken;
  }
}

export const GoogleSignInProviderSingleton = new GoogleSignInProvider();
