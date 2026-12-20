import React from "react";
import ReactDOM from "react-dom";

function Greeting() {
    const hour = new Date().getHours();
    if (hour < 12) {
        return <h1>Good Morning</h1>;
    }
    if (hour < 18) {
        return <h1>Good Afternoon</h1>;
    }
    return <h1>Good Night</h1>;
}

ReactDOM.render(<Greeting />, document.getElementById("root"));
