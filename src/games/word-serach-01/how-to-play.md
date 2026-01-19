# How to Play Word Search

## What's the Goal?

Find all the hidden words in the letter grid! It's like a treasure hunt with letters.

## How to Play

1. **Look at the word list** at the bottom of the page
2. **Find a word** in the grid by searching for its first letter
3. **Click/tap and drag** from the first letter to the last letter
4. **Release** - if you found it, the word turns green!

## Which Way Do Words Go?

Words can only go in **3 directions**:

```mermaid
graph LR
    A[Start Letter] -->|Right| B[→ → →]
    A -->|Down| C[↓<br/>↓<br/>↓]
    A -->|Diagonal| D[↘<br/>&nbsp;&nbsp;↘<br/>&nbsp;&nbsp;&nbsp;&nbsp;↘]

    style A fill:#90CAF9
    style B fill:#81C784
    style C fill:#81C784
    style D fill:#81C784
```

**Example:** If you're looking for "CAT"

- C→A→T (going right)
- C↓A↓T (going down)
- C↘A↘T (going diagonal)
- ~~C←A←T~~ (words don't go backwards!)

## Game Flow

```mermaid
flowchart TD
    A[Start Game] --> B[Pick a word from the list]
    B --> C[Search the grid for first letter]
    C --> D[Found it?]
    D -->|Yes| E[Click/tap and drag to spell the word]
    D -->|No| C
    E --> F[Did it turn green?]
    F -->|Yes| G[Word found! Pick another word]
    F -->|No| H[Try again - check direction]
    G --> I{All words found?}
    H --> C
    I -->|No| B
    I -->|Yes| J[YOU WIN! Confetti time!]
```

## Scoring System

The faster you find words, the more points you earn!

| Action       | Points                                 |
| ------------ | -------------------------------------- |
| Find a word  | Word length × 10                       |
| Speed bonus  | Up to 100 points (decreases over time) |
| Using a hint | -20 points per hint                    |

## Controls

| Button          | What it does                           |
| --------------- | -------------------------------------- |
| **New Game**    | Start fresh with new words             |
| **Hint**        | Highlights the first letter of a word  |
| **How to Play** | Shows instructions                     |
| **Grid Size**   | Make the puzzle bigger or smaller      |
| **Difficulty**  | Easy (short words) → Hard (long words) |
| **Theme**       | Choose word categories                 |

## Themed Word Packs

Choose your favorite topic:

- **Animals** - CAT, DOG, ELEPHANT, GIRAFFE...
- **Nature** - SUN, TREE, RAINBOW, MOUNTAIN...
- **Food** - PIZZA, APPLE, PANCAKE, SPAGHETTI...
- **School** - BOOK, MATH, SCIENCE, HOMEWORK...
- **Colors** - RED, BLUE, EMERALD, LAVENDER...
- **Mixed** - A variety of fun words!

## Tips & Tricks

**Start with short words** - they're easier to spot!

**Look for unusual letters** - Q, X, Z are rare and stand out

**Check all 3 directions** - don't give up if you don't see it going right

**Words can share letters** - two words might cross each other

**Use hints wisely** - they cost points but help when stuck!

## Works on All Devices

- **Computer**: Click and drag with your mouse
- **Tablet/Phone**: Tap and drag with your finger

## Ready?

You've got this! Start with Easy mode and work your way up. Happy hunting!
