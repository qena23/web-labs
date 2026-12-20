import React from "react";
import ReactDOM from "react-dom";

function App() {
    const [name, setName] = React.useState("");
    const [heading, setHeading] = React.useState("");

    function submit(event) {
        event.preventDefault();
        setHeading(name.trim());
    }

    return (
        <form onSubmit={submit}>
            <h1>Hello {heading}</h1>
            <input placeholder="Your name" aria-label="Your name" value={name}
                   onChange={event => setName(event.target.value)} />
            <button type="submit">Submit</button>
        </form>
    );
}

ReactDOM.render(<App />, document.getElementById("root"));
