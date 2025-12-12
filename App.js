import React, { useState } from "react";

function App() {
  const [count, setCount] = useState(0);
  const [isVisible, setIsVisible] = useState(true);
  const [btnText, setBtnText] = useState("Show Message");
  const [color, setColor] = useState("black");

  const toggleVisibility = () => {
    setIsVisible(!isVisible);
    setBtnText(isVisible ? "Show Message" : "Hide Message");
  };

  return (
    <div style={{ padding: "40px" }}>
      <h1>React Hooks Assignment</h1>

      {/* Counter Section */}
      <h2>Counter: {count}</h2>
      <button onClick={() => setCount(count + 1)}>Increment</button>
      <button onClick={() => setCount(count - 1)} style={{ margin: "0 10px" }}>
        Decrement
      </button>
      <button onClick={() => setCount(0)}>Reset</button>

      <hr />

      {/* Hide / Show Section */}
      <button onClick={toggleVisibility}>{btnText}</button>

      {isVisible && (
        <h3 style={{ color: color, marginTop: "20px" }}>
          This is a sample message!
        </h3>
      )}

      <hr />

      {/* Color Change Section */}
      <h3>Change Text Color</h3>
      <button onClick={() => setColor("red")}>Red</button>
      <button onClick={() => setColor("green")} style={{ margin: "0 10px" }}>
        Green
      </button>
      <button onClick={() => setColor("blue")}>Blue</button>
    </div>
  );
}

export default App;
