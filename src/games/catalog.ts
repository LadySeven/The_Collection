export type GameStatus = 'template' | 'in-progress' | 'playable'

export interface GameListing {
    id: string;
    name: string;
    description: string;
    status: GameStatus;
}

export const gameCatalog: GameListing[] = [{
    id: 'first-game',
    name: 'First Game',
    description: 'Placeholder for the first game',
    status: 'template'
}];

