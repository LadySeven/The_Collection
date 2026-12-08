import { useState } from 'react';
import type { FormEvent } from 'react';
import { useFirstGameSession } from './engine/useFirstGameSession';
import type {
  CardValue,
  FirstGameSetup,
  PlayerSetup,
  ScoreTarget,
} from './engine';

type CardDraft = {
  left: string;
  right: string;
};

function FirstGameScreen() {
  const [playerNames, setPlayerNames] = useState(['Player 1', 'Player 2']);
  const [scoreTarget, setScoreTarget] = useState<ScoreTarget>(5);
  const [gameSetup, setGameSetup] = useState<FirstGameSetup | null>(null);

  function startGame(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const players: PlayerSetup[] = playerNames.map((name, index) => ({
      id: `player-${index + 1}`,
      name: name.trim(),
      controller: 'human',
    }));

    setGameSetup({ players, scoreTarget });
  }

  if (gameSetup) {
    return <FirstGameSession setup={gameSetup} />;
  }

  return (
    <main>
      <h1>Lowest Unique Number</h1>
      <p>Enter the names of the two players and choose a points target.</p>

      <form onSubmit={startGame}>
        {playerNames.map((name, index) => (
          <label key={index}>
            Player {index + 1} name:
            <input
              required
              value={name}
              onChange={(event) => {
                const updatedNames = [...playerNames];
                updatedNames[index] = event.target.value;
                setPlayerNames(updatedNames);
              }}
            />
          </label>
        ))}

        <label>
          Points needed to win:
          <select
            value={scoreTarget}
            onChange={(event) => {
              const value = event.target.value;
              setScoreTarget(value === 'endless' ? 'endless' : Number(value));
            }}
          >
            <option value="5">First to 5 points</option>
            <option value="10">First to 10 points</option>
            <option value="15">First to 15 points</option>
            <option value="endless">Endless</option>
          </select>
        </label>

        <button type="submit">Start game</button>
      </form>
    </main>
  );
}

