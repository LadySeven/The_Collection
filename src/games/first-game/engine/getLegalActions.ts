import type { GameAction, GameState } from './types';

export function getLegalActions(state: GameState): GameAction[] {
    const actions: GameAction[] = [];       // starts as an empty list

    if (state.phase === 'selecting-cards') {
        for (const player of state.players) {
            if (player.selectedCards !== null) {
                continue;       // a player who already selected cards is skipped
            }

            for (const left of player.availableCards) {
                for (const right of player.availableCards) {
                    if (left === right){
                        continue;       // skips using the same card twice
                    }

                    actions.push({
                        type: 'select-cards',
                        playerId: player.id,
                        cards: { left, right }
                    });
                }
            }
        }
    }

    if (state.phase === 'selecting-marker') {
        for (const player of state.players) {
        if (player.selectedCards === null || player.removedSide !== null) {
            continue;
        }

        actions.push(
            { type: 'choose-marker', playerId: player.id, side: 'L' },
            { type: 'choose-marker', playerId: player.id, side: 'R' },
        );
        }
    }

    if (state.phase === 'round-result') {
        actions.push({ type: 'advance-round' });
    }

    if (state.scoreTarget === 'endless' && state.phase !== 'finished'){
        for (const player of state.players){
            if (player.controller === 'human' && !state.endGameVotes.includes(player.id)){
                actions.push({
                    type: 'vote-to-end',
                    playerId: player.id
                });
            }
        }
    }

    return actions;
}