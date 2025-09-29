# Slot Machine App

Welcome to the Slot Machine App! This project is a simple implementation of a slot machine game built with TypeScript. The application simulates the experience of playing a slot machine, complete with spinning reels and winning combinations.

## Project Structure

The project is organized as follows:

```
slot-machine-app
├── src
│   ├── main.ts          # Entry point of the application
│   ├── game
│   │   ├── SlotMachine.ts  # Game logic and management
│   │   ├── Reel.ts         # Represents a single reel
│   │   └── Symbol.ts       # Represents a symbol on the reel
│   ├── ui
│   │   ├── Display.ts      # Handles visual representation
│   │   └── Controls.ts     # Manages user interactions
│   ├── utils
│   │   └── Random.ts       # Utility for generating random numbers
│   └── types
│       └── index.ts        # Type definitions for the application
├── package.json            # npm configuration file
├── tsconfig.json           # TypeScript configuration file
└── README.md               # Project documentation
```

## Features

- **Game Logic**: The `SlotMachine` class manages the game flow, including starting the game and checking for wins.
- **Reel Mechanics**: Each `Reel` can spin and retrieve symbols, simulating the spinning action of a real slot machine.
- **User Interface**: The `Display` class updates the game state visually, while the `Controls` class handles user inputs.
- **Randomness**: The game uses a utility function to generate random integers, ensuring a fair and unpredictable gaming experience.

## Getting Started

To get started with the Slot Machine App, follow these steps:

1. Clone the repository:
   ```
   git clone <repository-url>
   ```

2. Navigate to the project directory:
   ```
   cd slot-machine-app
   ```

3. Install the dependencies:
   ```
   npm install
   ```

4. Run the application:
   ```
   npm start
   ```

## Contributing

Contributions are welcome! If you have suggestions for improvements or new features, please open an issue or submit a pull request.

## License

This project is licensed under the MIT License. See the LICENSE file for more details.