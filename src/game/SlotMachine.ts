class SlotMachine {
    private reels: Reel[];
    private isGameActive: boolean;

    constructor() {
        this.reels = [new Reel(), new Reel(), new Reel()];
        this.isGameActive = false;
    }

    startGame(): void {
        this.isGameActive = true;
        this.spinReels();
    }

    spinReels(): void {
        if (!this.isGameActive) {
            throw new Error("Game is not active. Please start the game first.");
        }

        const results = this.reels.map(reel => reel.spin());
        const win = this.checkWin(results);
        // Logic to handle the results and display them can be added here
    }

    checkWin(results: Symbol[]): boolean {
        // Simple win check logic (e.g., all symbols must match)
        const firstSymbol = results[0];
        return results.every(symbol => symbol.name === firstSymbol.name);
    }
}