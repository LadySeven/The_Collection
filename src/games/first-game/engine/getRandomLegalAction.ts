import type { GameAction, PlayerId } from './types';

export function getRandomLegalAction(
    legalActions: readonly GameAction[],
    playerId: PlayerId,
    random: () => number = Math.random
): GameAction | null {
    const playerActions = legalActions.filter(
        (action) => 'playerId' in action && action.playerId === playerId
    );

    if (playerActions.length === 0){
        return null;
    }

    const randomIndex = Math.floor(random() * playerActions.length);
    return playerActions[randomIndex] ?? null;
}