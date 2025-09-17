import { createContext, useContext, useMemo, useState } from "react";

const GameContext = createContext(null);
const HOLE_COUNT = 9; // 3x3 grid

function randomIndex(max, allowSame = true, current = null) {
  if (allowSame || current === null) return Math.floor(Math.random() * max);
  let next = Math.floor(Math.random() * max);
  while (next === current) next = Math.floor(Math.random() * max);
  return next;
}

export function GameProvider({ children }) {
  const holes = useMemo(() => Array.from({ length: HOLE_COUNT }, (_, i) => i), []);

  const [view, setView] = useState("welcome"); // "welcome" | "play"
  const [score, setScore] = useState(0);
  const [moleIndex, setMoleIndex] = useState(null);
  const [highScores, setHighScores] = useState([]); // extension: high scores

  const startGame = () => {
    setScore(0);
    setMoleIndex(randomIndex(holes.length));
    setView("play");
  };

  const whack = () => {
    setScore((s) => s + 1);
    // change allowSame -> false to force a new hole every time
    setMoleIndex((curr) => randomIndex(holes.length, true, curr));
  };

  const restart = () => {
    setHighScores((prev) => [...prev, score]); // save score (extension)
    setView("welcome");
    setMoleIndex(null);
  };

  const value = { holes, view, score, moleIndex, highScores, startGame, whack, restart };
  return <GameContext.Provider value={value}>{children}</GameContext.Provider>;
}

export function useGame() {
  const ctx = useContext(GameContext);
  if (!ctx) throw new Error("useGame must be used within <GameProvider>");
  return ctx;
}
