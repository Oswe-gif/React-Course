import { useState } from "react";

export default function App() {
  // Counter only renders once because the component has no state and does not re-render
  return (
    <div className="App">
      <Counter />
      <Counterr></Counterr>
    </div>
  );
}

function Counter() {
  const [step, setStep] = useState(1);
  const [count, setCount] = useState("0");

  const countNum = Number(count) || 0;
  const today = new Date();
  today.setDate(today.getDate() + countNum);

  function handleReset() {
    setStep(1);
    setCount("0");
  }

  function handleInputCount(e) {
    setCount(e.target.value);
  }

  return (
    <div>
      <Counterr></Counterr>
      <div>
        <input
          type="range"
          min="0"
          max="10"
          value={step}
          onChange={(e) => setStep(Number(e.target.value))}
        ></input>
        <span>Step: {step}</span>
        {/*
        <button onClick={() => setStep((s) => s - 1)}>-</button>
        <span>Step: {step}</span>
        <button onClick={() => setStep((s) => s + 1)}>+</button>
        */}
      </div>
      <div>
        <button onClick={() => setCount(String(countNum - step))}>-</button>
        {/*<span>Count: {count}</span>*/}
        <input
          type="text"
          value={count}
          onChange={(e) => handleInputCount(e)}
        ></input>
        <button onClick={() => setCount(String(countNum + step))}>+</button>
      </div>
      <p>
        {countNum === 0
          ? "Today is " + today.toDateString()
          : countNum > 0
            ? countNum + " days from today is " + today.toDateString()
            : countNum * -1 + " days ago was " + today.toDateString()}
      </p>
      <button onClick={handleReset}>Reset</button>
    </div>
  );
}

function Counterr() {
  const today = new Date();

  return <div>{today.toString()}</div>;
}
