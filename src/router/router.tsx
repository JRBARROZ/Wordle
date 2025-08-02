import { NavigationContainer } from '@react-navigation/native';
import React from 'react';
import { MainStackNavigation } from './routes/main/main.routes';

function Router() {
  return (
    <NavigationContainer>
      {/* <AuthNavigation /> */}
      <MainStackNavigation />
    </NavigationContainer>
  );
}

export default Router;
