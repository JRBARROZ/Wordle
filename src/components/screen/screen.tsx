import React, { ReactNode } from 'react';
import { View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

type ScreenProps = {
  children: ReactNode;
  screenInsets?: boolean;
};

function Screen({ children, screenInsets = true }: ScreenProps) {
  const { top, bottom } = useSafeAreaInsets();

  const $viewStyle = screenInsets && {
    paddingTop: top,
    paddingHorizontal: 10,
    paddingBottom: bottom + 20,
    flex: 1,
  };

  return <View style={$viewStyle}>{children}</View>;
}

export default Screen;
