import { SafeAreaProvider } from 'react-native-safe-area-context';

import Router from './router/router';
import { GlobalContextProvider } from './context/global.context';
import { GoogleSignInProviderSingleton } from './infra/providers/auth/google-sign-in.provider';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'

const queryClient = new QueryClient()

function App() {
  return (
    <SafeAreaProvider>
      <QueryClientProvider client={queryClient}>
        <GlobalContextProvider
          googleSignInProvider={GoogleSignInProviderSingleton}
        >
          <Router />
        </GlobalContextProvider>
      </QueryClientProvider>
    </SafeAreaProvider>
  );
}

export default App;
