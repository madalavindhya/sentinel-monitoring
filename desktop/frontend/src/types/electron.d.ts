export {};

declare global {

    interface Window {

        electron: {

            version(): string;

            getSystem(): Promise<any>;

        };

    }

}