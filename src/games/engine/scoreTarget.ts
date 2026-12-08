export type ScoreTarget = number | 'endless';

export function hasReachedScoreTarget(
    score: number,
    target: ScoreTarget
): boolean {
    if (target === 'endless'){
        return false;
    }

    return score >= target;
}