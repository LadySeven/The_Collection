import type { GameResult, GameState } from './types';
import { hasReachedScoreTarget } from '../../engine/scoreTarget';

// Winner-checker func
export function getGameResult(state: GameState): GameResult | null {
    const winningPlayer = state.players.find((player) =>
        hasReachedScoreTarget(player.score, state.scoreTarget)
    );

    if (!winningPlayer){
        return null;
    }

    return {
        winnerIds: [winningPlayer.id]
    };
}