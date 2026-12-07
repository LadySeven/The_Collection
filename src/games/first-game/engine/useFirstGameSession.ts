import { useEffect, useRef, useState } from "react";
import { applyTimeoutChoices, firstGameEngine } from "./index";
import type { GameAction, GameState, PlayerSetup } from "./index";

const CHOICE_TIME_MS = 15_000;
const CHOICE_TIME_SECONDS = 15;

function phaseHasTimer(phase: GameState['phase']): boolean {
    return phase === 'selecting-cards' || phase === 'selecting-marker';
}

export function useFirstGameSession(playerSetups: PlayerSetup[]){
    const [gameState, setGameState] = useState<GameState>(() => firstGameEngine.createInitialState(playerSetups));
    
    const gameStateRef = useRef(gameState);
    const[secondsRemaining, setSecondsRemaining] = useState(CHOICE_TIME_SECONDS);

    function submitAction(action: GameAction){
        const previousState = gameStateRef.current;
        const nextState = firstGameEngine.applyAction(previousState, action);

        gameStateRef.current = nextState;

        if (previousState.phase !== nextState.phase || previousState.roundNumber !== nextState.roundNumber){
            setSecondsRemaining(
                phaseHasTimer(nextState.phase) ? CHOICE_TIME_SECONDS : 0
            );
        }

        setGameState(nextState);
    }

    useEffect(
        () => {
            if (!phaseHasTimer(gameState.phase)){
                return;
            }

            const deadline = performance.now() + CHOICE_TIME_MS;
            const updateCountdown = () => {
                const millisecondsRemaining = Math.max(0, deadline - performance.now());
                setSecondsRemaining(Math.ceil(millisecondsRemaining / 1_000));
            };

            const intervalId = window.setInterval(updateCountdown, 100);
            const timeoutId = window.setTimeout(() => {
                const previousState = gameStateRef.current;
                const nextState = applyTimeoutChoices(previousState);

                gameStateRef.current = nextState;
                setSecondsRemaining(phaseHasTimer(nextState.phase) ? CHOICE_TIME_SECONDS : 0);

                setGameState(nextState);
            }, CHOICE_TIME_MS);

            return () => {
                window.clearInterval(intervalId);
                window.clearTimeout(timeoutId);
            };
        }, [gameState.phase, gameState.roundNumber]
    );

    return {
        gameState,
        secondsRemaining,
        submitAction
    };
}