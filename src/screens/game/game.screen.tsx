import React from 'react';
import useGameViewModel from './game.view-model';
import { GameView } from './game.view';

function GameScreen() {
  const logic = useGameViewModel();

  return <GameView {...logic} />;
}

export default GameScreen;
