import type { CardValue, GameState, PlayerSetup } from './types';

const startingCards: CardValue[] = [1, 2, 3, 4, 5, 6, 7, 8];

export function createInitialState(
    playerSetups: PlayerSetup[],
): GameState {
    return {
        roundNumber: 1,
        phase: 'selecting-cards',

        // creates one PlayerState for each supplied player
        players: playerSetups.map((player) => ({
            ...player,      // copies the ID and name while the other values initialize their score
            score: 0,
            availableCards: [...startingCards],     // makes a separate card array for each player
            lockedCard: null,
            discardedCards: null,
            selectedCards: null,
            removedSide: null
        })),
        roundResult: null,
        gameResult: null
    };
}