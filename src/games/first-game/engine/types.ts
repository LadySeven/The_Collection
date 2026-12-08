
import type { ScoreTarget } from "../../engine/scoreTarget";
import type { PlayerController } from "../../engine/player";

// deck of cards only numbers 1-8
export type CardValue = 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8;
export type PlayerId = string;

// what players choose to remove a card from the pair they selected
export type MarkerSide = 'L' | 'R'

export type GamePhase = | 'selecting-cards' | 'selecting-marker' | 'round-result' | 'finished';
export interface CardPair {
    left: CardValue;
    right: CardValue;
}

// the information needed to start the game
export interface PlayerSetup {
    id: PlayerId;
    name: string;
    controller: PlayerController;
}

export interface FirstGameSetup {
    players: PlayerSetup[];
    scoreTarget: ScoreTarget;
}

// this holds one player's score and cards; a player's in-game state includes the attributes in Player Setup
export interface PlayerState extends PlayerSetup {
    score: number;

    availableCards: CardValue[];
    lockedCard: CardValue | null;
    discardedCards: CardValue[];

    selectedCards: CardPair | null;
    removedSide: MarkerSide | null;
}

export interface RetainedCard {
    playerId: PlayerId;
    value: CardValue;
}

// records which cards were retained and who, if anyone, scored
export interface RoundResult {
    retainedCards: RetainedCard[];
    pointWinnerId: PlayerId | null;
}

// records the game overall winner
export interface GameResult {
    winnerIds: PlayerId[];
}

export interface GameState {
    roundNumber: number;
    phase: GamePhase;
    players: PlayerState[];
    roundResult: RoundResult | null;
    gameResult: GameResult | null;
    scoreTarget: ScoreTarget;
    endGameVotes: PlayerId[];
}

// a union of things the engine can process: choosing cards, choosing a marker, or advancing after the round result.
// the type field tells the engine which action it received
export type GameAction =
    | {
        type: 'select-cards';
        playerId: PlayerId;
        cards: CardPair;
      }
    | {
        type: 'choose-marker';
        playerId: PlayerId;
        side: MarkerSide;
      }
    | {
        type: 'advance-round';
      }
    | {
        type: 'vote-to-end';
        playerId: PlayerId;
    };