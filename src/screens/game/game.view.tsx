import React from 'react';
import { IGameView } from './game.types';
import Screen from '../../components/screen/screen';
import KeyBoard from './components/keyboard/keyboard';
import { StyleSheet, View } from 'react-native';
import { Tile } from './components/tile/tile';

function GameView({ tilesList, onKeyPress }: IGameView) {
  return (
    <Screen>
      <View style={$style.screenContainer}>
        <View style={$style.container}>
          {tilesList.map((tile, key) => (
            <Tile key={key} state={tile.state}>
              {tile.value}
            </Tile>
          ))}
        </View>
        <KeyBoard onKeyPress={onKeyPress} />
      </View>
    </Screen>
  );
}
const $style = StyleSheet.create({
  container: {
    flexDirection: 'row',
    justifyContent: 'center',
    flexWrap: 'wrap',
    gap: 10,
  },
  screenContainer: {
    justifyContent: 'center',
    gap: 20,
    flex: 1,
  },
});
export { GameView };
