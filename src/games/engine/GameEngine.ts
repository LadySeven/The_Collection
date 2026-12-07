export interface GameEngine<State, Action, Result, Setup>{
    createInitialState(setup: Setup): State;
    getLegalActions(state: State): readonly Action[];
    applyAction(state: State, action: Action): State;
    getGameResult(state: State): Result | null;
}