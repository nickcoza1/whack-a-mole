import { useGame } from "../context/GameContext.jsx";
import ScoreBar from "./ScoreBar.jsx";
import Hole from "./Hole.jsx";

export default function GameBoard() {
  const { holes } = useGame();
  return (
    <div className="screen">
      <ScoreBar />
      <div className="grid">
        {holes.map((id) => (
          <Hole key={id} id={id} />
        ))}
      </div>
    </div>
  );
}
