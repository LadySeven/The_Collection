import type { GameResult, GameState } from './types';

const WINNING_SCORE = 5;

// Winner-checker func
export function getGameResult(state: GameState): GameResult | null {
    const winningPlayer = state.players.find(               // checks players one-by-one and returns the first player
        (player) => player.score >= WINNING_SCORE           // whose score is at least five
    );

    if (winningPlayer === undefined){
        return null;
    }

    return {
        winnerId: winningPlayer.id
    };
}