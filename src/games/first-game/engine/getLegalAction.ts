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

        return actions;
    }
}