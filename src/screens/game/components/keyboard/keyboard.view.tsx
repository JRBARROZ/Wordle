import React, { ReactElement } from 'react';
import { View, StyleSheet } from 'react-native';
import { Key } from './key/key';
import { IKeyboardViewProps } from './keyboard.types';

function KeyBoardView({
  onKeyPress,
  keyboardKeysRows,
  isSpecialKey,
  addKeyCustomColor

}: IKeyboardViewProps) {
  const renderRow = (row: string[], rowKey: number): ReactElement => {
    return (
      <View style={style.row} key={rowKey}>
        {row.map(key => (
          <Key
            key={key}
            onKeyPress={onKeyPress}
            isSpecialKey={isSpecialKey(key)}
            customColor={addKeyCustomColor}
          >
            {key}
          </Key>
        ))
        }
      </View >
    );
  };

  return (
    <View style={style.container}>
      {keyboardKeysRows.map((row, rowKey) => renderRow(row, rowKey))}
    </View>
  );
}

const style = StyleSheet.create({
  container: {
    gap: 8,
  },
  row: {
    gap: 8,
    flexDirection: 'row',
    justifyContent: 'center',
  },
});

export { KeyBoardView };
