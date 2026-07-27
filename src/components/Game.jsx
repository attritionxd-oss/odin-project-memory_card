import { useEffect, useState } from "react";
import { CHARTS } from "/src/constants/charts";
import "/src/styles/game.css";

export default function Game({ isDebugEnabled }) {
  const [selectedIds, setSelectedIds] = useState([]);
  const [score, setScore] = useState(0);
  const [bestScore, setBestScore] = useState(0);

  useEffect(() => {
    CHARTS.sort(() => Math.random() - 0.5);
  }, [selectedIds]);

  function resetGame() {
    if (score > bestScore) {
      setBestScore(score);
    }
    setScore(0);
    setSelectedIds([]);
  }

  function handleClick(chart) {
    const isAlreadySelected = selectedIds.includes(chart.id);

    if (isAlreadySelected) {
      resetGame();
    } else {
      setSelectedIds((prev) => [...prev, chart.id]);
      setScore((prev) => prev + 1);
    }
  }

  return (
    <main>
      <div className="game-header">
        <div className="title">
          <h1>Chart type memory game</h1>
          <p>
            Get points by clicking on an image but don't click on any more than
            once!
          </p>
        </div>
        <div className="metrics">
          <p>Score: {score}</p>
          <p>Best score: {bestScore}</p>
        </div>
      </div>
      <div className="charts-wrapper">
        {CHARTS.map((chart) => (
          <div
            className="chart tooltip-container"
            key={chart.id}
            name={chart.name}
            onClick={() => handleClick(chart)}
          >
            <span className="material-symbols-outlined chart-icon">
              {chart.name}
            </span>
            <span className="chart-title">
              {chart.title}
              {isDebugEnabled
                ? ` ${!selectedIds.includes(chart.id) ? "\u{274C}" : "\u{2705}"}`
                : ""}
            </span>
            <span
              className="tooltip-text"
              style={{ display: `${isDebugEnabled ? "inline" : "none"}` }}
            >
              {`${chart.title} is ${!selectedIds.includes(chart.id) ? "not selected" : "selected"}`}
            </span>
          </div>
        ))}
      </div>
    </main>
  );
}
