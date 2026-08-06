import { useState } from "react";

function App() {
  const [count, setVal] = useState(0);

  // Increase rating
  const addValue = () => {
    if (count >= 20) {
      alert("Rate can't go beyond 20");
      return;
    }
    
    setVal(count + 1);
  };

  // Decrease rating
  const decValue = () => {
    if (count <= 0) {
      alert("Rate can't go below 0");
      return;
    }

    setVal(count - 1);
  };

  return (
    <>
      <div style={{ textAlign: "center", marginTop: "50px" }}>
        <h1>Hello! This is the Counter</h1>
        <h3>Rate Your Experience (0 - 20)</h3>

        <h2>Rating: {count}</h2>

        <button onClick={addValue}>
          Add Rating
        </button>

        <button
          onClick={decValue}
          style={{ marginLeft: "10px" }}
        >
          Remove Rating
        </button>
      </div>
    </>
  );
}

export default App;