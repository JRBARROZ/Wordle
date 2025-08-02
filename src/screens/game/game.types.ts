import useGameViewModel from './game.view-model';

export type TilesListState = 'WRONG' | 'CORRECT' | 'WRONG_PLACE';

export interface IGameView extends ReturnType<typeof useGameViewModel> {}

export interface IGameModel {
  getTodayWordleWordObject: () => Promise<string>;
}

export type TilesList = {
  state: TilesListState | null;
  value: string;
};

export enum SpecialKeysEnum {
  ENTER = 'ENTER',
  BACK = 'BACK',
}

export interface ITileProps {
  children: string;
  state: TilesListState;
}
