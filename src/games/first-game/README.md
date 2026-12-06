# First Game Template

This folder is reserved for the first original game. 
Its rules are still being designed, so no game state, actions, or win conditions have been decided yet.

## Planned engine files

- `engine/types.ts` — types for this game's state, players, actions, and result.
- `engine/createInitialState.ts` — creates a new game state.
- `engine/getLegalActions.ts` — determines which actions are allowed.
- `engine/applyAction.ts` — creates the next state after a chosen action.
- `engine/getGameResult.ts` — checks whether the game has ended and who won.
- `engine/index.ts` — exports the functions and types used by the rest of the app.

## Questions to answer before implementing the rules

1. What is the goal of the game?
2. How many players can participate?
3. What information does the game need to remember?
4. What can a player do on their turn?
5. How does a turn end and pass to the next player?
6. What ends the game, and how is the winner decided?
