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
  const [count, setCount] = useState(0);

  const today = new Date();
  today.setDate(today.getDate() + count);

  return (
    <div>
      <div>
        <button onClick={() => setStep((s) => s - 1)}>-</button>
        <span>Step: {step}</span>
        <button onClick={() => setStep((s) => s + 1)}>+</button>
      </div>
      <div>
        <button onClick={() => setCount((s) => s - step)}>-</button>
        <span>Count: {count}</span>
        <button onClick={() => setCount((s) => s + step)}>+</button>
      </div>
      <p>
        {count === 0
          ? "Today is " + today.toDateString()
          : count > 0
            ? count + " days from today is " + today.toDateString()
            : count * -1 + " days ago was " + today.toDateString()}
      </p>
    </div>
  );
}

function Counterr() {
  const today = new Date();

  return <div>{today.toString()}</div>;
}
