import { getGameResult } from './getGameResult';
import type {
    CardPair,
    CardValue,
    GameState,
    MarkerSide,
    PlayerState,
    RetainedCard,
} from './types';

const STARTING_CARDS: CardValue[] = [1, 2, 3, 4, 5, 6, 7, 8];

interface CompletedChoice {
    cards: CardPair,
    removedSide: MarkerSide;
}

function getCompletedChoice(player: PlayerState): CompletedChoice {
    if (player.selectedCards === null || player.removedSide === null) {
        throw new Error(`${player.name} has not completed their round choices.`);
    }

    return {
        cards: player.selectedCards,
        removedSide: player.removedSide
    };
}

export function resolveRound(state: GameState): GameState {
    if (state.phase !== 'selecting-marker'){
        throw new Error('The round can only resolve after marker selection.');
    }

    const retainedCards: RetainedCard[] = state.players.map((player) => {
        const choice = getCompletedChoice(player);
        const retainedValue = choice.removedSide === 'L' ? choice.cards.right: choice.cards.left;

        return {
            playerId: player.id,
            value: retainedValue
        };
    });

    const cardCounts = new Map<CardValue, number>();
    for (const card of retainedCards){
        const currentCount = cardCounts.get(card.value) ?? 0;
        cardCounts.set(card.value, currentCount + 1);
    }

    let lowestUniqueCard: RetainedCard | null = null;
    for (const card of retainedCards){
        const appearsOnce = cardCounts.get(card.value) === 1;
        const isLower = lowestUniqueCard === null ||card.value < lowestUniqueCard.value;

        if (appearsOnce && isLower){
            lowestUniqueCard = card;
        }
    }

    const pointWinnerId = lowestUniqueCard?.playerId ?? null;
    const updatedPlayers = state.players.map((player): PlayerState => {
        const choice = getCompletedChoice(player);
        const removedCard = choice.removedSide === 'L' ? choice.cards.left: choice.cards.right;
        const retainedValue = choice.removedSide === 'L' ? choice.cards.right: choice.cards.left;

        const returnedLockedCard = player.lockedCard === null ? [] : [player.lockedCard];
        const updatedPlayer: PlayerState = {
            ...player,
            score: player.score + (player.id === pointWinnerId ? 1 : 0),
            availableCards: [...player.availableCards, ...returnedLockedCard],
            lockedCard: removedCard,
            discardedCards: [...player.discardedCards, retainedValue],
            selectedCards: null,
            removedSide: null
        };

        if (state.roundNumber % 6 === 0){
            return {
                ...updatedPlayer,
                availableCards: [...STARTING_CARDS],
                lockedCard: null,
                discardedCards: [],
            };
        }

        return updatedPlayer;
    });

    const roundResult = {
        retainedCards,
        pointWinnerId
    };

    const stateAfterScoring: GameState = {
        ...state,
        players: updatedPlayers,
        phase: 'round-result',
        roundResult,
        gameResult: null
    };

    const gameResult = getGameResult(stateAfterScoring);
    return {
        ...stateAfterScoring,
        phase: gameResult === null ? 'round-result' : 'finished',
        gameResult
    };
}