import React from 'react';
import { Dimensions, StyleSheet, Text, TouchableOpacity } from 'react-native';
import { IKeyProps } from '../keyboard.types';
import { useAnimatedStyle, useSharedValue } from 'react-native-reanimated';

const { width } = Dimensions.get('window');

const keySize = (width * 0.9) / 10 - 8;

function Key({ children, onKeyPress, isSpecialKey, customColor }: IKeyProps) {

  const color = customColor && customColor(children)

  return (
    <TouchableOpacity
      activeOpacity={0.5}
      onPress={() => onKeyPress(children)}
      hitSlop={10}
      style={[$styles.container, isSpecialKey && $styles.specialText, {
        backgroundColor: color ? $styles[color]?.backgroundColor : '#CFD1D6'
      }]}
    >
      <Text style={[$styles.text, {
        color: color ? $styles[color]?.color : 'black',
      }]}>{children}</Text>
    </TouchableOpacity >
  );
}

const $styles = StyleSheet.create({
  container: {
    backgroundColor: '#CFD1D6',
    width: keySize,
    height: keySize * 2,
    justifyContent: 'center',
    borderRadius: 5,
  },
  text: {
    fontSize: 16,
    color: 'black',
    textAlign: 'center',
    fontWeight: 'bold',
  },
  specialText: {
    width: keySize * 2,
  },
  wrong: {
    backgroundColor: '#333334',
    color: 'white',
  },
  absent: {
    backgroundColor: '#AC953E',
    color: 'white',
  },
  correct: {
    backgroundColor: '#4A8249',
    color: 'white',
  },
});

export { Key };
