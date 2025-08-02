import { IKeyBoardViewModelProps } from './keyboard.types';

function useKeyBoardViewModel({ onKeyPress }: IKeyBoardViewModelProps) {
  const keyboardKeysRows = [
    ['Q', 'W', 'E', 'R', 'T', 'Y', 'U', 'I', 'O', 'P'],
    ['A', 'S', 'D', 'F', 'G', 'H', 'J', 'K', 'L'],
    ['ENTER', 'Z', 'X', 'C', 'V', 'B', 'N', 'M', 'BACK'],
  ];

  const isSpecialKey = (key: string = '') => {
    return key.length > 1;
  };

  return {
    keyboardKeysRows,
    onKeyPress,
    isSpecialKey,
  };
}

export { useKeyBoardViewModel };
