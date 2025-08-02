import { createNativeStackNavigator } from '@react-navigation/native-stack';
import GameScreen from '../../../screens/game/game.screen';

const MainStack = createNativeStackNavigator();

export const MainStackNavigation = () => (
  <MainStack.Navigator
    screenOptions={{
      headerShown: false,
    }}
  >
    <MainStack.Screen name="Game" component={GameScreen} />
  </MainStack.Navigator>
);
