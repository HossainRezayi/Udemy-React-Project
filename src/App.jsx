import { useState } from "react";
import "./App.css";

export default function App() {
  return (
    <div>
      <Counter />
    </div>
  );
}

function Counter() {
  const [count, setcount] = useState(0);
  const [step, setStep] = useState(1);

  function handleStats() {
    setcount(0);
    setStep(1);
  }

  const date = new Date();
  date.setDate(date.getDate() + count);

  return (
    <div className="count">
      <div>
        <input
          type="range"
          min="0"
          max="10"
          value={step}
          onChange={(s) => setStep(Number(s.target.value))}
        />
        <span>{step}</span>
      </div>
      <div className="flex">
        <button onClick={() => setcount((s) => s - step)}>-</button>
        <input
          type="number"
          value={count}
          onChange={(e) => setcount(e.target.value)}
        />
        <button onClick={() => setcount((s) => s + step)}>+</button>
      </div>

      <p>
        <span>
          {count === 0
            ? "today is "
            : count > 0
            ? `${count} days form today is `
            : `${Math.abs(count)} days ago was `}
        </span>
        <span>{date.toDateString()}</span>
      </p>
      {count !== 0 || step !== 1 ? (
        <button onClick={handleStats}>Reset</button>
      ) : null}
    </div>
  );
}
