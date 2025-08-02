import { useKeyBoardViewModel } from './keyboard.view-model';

interface IKeyBoardViewModelReturn
  extends ReturnType<typeof useKeyBoardViewModel> {}

export interface IKeyBoardViewModelProps {
  onKeyPress: (key: string) => void;
}

export interface IKeyboardViewProps extends IKeyBoardViewModelReturn {}

export interface IKeyboardProps
  extends Pick<IKeyboardViewProps, 'onKeyPress'> {}

export interface IKeyProps extends Pick<IKeyBoardViewModelProps, 'onKeyPress'> {
  children: string;
  isSpecialKey: boolean;
}
