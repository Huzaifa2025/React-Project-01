import React, { useState } from 'react';
import './App.css';

const App = () => {
  const [count, setCount] = useState(0);
  const [step, setStep] = useState(1);

  return (
    <div className="card">
      <h2>Counter</h2>

      <h1>{count}</h1>

      <input
        type="number"
        value={step}
        onChange={(e) => setStep(Number(e.target.value))}
        placeholder="Step"
      />

      <div className="buttons">
        <button onClick={() => setCount(count - step)}>-</button>
        <button onClick={() => setCount(count + step)}>+</button>
      </div>

      <button className="reset" onClick={() => setCount(0)}>
        Reset
      </button>
    </div>
  );
};

export default App;