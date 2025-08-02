import React from 'react';
import { Dimensions, StyleSheet, Text, TouchableOpacity } from 'react-native';
import { IKeyProps } from '../keyboard.types';

const { width } = Dimensions.get('window');

const keySize = (width * 0.9) / 10 - 8;

function Key({ children, onKeyPress, isSpecialKey }: IKeyProps) {
  return (
    <TouchableOpacity
      activeOpacity={0.5}
      onPress={() => onKeyPress(children)}
      hitSlop={10}
      style={[$styles.container, isSpecialKey && $styles.specialText]}
    >
      <Text style={[$styles.text]}>{children}</Text>
    </TouchableOpacity>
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
    backgroundColor: '#696D6F',
    color: 'white',
  },
  absent: {
    backgroundColor: '#ffeb67ff',
    color: 'white',
  },
  correct: {
    backgroundColor: '#54c73fff',
    color: 'white',
  },
});

export { Key };
