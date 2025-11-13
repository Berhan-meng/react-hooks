import React, { useState } from "react";

function IncreaseDecreaseCount() {
  // Initialize state with initial count value of 0
  const [count, setCount] = useState(0);

  // Function to increase count
  const handleIncrease = () => {
    setCount((prevCount) => prevCount + 1);
  };

  // Function to decrease count
  const handleDecrease = () => {
    setCount((prevCount) => prevCount - 1);
  };

  // Function to reset count to 0
  const handleReset = () => {
    setCount(0);
  };

  return (
    <div
      className="question3"
    >
      <h1>Question 3</h1>
      <h2>Count: {count}</h2>

      <button
        className="click-btn"
        onClick={handleIncrease}
        style={{ marginRight: "10px" }}
      >
        Increase
      </button>

      <button
        className="click-btn"
        onClick={handleDecrease}
        style={{ marginRight: "10px" }}
      >
        Decrease
      </button>

      <button className="click-btn" onClick={handleReset}>
        Reset
      </button>
    </div>
  );
}

export default IncreaseDecreaseCount;
