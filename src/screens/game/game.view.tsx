import React from 'react';
import { IGameView, TilesList } from './game.types';
import Screen from '../../components/screen/screen';
import KeyBoard from './components/keyboard/keyboard';
import { Dimensions, FlatList, ListRenderItem, StyleSheet, View } from 'react-native';
import { Tile } from './components/tile/tile';
import Animated, { useSharedValue, withRepeat, withSequence, withSpring, withTiming } from 'react-native-reanimated';
import { useStore } from 'zustand';
import { gameStore } from './game.store';

function GameView({ tilesList, onKeyPress, tiles }: IGameView) {
  const translateX = useSharedValue(0)
  const { animation: {
    rowNumber,
    type
  } } = useStore(gameStore)



  const renderItem: ListRenderItem<TilesList> = ({ item: {
    state,
    value
  }, index }) => {
    const currentLine = Math.ceil((index + 1) / 5)

    if (currentLine === rowNumber && type === "VIBRATE") {
      translateX.value = withSequence(
        withTiming(-10, { duration: 100 / 2 }),
        withRepeat(withTiming(10, { duration: 100 }), 5, true),
        withTiming(0, { duration: 100 / 2 })
      );
    }

    if (currentLine === rowNumber && type === "VIBRATE") {
      //TODO: add animation of completed
    }

    return <Animated.View style={{
      transform: [{
        translateX: currentLine === rowNumber ? translateX : 0
      }],

    }}>
      <Tile key={index} state={state}>
        {value}
      </Tile>
    </Animated.View>
  }

  return (
    <Screen>
      <View style={$style.screenContainer}>
        <FlatList style={{
          maxHeight: Dimensions.get("screen").height * 0.5 + 10,
          paddingVertical: 10,
        }} numColumns={5} columnWrapperStyle={{
          gap: 10

        }} contentContainerStyle={$style.container} data={tilesList} renderItem={renderItem} />
        <KeyBoard onKeyPress={onKeyPress} tiles={tiles} />
      </View>
    </Screen>
  );
}

const $style = StyleSheet.create({
  container: {
    gap: 10,
    alignItems: "center"
  },
  screenContainer: {
    justifyContent: 'center',
    gap: 20,
    flex: 1,
  },
});

export { GameView };
