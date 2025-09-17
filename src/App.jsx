import WelcomeScreen from "./components/WelcomeScreen.jsx";
import GameBoard from "./components/GameBoard.jsx";
import { useGame } from "./context/GameContext.jsx";

export default function App() {
  const { view } = useGame();
  return <div className="app">{view === "welcome" ? <WelcomeScreen /> : <GameBoard />}</div>;
}
