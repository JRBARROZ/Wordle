import { IWordleService, WordleServiceSingleton } from '../../services/wordle/wordle.service';
import { IGameModel } from './game.types';

class GameModel implements IGameModel {
  constructor(private wordleService: IWordleService) {
  }

  async getTodayWordleWordObject() {
    const data = await this.wordleService.getWord()

    return data
  }

}

export const GameModelSingleTon = new GameModel(WordleServiceSingleton);

