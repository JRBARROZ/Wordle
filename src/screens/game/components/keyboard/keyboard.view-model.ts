import { IKeyBoardViewModelProps } from './keyboard.types';

function useKeyBoardViewModel({ onKeyPress, tiles }: IKeyBoardViewModelProps) {
  const keyboardKeysRows = [
    ['Q', 'W', 'E', 'R', 'T', 'Y', 'U', 'I', 'O', 'P'],
    ['A', 'S', 'D', 'F', 'G', 'H', 'J', 'K', 'L'],
    ['ENTER', 'Z', 'X', 'C', 'V', 'B', 'N', 'M', 'BACK'],
  ];

  const isSpecialKey = (key: string = '') => {
    return key.length > 1;
  };

  const addKeyCustomColor = (key: string) => {
    const keyOnTiles = tiles.find((tile) => tile.value === key && tile.state)

    if (keyOnTiles) {
      if (keyOnTiles.state === "CORRECT") {
        return "correct"
      }

      if (keyOnTiles.state === "WRONG_PLACE") {
        return "absent"
      }

      return "wrong"
    }

    return null
  }

  return {
    keyboardKeysRows,
    onKeyPress,
    isSpecialKey,
    tiles,
    addKeyCustomColor
  };
}

export { useKeyBoardViewModel };