function FirstGameSession({ setup }: { setup: FirstGameSetup }) {
  const { gameState, secondsRemaining, submitAction } =
    useFirstGameSession(setup);

  const [cardDrafts, setCardDrafts] = useState<Record<string, CardDraft>>({});

  function updateCardDraft(
    playerId: string,
    side: 'left' | 'right',
    value: string,
  ) {
    setCardDrafts((currentDrafts) => ({
      ...currentDrafts,
      [playerId]: {
        left: currentDrafts[playerId]?.left ?? '',
        right: currentDrafts[playerId]?.right ?? '',
        [side]: value,
      },
    }));
  }

  const winners = gameState.players.filter((player) =>
    gameState.gameResult?.winnerIds.includes(player.id),
  );

  const humanPlayerCount = gameState.players.filter(
    (player) => player.controller === 'human',
  ).length;
  const votesNeeded = Math.ceil(humanPlayerCount / 2);
  const canVoteToEnd =
    gameState.scoreTarget === 'endless' && gameState.phase !== 'finished';

  return (
    <main>
      <h1>The Collection</h1>
      <h2>Lowest Unique Number</h2>

      <p>Round: {gameState.roundNumber}</p>
      <p>
        Points target:{' '}
        {gameState.scoreTarget === 'endless'
          ? 'Endless'
          : `First to ${gameState.scoreTarget}`}
      </p>

      {gameState.phase === 'selecting-cards' ||
      gameState.phase === 'selecting-marker' ? (
        <p>Time remaining: {secondsRemaining} seconds</p>
      ) : null}

      <h2>Scores</h2>
      <ul>
        {gameState.players.map((player) => {
          const hasVoted = gameState.endGameVotes.includes(player.id);

          return (
            <li key={player.id}>
              {player.name}: {player.score} points

              {canVoteToEnd && player.controller === 'human' && (
                <button
                  type="button"
                  disabled={hasVoted}
                  onClick={() =>
                    submitAction({
                      type: 'vote-to-end',
                      playerId: player.id,
                    })
                  }
                >
                  {hasVoted ? 'Voted to end' : 'Vote to end game'}
                </button>
              )}
            </li>
          );
        })}
      </ul>

      {canVoteToEnd && (
        <p>
          End-game votes: {gameState.endGameVotes.length} of {votesNeeded}{' '}
          needed
        </p>
      )}

      {gameState.phase === 'selecting-cards' && (
        <section>
          <h2>Choose two cards</h2>
          <p>
            Each player makes a choice on this screen. Chosen cards are
            concealed until everyone has chosen.
          </p>

          {gameState.players.map((player) => {
            if (player.selectedCards) {
              return <p key={player.id}>{player.name} has chosen cards.</p>;
            }

            const draft = cardDrafts[player.id] ?? { left: '', right: '' };

            return (
              <div key={player.id}>
                <h3>{player.name}</h3>

                <label>
                  Left card:
                  <select
                    value={draft.left}
                    onChange={(event) =>
                      updateCardDraft(player.id, 'left', event.target.value)
                    }
                  >
                    <option value="">Choose a card</option>
                    {player.availableCards.map((card) => (
                      <option key={card} value={card}>
                        {card}
                      </option>
                    ))}
                  </select>
                </label>

                <label>
                  Right card:
                  <select
                    value={draft.right}
                    onChange={(event) =>
                      updateCardDraft(player.id, 'right', event.target.value)
                    }
                  >
                    <option value="">Choose a card</option>
                    {player.availableCards.map((card) => (
                      <option
                        key={card}
                        value={card}
                        disabled={String(card) === draft.left}
                      >
                        {card}
                      </option>
                    ))}
                  </select>
                </label>

                <button
                  type="button"
                  disabled={
                    draft.left === '' ||
                    draft.right === '' ||
                    draft.left === draft.right
                  }
                  onClick={() =>
                    submitAction({
                      type: 'select-cards',
                      playerId: player.id,
                      cards: {
                        left: Number(draft.left) as CardValue,
                        right: Number(draft.right) as CardValue,
                      },
                    })
                  }
                >
                  Lock in cards
                </button>
              </div>
            );
          })}
        </section>
      )}

      {gameState.phase === 'selecting-marker' && (
        <section>
          <h2>Choose a marker</h2>

          {gameState.players.map((player) => (
            <div key={player.id}>
              <h3>{player.name}</h3>
              <p>
                Left: {player.selectedCards?.left} | Right:{' '}
                {player.selectedCards?.right}
              </p>

              {player.removedSide ? (
                <p>{player.name} has chosen a marker.</p>
              ) : (
                <>
                  <button
                    type="button"
                    onClick={() =>
                      submitAction({
                        type: 'choose-marker',
                        playerId: player.id,
                        side: 'L',
                      })
                    }
                  >
                    Remove left
                  </button>

                  <button
                    type="button"
                    onClick={() =>
                      submitAction({
                        type: 'choose-marker',
                        playerId: player.id,
                        side: 'R',
                      })
                    }
                  >
                    Remove right
                  </button>
                </>
              )}
            </div>
          ))}
        </section>
      )}

      {gameState.phase === 'round-result' && gameState.roundResult && (
        <section>
          <h2>Round result</h2>

          {gameState.roundResult.pointWinnerId ? (
            <p>
              {
                gameState.players.find(
                  (player) =>
                    player.id === gameState.roundResult?.pointWinnerId,
                )?.name
              } earns a point.
            </p>
          ) : (
            <p>No player earned a point this round.</p>
          )}

          <ul>
            {gameState.roundResult.retainedCards.map((card) => {
              const player = gameState.players.find(
                (item) => item.id === card.playerId,
              );

              return (
                <li key={card.playerId}>
                  {player?.name} kept card {card.value}
                </li>
              );
            })}
          </ul>

          <button
            type="button"
            onClick={() => submitAction({ type: 'advance-round' })}
          >
            Start next round
          </button>
        </section>
      )}

      {gameState.phase === 'finished' && (
        <section>
          <h2>Game over</h2>
          <p>
            {winners.length > 1
              ? `${winners.map((player) => player.name).join(' and ')} are co-winners.`
              : `${winners[0]?.name} is the winner.`}
          </p>

          <h3>Final scores</h3>
          <ul>
            {[...gameState.players]
              .sort((first, second) => second.score - first.score)
              .map((player) => (
                <li key={player.id}>
                  {player.name}: {player.score} points
                </li>
              ))}
          </ul>
        </section>
      )}
    </main>
  );
}

export default FirstGameScreen;