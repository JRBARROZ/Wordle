import { TilesList } from '../../game.types';
import { useKeyBoardViewModel } from './keyboard.view-model';

interface IKeyBoardViewModelReturn
  extends ReturnType<typeof useKeyBoardViewModel> { }

export interface IKeyBoardViewModelProps {
  onKeyPress: (key: string) => void;
  tiles: TilesList[]
}

export interface IKeyboardViewProps extends IKeyBoardViewModelReturn {
  tiles: TilesList[]
}

export interface IKeyboardProps
  extends Pick<IKeyboardViewProps, 'onKeyPress'> {
  tiles: TilesList[]
}

export interface IKeyProps extends Pick<IKeyBoardViewModelProps, 'onKeyPress'> {
  children: string;
  isSpecialKey: boolean;
  customColor: (key: string) => "absent" | "wrong" |
    "correct" | null;
}