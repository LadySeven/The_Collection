# First Game: REMOVE ONE

## Objective
Be the first player to score 5 points.

## Components
Each player has their own deck containing one card for each value from 1 to 8.

## Round Flow

1. Each player selects two different available cards within 15 seconds and places them face down, one on the left and one on the right.
2. After all players have selected, reveal their pairs.
3. Players have 15 seconds to choose L or R as the card to remove.
4. Compare the cards that remain.
5. Score the round, update card piles, and begin the next round unless someone has reached 5 points.

If a player does not choose before the timer expires, the game randomly selects one of that player's legal choices.
This means a random pair of available cards during card selection, or a random marker during marker selection.

## Scoring
The player with the smallest retained card value that appears exactly once among all retained cards, scores 1 point.
If no retained value appears exactly once, no one scores that round.

## Card Usage
- The card chosen for removal is locked and unavailable during the next round. After that round ends, it returns to the player's available cards.
- The retained card is discarded for the rest of the current six-round cycle.
- At the end of rounds 6, 12, 18, and so on, all cards return to each player's available deck.

## Planned engine files

- `engine/types.ts` — types for this game's state, players, actions, and result.
- `engine/createInitialState.ts` — creates a new game state.
- `engine/getLegalActions.ts` — determines which actions are allowed.
- `engine/getRandomLegalAction.ts`
- `engine/applyAction.ts` — creates the next state after a chosen action.
- `engine/getGameResult.ts` — checks whether the game has ended and who won.
- `engine/index.ts` — exports the functions and types used by the rest of the app.
- `engine/applyTimeoutChoices.ts`
- `engine/resolveRound.ts`
- `engine/useFirstGameSession.ts`
