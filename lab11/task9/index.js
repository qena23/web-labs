import React from "react";
import ReactDOM from "react-dom";

function getTime() {
    return new Date().toLocaleTimeString("ru-RU", { timeZone: "Asia/Novokuznetsk" });
}

function Clock() {
    const [time, setTime] = React.useState(getTime);

    function updateTime() {
        setTime(getTime());
    }

    React.useEffect(() => {
        const timer = setInterval(updateTime, 1000);
        return () => clearInterval(timer);
    }, []);

    return (
        <div>
            <p>Кемерово</p>
            <h1>{time}</h1>
            <button onClick={updateTime}>Get Time</button>
        </div>
    );
}

ReactDOM.render(<Clock />, document.getElementById("root"));
