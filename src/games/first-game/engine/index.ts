import type { GameEngine } from "../../engine";
import { applyAction } from "./applyAction";
import { createInitialState } from "./createInitialState";
import { getGameResult } from "./getGameResult";
import { getLegalActions } from "./getLegalActions";

import type {
    GameAction,
    GameResult,
    GameState,
    FirstGameSetup,
} from "./types";

// this object gathers the initializer, legal-action finder, action handler, and winner checker behind one name
export const firstGameEngine: GameEngine<
    GameState,
    GameAction,
    GameResult,
    FirstGameSetup
> = {
    createInitialState,
    getLegalActions,
    applyAction,
    getGameResult,
};

export { getRandomLegalAction } from "./getRandomLegalAction";

export type {
    CardValue,
    GameAction,
    GameResult,
    GameState,
    FirstGameSetup,
    PlayerSetup,
} from "./types";

export { applyTimeoutChoices } from "./applyTimeoutChoices";

export type { ScoreTarget } from '../../engine/scoreTarget';