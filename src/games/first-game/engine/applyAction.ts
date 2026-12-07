import { getLegalActions } from './getLegalActions';
import { resolveRound } from './resolveRound';
import type { GameAction, GameState } from './types';

// this function compares an action from getLegalActions with the one being submitted
function actionsMatch(
    legalAction: GameAction,
    submittedAction: GameAction
): boolean {
    if (legalAction.type !== submittedAction.type){
        return false;
    }

    if (legalAction.type === 'select-cards' && submittedAction.type === 'select-cards'){
        return (
            legalAction.playerId === submittedAction.playerId && legalAction.cards.left === submittedAction.cards.left && legalAction.cards.right === submittedAction.cards.right
        );
    }

    if (legalAction.type === 'choose-marker' && submittedAction.type === 'choose-marker'){
        return (
            legalAction.playerId === submittedAction.playerId && legalAction.side === submittedAction.side
        );
    }

    return legalAction.type === 'advance-round';
}


export function applyAction (
    state: GameState,
    action: GameAction
): GameState {
    const isLegal = getLegalActions(state).some((legalAction) => actionsMatch(legalAction, action));

    if (!isLegal){
        throw new Error('This action is not legal in the current game state.');
    }

    if (action.type === 'select-cards'){
        const players = state.players.map((player) => {
            if (player.id !== action.playerId){
                return player;
            }

            return {
                ...player,
                availableCards: player.availableCards.filter(
                    (card) => card !== action.cards.left && card !== action.cards.right,
                ),

                selectedCards: action.cards
            };
        });

        const everyoneSelected = players.every((player) => player.selectedCards !== null);
        return {
            ...state,
            players,
            phase: everyoneSelected ? 'selecting-marker' : 'selecting-cards'
        };
    }

    if (action.type === 'choose-marker') {
        const players = state.players.map((player) => player.id === action.playerId ? { ...player, removedSide: action.side }: player);
        const everyoneChoose = players.every((player) => player.removedSide !== null);
        const stateWithChoices = { ...state, players };
        return everyoneChoose ? resolveRound(stateWithChoices) : stateWithChoices;
    }

    return {
        ...state,
        roundNumber: state.roundNumber + 1,
        phase: 'selecting-cards',
        roundResult: null,
        players: state.players.map((player) => ({
            ...player,
            selectedCards: null,
            removedSide: null
        })),
    };
}