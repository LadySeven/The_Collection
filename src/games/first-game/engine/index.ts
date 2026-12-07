import type { GameEngine } from "../../engine";
import { applyAction } from "./applyAction";
import { createInitialState } from "./createInitialState";
import { getGameResult } from "./getGameResult";
import { getLegalActions } from "./getLegalActions";

import type {
    GameAction,
    GameResult,
    GameState,
    PlayerSetup,
} from "./types";

// this object gathers the initializer, legal-action finder, action handler, and winner checker behind one name
export const firstGameEnginer: GameEngine<
    GameState,
    GameAction,
    GameResult,
    PlayerSetup[]
> = {
    createInitialState,
    getLegalActions,
    applyAction,
    getGameResult,
};

export { getRandomLegalAction } from "./getRandomLegalAction";

export type {
    GameAction,
    GameResult,
    GameState,
    PlayerSetup,
} from "./types";

export { applyTimeoutChoices } from "./applyTimeoutChoices";