export class Reel {
    private symbols: string[];

    constructor(symbols: string[]) {
        this.symbols = symbols;
    }

    spin(): string {
        const randomIndex = Math.floor(Math.random() * this.symbols.length);
        return this.symbols[randomIndex];
    }

    getSymbols(): string[] {
        return this.symbols;
    }
}