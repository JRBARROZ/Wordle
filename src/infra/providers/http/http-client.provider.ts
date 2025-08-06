import { FetchResult } from "react-native";

export interface IHttpClientProvider<T> {
    request(config: Request): Promise<T>
}

export class HttpClientProvider<T> implements IHttpClientProvider<T> {
    async request({ body, ...config }: Request): Promise<T> {
        const result = await fetch({
            ...config,
            body: JSON.stringify()
        })

    }
}