# Contributing to Kids Word Games

Thank you for your interest in contributing! This guide will help you get started.

## Development Setup

### Prerequisites

- Node.js 20 or higher
- npm 10 or higher

### Getting Started

1. Fork and clone the repository:

   ```bash
   git clone https://github.com/YOUR_USERNAME/kids-word-games.git
   cd kids-word-games
   ```

2. Install dependencies:

   ```bash
   npm install
   ```

3. Start the development server:

   ```bash
   npm run dev
   ```

   The app will be available at `http://localhost:3000`

## Project Structure

```markdown
kids-word-games/
├── src/
│ ├── games/ # Individual game implementations
│ ├── utils/ # Shared utility functions
│ ├── styles/ # CSS styles
│ └── main.ts # Application entry point
├── index.html # HTML entry point
└── dist/ # Built output (git-ignored)
```

## Available Scripts

| Command              | Description                  |
| -------------------- | ---------------------------- |
| `npm run dev`        | Start development server     |
| `npm run build`      | Build for production         |
| `npm run preview`    | Preview production build     |
| `npm run lint`       | Run ESLint                   |
| `npm run lint:fix`   | Run ESLint with auto-fix     |
| `npm run format`     | Format code with Prettier    |
| `npm run test`       | Run tests once               |
| `npm run test:watch` | Run tests in watch mode      |
| `npm run typecheck`  | Run TypeScript type checking |

## Code Style

This project uses:

- **TypeScript** for type safety
- **ESLint** for linting
- **Prettier** for code formatting

Pre-commit hooks automatically run linting and formatting on staged files.

### Guidelines

- Write clear, self-documenting code
- Add tests for new functionality
- Keep games simple and kid-friendly
- Ensure games work without a backend (browser-only)
- Follow existing patterns in the codebase

## Adding a New Game

1. Create a new directory under `src/games/`:

   ```markdown
   src/games/your-game-name/
   ├── index.ts # Game logic
   ├── index.test.ts # Tests
   └── styles.css # Game-specific styles (optional)
   ```

2. Export the game from `src/games/index.ts`

3. Add tests covering the core game logic

4. Update the game list in the main page

## Pull Request Process

1. Create a feature branch from `main`:

   ```bash
   git checkout -b feature/your-feature-name
   ```

2. Make your changes and commit with clear messages

3. Ensure all checks pass:

   ```bash
   npm run lint
   npm run typecheck
   npm test
   npm run build
   ```

4. Push to your fork and open a Pull Request

5. Fill out the PR template with:
   - Description of changes
   - Screenshots (for UI changes)
   - Testing instructions

### PR Requirements

- All CI checks must pass
- Code must be reviewed and approved
- Tests must be added for new functionality
- No decrease in test coverage

## Reporting Issues

When reporting bugs, please include:

- Browser and version
- Steps to reproduce
- Expected vs actual behavior
- Screenshots if applicable

## Questions?

Feel free to open an issue for any questions about contributing.
