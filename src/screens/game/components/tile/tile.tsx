import React from 'react';
import {
  Dimensions,
  StyleSheet,
  Text,
  TextStyle,
  View,
  ViewStyle,
} from 'react-native';
import { ITileProps } from '../../game.types';

const tileWidth = (Dimensions.get('screen').width * 0.8) / 5;

type TileStyle = Record<
  ITileProps['state'],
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

  return (
    <View
      style={[$styles.container, tileStyle[state] && tileStyle[state].view]}
    >
      <Text
        style={[$styles.tileText, tileStyle[state] && tileStyle[state].text]}
      >
        {children}
      </Text>
    </View>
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
