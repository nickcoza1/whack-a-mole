import { useGame } from "../context/GameContext.jsx";

export default function ScoreBar() {
  const { score, restart } = useGame();
  return (
    <div className="scorebar">
      <div>Score: <strong>{score}</strong></div>
      <button className="secondary" onClick={restart}>Restart</button>
    </div>
  );
}
