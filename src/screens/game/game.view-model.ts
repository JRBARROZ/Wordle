import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { TilesList } from './game.types';
import { useQuery } from '@tanstack/react-query'
import { gameKeys } from './game.queries';
import { GameModelSingleTon } from './game.model';
import { useStore } from 'zustand';
import { gameStore } from './game.store';

const MAX_ALLOWED_KEY_PRESS = 5;

type GameState = {
  win: boolean;
  lost: boolean;
  animationConfig: {
    rowToAnimate: number | null;
    animationType: "FLIP" | "VIBRATE" | null
  }
}

export const getRow = (position: number) => {
  return Math.ceil(position / 5)
}

function useGameViewModel() {
  const [keyPressed, setKeyPressed] = useState<string | null>(null);
  const [tilesList, setTilesList] = useState<TilesList[]>([]);
  const [solution, setSolution] = useState<string>('');

  const {
    setRowToAnimate,
    resetAnimation,
  } = useStore(gameStore)

  const [gameState, setGameState] = useState<GameState>({
    win: false,
    lost: false,
    animationConfig: {
      rowToAnimate: null,
      animationType: null
    }
  });

  const isFirstRender = useRef<boolean>(true);

  const keyBoardPressesQuantity = useRef<number>(0);

  const solutionQuery = useQuery({
    queryKey: [gameKeys.word],
    queryFn: () => GameModelSingleTon.getTodayWordleWordObject(),
    staleTime: 1000 * 60 * 60 * 18 // 18 hours
  })

  useEffect(() => {
    if (solutionQuery.data) {
      setSolution(solutionQuery.data.solution.toUpperCase())
    }
  }, [solutionQuery.data])

  const initialTiles: TilesList[] = useMemo(() => {
    const tiles = [];
    for (let i = 0; i < 30; i++) {
      tiles.push({
        state: null,
        value: '',
      });
    }
    return tiles;
  }, []);

  const validateTiles = useCallback(() => {
    let lastIndexFilled = 0
    const listAnswered = tilesList.filter(tile => tile.value).slice(-5);
    const resolvedTiles = tilesList.filter(tile => tile.state !== null).length;

    const listAnsweredWithoutState = tilesList.filter((tile, index) => {
      if (tile.state === null && tile.value) {
        lastIndexFilled = index
        return tile
      }
    }).slice(-5)

    if (listAnsweredWithoutState.length < 5) {

      const rowToAnimate = getRow(lastIndexFilled + 1)

      setRowToAnimate({
        rowNumber: rowToAnimate,
        type: "VIBRATE"
      })

      return
    }

    const isWordOnWordList = true

    if (!isWordOnWordList) {
      //TODO: CTA not in word list
      return
    }

    setTilesList(currentTileList => {
      let newTileList = [...currentTileList];

      const indexesToAnimate: number[] = []

      newTileList = newTileList.map((tile, index) => {

        const quantityOfLettersOnSolutionEqualToCurrentLetter = solution
          .split('')
          .filter(value => value === tile.value).length;

        const quantityOfLettersEqualToCurrentLetterAlreadyMarked =
          listAnswered.filter(
            curr => curr.value === tile.value && curr.state !== null,
          ).length;


        const doesLetterBePartOfSolution = solution.includes(tile.value);

        if (tile.value && tile.state === null) {
          if (solution[index - resolvedTiles] === tile.value) {
            tile.state = 'CORRECT';
          }

          if (
            doesLetterBePartOfSolution &&
            solution[index - resolvedTiles] !== tile.value
          ) {
            tile.state = 'WRONG_PLACE';
          }

          if (
            quantityOfLettersEqualToCurrentLetterAlreadyMarked >=
            quantityOfLettersOnSolutionEqualToCurrentLetter ||
            !doesLetterBePartOfSolution
          ) {
            tile.state = 'WRONG';
          }

          indexesToAnimate.push(index)
        }

        return tile;
      });

      keyBoardPressesQuantity.current = 0;
      return newTileList;
    });
  }, [solution, tilesList]);

  const resetKeyPressed = () => {
    setKeyPressed(null);
  };

  const insertNewLetterOnTileList = (key: string) => {
    setTilesList(currentTileList => {
      const nextTyleEmptyIndex = currentTileList.findIndex(tile => !tile.value);

      if (nextTyleEmptyIndex !== -1) {
        let newTileList = [...currentTileList];
        newTileList[nextTyleEmptyIndex].value = key;
        keyBoardPressesQuantity.current += 1;

        return newTileList;
      }
      return currentTileList;
    });
  };

  const removeLastInputedLetter = () => {
    setTilesList(currentTileList => {
      let newTileList = [...currentTileList];

      newTileList = newTileList.map((tile, index) => {
        const nextTile = newTileList[index + 1];
        if (tile.value && !nextTile?.value && tile.state === null) {
          tile.value = '';
          keyBoardPressesQuantity.current -= 1;
        }
        return tile;
      });

      return newTileList;
    });
  };

  const onKeyPress = (key: string) => {
    setKeyPressed(key);
  };

  useEffect(() => {
    if (isFirstRender.current) {
      setTilesList(initialTiles);

      isFirstRender.current = false;

      return;
    }

    if (!keyPressed) {
      return;
    }

    if (!gameState.lost && !gameState.win) {
      if (keyPressed === 'ENTER') {
        validateTiles();
      } else if (keyPressed === 'BACK') {
        removeLastInputedLetter();
      } else if (keyBoardPressesQuantity.current < MAX_ALLOWED_KEY_PRESS) {
        insertNewLetterOnTileList(keyPressed);
      }
    }

    resetKeyPressed();
  }, [keyPressed, initialTiles, validateTiles, setGameState]);

  useEffect(() => {
    let tilesFilled = 0;

    if (tilesList.length) {
      const lastTiles = tilesList
        .filter(tile => {
          if (tile.value && tile.state !== null) {
            return tile;
          }
          tilesFilled += 1;
        })
        .slice(-5);

      const allTilesCorrect =
        lastTiles.length && lastTiles.every(tile => tile.state === 'CORRECT');

      if (allTilesCorrect) {
        setGameState((currGameState) => {
          return {
            ...currGameState,
            win: true,
            lost: false,
          }
        });
        return;
      }

      const lastTile = tilesList[tilesList.length - 1];

      if (lastTile.state && lastTile.value && !allTilesCorrect) {
        setGameState((currGameState) => {
          return {
            ...currGameState,
            win: false,
            lost: true,
          }
        });
      }
    }
  }, [tilesList]);

  return {
    tilesList,
    onKeyPress,
    gameState,
    tiles: tilesList
  };
}

export default useGameViewModel;
