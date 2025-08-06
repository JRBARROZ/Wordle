import firestore, { FirebaseFirestoreTypes } from '@react-native-firebase/firestore';

export interface IDbProvider {
    getDb: () => FirebaseFirestoreTypes.Module
}

export class DbProvider implements IDbProvider {
    private db: FirebaseFirestoreTypes.Module
    constructor() {
        this.db = firestore()
    }
    getDb() {
        return this.db
    }

}

export const DbProviderSingleton = new DbProvider()