# Kids Word Games

A collection of fun, educational word games for kids that run entirely in the browser.

## Play Now

**[Play Online](https://jhasm.github.io/kids-word-games)** - No installation required!

Or run locally by opening [`index.html`](./index.html) in your browser, or run the dev server:

```bash
npm install && npm run dev
```

Then visit http://localhost:3000

## Available Games

| Game                                                                                                                                                                       | Description                               | Difficulty           | Status      |
| -------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----------------------------------------- | -------------------- | ----------- |
| Word Search - [Play](https://jhasm.github.io/kids-word-games/src/games/word-serach-01/word-search-game.html) \| [Source](./src/games/word-serach-01/word-search-game.html) | Find hidden words in a letter grid        | Easy / Medium / Hard | Available   |
| Crossword Puzzle                                                                                                                                                           | Classic crossword with kid-friendly clues | -                    | Coming Soon |
| Word Guess                                                                                                                                                                 | Guess the word one letter at a time       | -                    | Coming Soon |
| Anagram Scramble                                                                                                                                                           | Unscramble letters to find words          | -                    | Coming Soon |

## Features

- Browser-based games - no backend required
- Works on desktop, tablet, and mobile
- Kid-friendly interface with fun animations
- Multiple difficulty levels
- Themed word packs (animals, nature, food, school, colors)
- Score tracking and hints

## Quick Start

### Play Directly (No Build Required)

Simply open any game HTML file in your browser:

```bash
open index.html                                        # Game hub
open src/games/word-serach-01/word-search-game.html   # Word Search
```

### Development Server

```bash
npm install      # Install dependencies
npm run dev      # Start dev server at localhost:3000
```

## Project Structure

```markdown
kids-word-games/
├── index.html # Game hub / home page
├── src/
│ ├── games/
│ │ └── word-serach-01/ # Word Search game
│ │ ├── word-search-game.html
│ │ └── how-to-play.md
│ ├── utils/ # Shared utilities
│ └── styles/ # Shared styles
```

## Development

See [CONTRIBUTING.md](./CONTRIBUTING.md) for detailed development setup and guidelines.

### Key Commands

```bash
npm run dev          # Start dev server
npm run build        # Production build
npm run test         # Run tests
npm run lint         # Check code style
npm run typecheck    # TypeScript check
```

## Tech Stack

- **Vite** - Build tool & dev server
- **TypeScript** - Type safety
- **Vitest** - Testing
- **ESLint + Prettier** - Code quality

## Adding a New Game

1. Create a folder in `src/games/your-game-name/`
2. Add your game HTML file (can be standalone or use the build system)
3. Add a `how-to-play.md` with instructions
4. Add the game card to `index.html`
5. Update this README

## License

MIT - see [LICENSE](./LICENSE) for details.
