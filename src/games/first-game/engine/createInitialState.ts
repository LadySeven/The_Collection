import type { CardValue, FirstGameSetup, GameState } from './types';

const startingCards: CardValue[] = [1, 2, 3, 4, 5, 6, 7, 8];
const MAX_PLAYERS = 8;

export function createInitialState(
    setup: FirstGameSetup
): GameState {
    const playerSetups = setup.players;


    if (playerSetups.length < 2){
        throw new Error('At least two players are required to start the game.');
    }

    if (playerSetups.length > MAX_PLAYERS){
        throw new Error(`A maximum of ${MAX_PLAYERS} players can join this game.`);
    }

    const playerIds = playerSetups.map((player) => player.id);
    const uniquePlayerIds = new Set(playerIds);     // keeps one copy of each ID

    if (uniquePlayerIds.size !== playerSetups.length){
        throw new Error('Each player must have a unique ID.');
    }

    if (setup.scoreTarget !== 'endless' && (!Number.isInteger(setup.scoreTarget) || setup.scoreTarget < 1)){
        throw new Error('The score target must be a positive whole number.');
    }

    return {
        roundNumber: 1,
        phase: 'selecting-cards',
        scoreTarget: setup.scoreTarget,
        endGameVotes: [],

        // creates one PlayerState for each supplied player
        players: playerSetups.map((player) => ({
            ...player,      // copies the ID and name while the other values initialize their score
            score: 0,
            availableCards: [...startingCards],     // makes a separate card array for each player
            lockedCard: null,
            discardedCards: [],
            selectedCards: null,
            removedSide: null
        })),
        roundResult: null,
        gameResult: null
    };
}