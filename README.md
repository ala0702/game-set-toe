# game-set-toe
Tic tac toe with a tennis twist;))(TODO) Built with vanilla JS, factory functions and the module pattern.


The game logic is fully separated from the user interface, so the same code powers both a terminal version and (soon) a browser version.

## Features

- Two-player game in the terminal
- Custom player names
- Win detection for rows, columns and both diagonals
- Draw detection
- Win-check logic works for any N×N board
- Input validation (non-numbers, out-of-range cells, occupied cells)

## How to run

Requirements: [Node.js](https://nodejs.org/)

```bash
git clone <your-repo-url>
cd game-set-toe
node src/ui/terminal.js
```

Run tests:

```bash
node tests/judge.test.js
node tests/manual.test.js
```

## Project structure

```
src/
  gameBoard.js        board state (module)
  player.js           player factory
  judge.js            win detection
  gameController.js   turns, moves, game state
  ui/
    terminal.js       terminal interface
    dom.js            browser interface (in progress)
tests/
```

The project follows a simple MVC split: model (`gameBoard`, `player`, `judge`), controller (`gameController`) and views (`ui/`). Views only talk to the controller.

## What I learned

- 
- 
- 

## TODO

- [ ] Browser interface (DOM)
- [ ] Start / restart button and results display
- [ ] Rematch in terminal
- [ ] Handle empty input (Enter) in terminal