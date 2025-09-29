export interface GameState {
    isPlaying: boolean;
    currentSymbols: SymbolData[];
    result: string;
}

export interface SymbolData {
    name: string;
    value: number;
}