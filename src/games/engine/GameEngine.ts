export interface GameEngine<State, Action, Result>{
    createInitialState(): State;
    getLegalActions(state: State): Action[];
    applyAction(state: State, action: Action): State;
    getGameResultt(state: State): Result | null;
}