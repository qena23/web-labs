import React from "react";
import ReactDOM from "react-dom";

function Counter() {
    const [count, setCount] = React.useState(0);

    return (
        <div>
            <h1>{count}</h1>
            <button onClick={() => setCount(count - 1)}>-</button>
            <button onClick={() => setCount(count + 1)}>+</button>
        </div>
    );
}

ReactDOM.render(<Counter />, document.getElementById("root"));
