import { useGame } from "../context/GameContext.jsx";

export default function WelcomeScreen() {
  const { startGame, highScores } = useGame();
  const best = highScores.length ? Math.max(...highScores) : null;

  return (
    <div className="screen">
      <h1>Whack a Mole</h1>
      <p className="instructions">
        Click the mole to score points. Press <strong>Play</strong> to begin. Use
        <strong> Restart</strong> to come back here.
      </p>
      {best !== null && <p className="high-score">Highest score so far: <strong>{best}</strong></p>}
      <button className="primary" onClick={startGame}>Play</button>
    </div>
  );
}
