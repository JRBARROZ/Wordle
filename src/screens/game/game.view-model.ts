import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { TilesList } from './game.types';

const MAX_ALLOWED_KEY_PRESS = 5;

function useGameViewModel() {
  const [keyPressed, setKeyPressed] = useState<string | null>(null);
  const [tilesList, setTilesList] = useState<TilesList[]>([]);
  const [solution, setSolution] = useState<string>('BANJO');
  const [gameFinished, setGameFinished] = useState({
    win: false,
    lost: false,
  });

  const isFirstRender = useRef<boolean>(true);

  const keyBoardPressesQuantity = useRef<number>(0);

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
    const listAnswered = tilesList.filter(tile => tile.value).slice(-5);
    const resolvedTiles = tilesList.filter(tile => tile.state !== null).length;

    setTilesList(currentTileList => {
      let newTileList = [...currentTileList];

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

    const isMaxAllowedKeyPressReached =
      keyBoardPressesQuantity.current === MAX_ALLOWED_KEY_PRESS;

    if (!gameFinished.lost && !gameFinished.win) {
      if (keyPressed === 'ENTER') {
        if (isMaxAllowedKeyPressReached) {
          validateTiles();
        } else {
          // TODO: Pop-up not enough letters.
        }
      } else if (keyPressed === 'BACK') {
        removeLastInputedLetter();
      } else if (keyBoardPressesQuantity.current < MAX_ALLOWED_KEY_PRESS) {
        insertNewLetterOnTileList(keyPressed);
      }
    }

    resetKeyPressed();
  }, [keyPressed, initialTiles, validateTiles, gameFinished]);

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
        setGameFinished({
          win: true,
          lost: false,
        });
        return;
      }

      const lastTile = tilesList[tilesList.length - 1];

      if (lastTile.state && lastTile.value && !allTilesCorrect) {
        setGameFinished({
          win: false,
          lost: true,
        });
      }
    }
  }, [tilesList]);

  return {
    tilesList,
    onKeyPress,
  };
}

export default useGameViewModel;
