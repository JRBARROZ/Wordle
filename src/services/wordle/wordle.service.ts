import { DbProviderSingleton, IDbProvider } from "../../infra/providers/db/db.provider"
import { WordleData } from "./wordle.types"

export interface IWordleService {
    getWord: () => Promise<WordleData | undefined>
}

class WordleService implements IWordleService {
    private database: ReturnType<IDbProvider["getDb"]>
    private collectionRef = 'wordle'

    constructor(private db: IDbProvider) {
        this.database = this.db.getDb()
    }

    async getWord() {
        try {
            const response = await this.database.collection<WordleData>(this.collectionRef).doc('today').get()
            const word = response.data()
            return word
        } catch (err) {
            console.log(err)
        }

    }
}

export const WordleServiceSingleton = new WordleService(DbProviderSingleton)