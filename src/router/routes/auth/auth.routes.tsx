import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { SignInViewModel } from '../../../screens/sign-in/sign-in.view-model';

const AuthStack = createNativeStackNavigator();

export const AuthNavigation = () => (
  <AuthStack.Navigator
    screenOptions={{
      headerShown: false,
    }}
  >
    <AuthStack.Screen name="SignIn" component={SignInViewModel} />
  </AuthStack.Navigator>
);
