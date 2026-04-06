import React, { useState } from "react";

const App = () => {
  const [userMove, setUserMove] = useState("");
  const [computerMove, setComputerMove] = useState("");
  const [result, setResult] = useState("");

  const [rounds, setRounds] = useState(0);
  const [history, setHistory] = useState([]);
  const [streak, setStreak] = useState(0);

  function handleClick(move) {
    setUserMove(move);
    generateComputerMove(move);
  }

  function generateComputerMove(userChoice) {
    const random = Math.random();
    let compMove = "";

    if (random < 0.33) compMove = "🪨";
    else if (random < 0.66) compMove = "📄";
    else compMove = "✂️";

    setComputerMove(compMove);
    decideWinner(userChoice, compMove);
  }

  function decideWinner(user, computer) {
    let gameResult = "";

    if (user === computer) {
      gameResult = "Draw 🤝";
      setStreak(0);
    } else if (
      (user === "🪨" && computer === "✂️") ||
      (user === "📄" && computer === "🪨") ||
      (user === "✂️" && computer === "📄")
    ) {
      gameResult = "You Win 🎉";
      setStreak(prev => prev + 1);
    } else {
      gameResult = "Computer Wins 💻";
      setStreak(0);
    }

    setResult(gameResult);
    setRounds(prev => prev + 1);

    setHistory(prev => [
      { user, computer, result: gameResult },
      ...prev
    ]);
  }

  function resetGame() {
    setUserMove("");
    setComputerMove("");
    setResult("");
    setRounds(0);
    setHistory([]);
    setStreak(0);
  }

  return (
    <div style={{ textAlign: "center" }}>
      <h1>Rock Paper Scissors</h1>

      <h2>Round: {rounds}</h2>
      <h3>🔥 Win Streak: {streak}</h3>

      <h2>Computer: You</h2>
      <h2>{userMove} :  {computerMove}</h2>

      <h2>{result}</h2>

      <button onClick={() => handleClick("🪨")}>🪨</button>
      <button onClick={() => handleClick("📄")}>📄</button>
      <button onClick={() => handleClick("✂️")}>✂️</button>

      <br /><br />
      <button onClick={resetGame}>🔄 Reset Game</button>

      <h2>Move History</h2>
      <ul style={{ listStyle: "none", padding: 0 }}>
        {history.map((item, index) => (
          <li key={index}>
            You: {item.user} | Computer: {item.computer} → {item.result}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default App;