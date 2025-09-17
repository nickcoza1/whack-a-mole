import { useGame } from "../context/GameContext.jsx";

export default function Hole({ id }) {
  const { moleIndex, whack } = useGame();
  const hasMole = id === moleIndex;

  return (
    <button
      className={`hole ${hasMole ? "has-mole" : ""}`}
      onClick={hasMole ? whack : undefined}
      aria-label={hasMole ? "Whack mole" : "Empty hole"}
    >
      <span className="visually-hidden">{hasMole ? "Mole!" : "Hole"}</span>
    </button>
  );
}
