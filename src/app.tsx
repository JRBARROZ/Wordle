import { SafeAreaProvider } from 'react-native-safe-area-context';

import Router from './router/router';
import { GlobalContextProvider } from './context/global.context';
import { GoogleSignInProviderSingleton } from './infra/providers/auth/google-sign-in.provider';

function App() {
  return (
    <SafeAreaProvider>
      <GlobalContextProvider
        googleSignInProvider={GoogleSignInProviderSingleton}
      >
        <Router />
      </GlobalContextProvider>
    </SafeAreaProvider>
  );
}

export default App;
