import React from "react";
import ReactDOM from "react-dom";

function Contact(props) {
    return (
        <div className="contact">
            <h2>{props.name}</h2>
            <img src={props.photo} alt={props.name} width="100" height="100" />
            <p>{props.phone}</p>
            <p>{props.email}</p>
        </div>
    );
}

ReactDOM.render(
    <div className="contacts">
        <Contact name="Алексей Крылов" photo="avatar1.jpg" phone="+7 000 111-22-33" email="alex@example.com" />
        <Contact name="Анна Белова" photo="avatar2.jpg" phone="+7 000 222-33-44" email="anna@example.com" />
        <Contact name="Илья Орлов" photo="avatar3.jpg" phone="+7 000 333-44-55" email="ilya@example.com" />
    </div>,
    document.getElementById("root")
);
