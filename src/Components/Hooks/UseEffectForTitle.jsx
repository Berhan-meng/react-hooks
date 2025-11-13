import React, { useState, useEffect } from "react";

function UseEffectForTitle() {
  // The count state
  const [count, setCount] = useState(0);

  // useEffect #1 Runs only once when the component is first mounted
  useEffect(() => {
    alert("Component is mounted");
  }, []);

  // useEffect #2 — updating document title every time 'count' changes,
  useEffect(() => {
    document.title = `Count: ${count}`;
  }, [count]);

  // Function to increase count
  const handleIncrease = () => {
    setCount((prevCount) => prevCount + 1);
  };

  return (
    <div className="useeffect question4">
      <h1>Question 4</h1>
      <button className="click-btn" onClick={handleIncrease}>
        Click Me!
      </button>
      <h2>Count: {count}</h2>
    </div>
  );
}

export default UseEffectForTitle;
