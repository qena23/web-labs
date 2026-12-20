import React from "react";
import ReactDOM from "react-dom";

const surname = "Крылов";
const name = "Алексей";
const luckyNumber = 10;

ReactDOM.render(
    <div>
        <h1 style={{ color: "teal", fontSize: "36px" }}>Привет, {surname} {name}!</h1>
        <p>Твоё счастливое число — {luckyNumber}</p>
    </div>,
    document.getElementById("root")
);
