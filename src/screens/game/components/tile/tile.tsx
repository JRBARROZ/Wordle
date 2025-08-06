import React from 'react';
import {
  Dimensions,
  StyleSheet,
  Text,
  TextStyle,
  ViewStyle,
} from 'react-native';
import { ITileProps, TilesListState } from '../../game.types';
import Animated, { FadeIn, useAnimatedStyle, useSharedValue, withSequence, withSpring, withTiming } from 'react-native-reanimated';
import { runOnJS } from 'react-native-worklets';

const tileWidth = (Dimensions.get('screen').width * 0.8) / 5;

type TileStyle = Record<TilesListState,
  { text: TextStyle; view: ViewStyle }
>;

function Tile({ children, state }: ITileProps) {
  const tileStyle: TileStyle = {
    CORRECT: {
      text: {
        color: 'white',
      },
      view: {
        backgroundColor: '#4A8249',
        borderColor: '#4A8249',
      },
    },
    WRONG: {
      text: {
        color: 'white',
      },
      view: {
        backgroundColor: '#333334',
        borderColor: '#333334',
      },
    },
    WRONG_PLACE: {
      text: {
        color: 'white',
      },
      view: {
        backgroundColor: '#AC953E',
        borderColor: '#AC953E',
      },
    },
  };

  const size = useSharedValue(1)

  const newValueAnimation = useAnimatedStyle(() => ({
    transform: [{
      scale: size.value
    }],
  }));

  React.useEffect(() => {
    if (children) {
      size.value = withSequence(withTiming(1.1, {
        duration: 100
      }), withTiming(1, {
        duration: 100
      }))
    }
  }, [children])

  return (
    <Animated.View
      style={[$styles.container, state && tileStyle[state] && tileStyle[state].view, {
        borderWidth: children ? 3 : 2,
      }, newValueAnimation]}
    >
      <Animated.Text
        style={[$styles.tileText, state && tileStyle[state] && tileStyle[state].text]}
      >
        {children}
      </Animated.Text>
    </Animated.View>
  );
}

const $styles = StyleSheet.create({
  container: {
    width: tileWidth,
    borderWidth: 2,
    height: tileWidth,
    alignItems: 'center',
    justifyContent: 'center',
    borderColor: '#CFD1D6',
  },
  tileText: {
    fontSize: 20,
    fontWeight: 'bold',
  },
});

export { Tile };
