import { useState } from 'react';
import './App.css';
import { gameCatalog } from './games/catalog';
import FirstGameScreen from './games/first-game/FirstGameScreen';

function App() {
  const [activeGameId, setActiveGameId] = useState<string | null>(null);

  if (activeGameId === 'first-game') {
    return (
      <div className="game-view">
        <button
          className="back-button"
          type="button"
          onClick={() => setActiveGameId(null)}
        >
          Back to collection
        </button>

        <FirstGameScreen />
      </div>
    );
  }

  return (
    <main className="collection-home">
      <h1>The Collection</h1>
      <p className="collection-intro">
        A collection of strategy and party games.
      </p>

      <div className="game-grid">
        {gameCatalog.map((game) => {
          const isFirstGame = game.id === 'first-game';

          return (
            <article className="game-card" key={game.id}>
              <h2>{game.name}</h2>
              <p>{game.description}</p>
              <p className="game-status">Status: {game.status}</p>

              <button
                type="button"
                disabled={!isFirstGame}
                onClick={() => setActiveGameId(game.id)}
              >
                {isFirstGame ? 'Open game' : 'Coming soon'}
              </button>
            </article>
          );
        })}
      </div>
    </main>
  );
}

export default App;