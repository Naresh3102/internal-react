import React, { useState } from "react";

const Counter = React.memo(() => {
  const [first, setFirst] = useState(0);
  const [first1, third] = useState(0);
  const [first2, fourth] = useState(0);
  const [first3, second3] = useState(0);

  function increment(event) {
    if (first === 100) return;
    setFirst(first + 1);
  }

  function incrementBy2() {
    // State Scheduling
    // State Batching
    setFirst((prevState) => prevState + 1);
    setFirst((prevState) => prevState + 1);
  }

  function decrement() {
    if (first === 0) return;
    setFirst(first - 1);
  }

  function incrementByValue(num) {
    setFirst(first + num);
  }

  console.log("Redendered");
  return (
    <div>
      <h1>Counter</h1>
      <p>Count : {first}</p>
      {first === 100 && <p>Can't increment above 100</p>}
      <button onClick={increment} disabled={first === 100}>
        Increment
      </button>
      <button onClick={() => setFirst(first - 1)}>Decrement</button>

      <button onClick={incrementBy2}>Increment By 2</button>
      <button onClick={() => incrementByValue(5)}>Increment 5</button>
      <button onClick={() => incrementByValue(10)}>Increment 10</button>
    </div>
  );
});

export default Counter;
