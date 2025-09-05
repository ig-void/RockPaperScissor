import { useState } from "react";

const choices = [
  { name: "Rock", emoji: "✊" },
  { name: "Paper", emoji: "✋" },
  { name: "Scissors", emoji: "✌" },
];

export default function App() {
  const [playerChoice, setPlayerChoice] = useState(null);
  const [aiChoice, setAiChoice] = useState(null);
  const [result, setResult] = useState(null);
  const [playerWins, setPlayerWins] = useState(0);
  const [aiWins, setAiWins] = useState(0);

  const randomAI = () => {
    return choices[Math.floor(Math.random() * 3)];
  };

  const decideWinner = (player, ai) => {
    if (player.name === ai.name) return "Draw";
    if (
      (player.name === "Rock" && ai.name === "Scissors") ||
      (player.name === "Paper" && ai.name === "Rock") ||
      (player.name === "Scissors" && ai.name === "Paper")
    ) {
      setPlayerWins((prev) => prev + 1);
      return "You Win!";
    }
    setAiWins((prev) => prev + 1);
    return "AI Wins!";
  };

  const handleChoice = (choice) => {
    const aiMove = randomAI();
    setPlayerChoice(choice);
    setAiChoice(aiMove);
    setResult(decideWinner(choice, aiMove));
  };

  const resetGame = () => {
    setPlayerChoice(null);
    setAiChoice(null);
    setResult(null);
  };

  const resetScore = () => {
    setPlayerWins(0);
    setAiWins(0);
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-900 text-white px-4">
      <h1 className="text-2xl sm:text-3xl font-bold mb-6 text-center">
        🤖 Rock Paper Scissors
      </h1>

      {/* Scoreboard */}
      <div className="flex gap-8 sm:gap-16 mb-6 text-lg sm:text-xl">
        <div className="flex flex-col items-center">
          <span className="font-bold text-green-400">You</span>
          <span>{playerWins}</span>
        </div>
        <div className="flex flex-col items-center">
          <span className="font-bold text-red-400">AI</span>
          <span>{aiWins}</span>
        </div>
      </div>

      {/* Choice Buttons */}
      <div className="flex flex-wrap justify-center gap-3 sm:gap-4 mb-6">
        {choices.map((choice) => (
          <button
            key={choice.name}
            onClick={() => handleChoice(choice)}
            className="w-28 sm:w-32 py-3 bg-blue-600 rounded-lg hover:bg-blue-500 text-xl sm:text-2xl"
          >
            {choice.emoji} {choice.name}
          </button>
        ))}
      </div>

      {/* Results */}
      {playerChoice && aiChoice && (
        <div className="flex flex-col items-center text-base sm:text-lg mb-4">
          <div className="flex gap-8 sm:gap-16 items-center text-4xl sm:text-6xl">
            <div className="flex flex-col items-center">
              <span className="text-xs sm:text-sm mb-2">You</span>
              <span>{playerChoice.emoji}</span>
            </div>
            <div className="flex flex-col items-center">
              <span className="text-xs sm:text-sm mb-2">AI</span>
              <span>{aiChoice.emoji}</span>
            </div>
          </div>
          <p className="mt-6 text-lg sm:text-2xl font-bold">{result}</p>
        </div>
      )}

      {/* Buttons */}
      <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 mt-6">
        <button
          onClick={resetGame}
          className="px-4 py-2 bg-red-600 rounded hover:bg-red-500"
        >
          Reset Round
        </button>
        <button
          onClick={resetScore}
          className="px-4 py-2 bg-yellow-600 rounded hover:bg-yellow-500"
        >
          Reset Score
        </button>
      </div>
    </div>
  );
}
