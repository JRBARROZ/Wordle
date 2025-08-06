import { useStore } from 'zustand';
import { IKeyboardProps } from './keyboard.types';
import { KeyBoardView } from './keyboard.view';
import { useKeyBoardViewModel } from './keyboard.view-model';

function KeyBoard(props: IKeyboardProps) {
  const viewModel = useKeyBoardViewModel(props);

  return <KeyBoardView {...viewModel} />;
}

export default KeyBoard;
