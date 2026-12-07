import { applyAction } from "./applyAction";
import { getLegalActions } from "./getLegalActions";
import { getRandomLegalAction } from "./getRandomLegalAction";
import type { GameState } from "./types";

export function applyTimeoutChoices(
    state: GameState,
    random: () => number = Math.random
): GameState {
    const phaseAtTimeout = state.phase;

    if(phaseAtTimeout !== 'selecting-cards' && phaseAtTimeout !== 'selecting-marker'){
        return state;
    }

    const playersNeedingChoices = state.players.filter((player) => {
        if(phaseAtTimeout === 'selecting-cards'){
            return player.selectedCards === null;
        }

        return player.removedSide === null;
    }).map((player) => player.id);

    let nextState = state;

    for (const playerId of playersNeedingChoices){
        const legalActions = getLegalActions(nextState);
        const randomAction = getRandomLegalAction(legalActions, playerId, ranodm);

        if (randomAction === null){
            throw new Error(`No legal timeout choice for player ${playerId}.`);
        }

        nextState = applyAction(nextState, randomAction);
    }

    return nextState;
}