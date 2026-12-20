const request = document.getElementById("request");
const statusCode = document.getElementById("status");
const response = document.getElementById("response");

async function send(method, url, data) {
    request.textContent = method + " " + url;
    const options = { method };

    if (data) {
        options.headers = { "Content-Type": "application/json" };
        options.body = JSON.stringify(data);
        request.textContent += "\n" + JSON.stringify(data, null, 2);
    }

    statusCode.textContent = "";
    response.textContent = "Загрузка…";
    try {
        const result = typeof demoRequest === "function"
            ? demoRequest(url, options)
            : await fetch(url, options);
        const json = await result.json();
        statusCode.textContent = result.status;
        statusCode.style.color = result.ok ? "green" : "crimson";
        response.textContent = JSON.stringify(json, null, 2);
    } catch {
        response.textContent = "Проверьте, запущен ли сервер.";
    }
}

document.getElementById("list").onclick = function () {
    send("GET", "/api/users");
};

document.getElementById("search").onsubmit = function (event) {
    event.preventDefault();
    const id = document.getElementById("id").value.trim();
    if (!id) {
        alert("Введите ID пользователя");
        return;
    }
    send("GET", "/api/users/" + encodeURIComponent(id));
};

document.getElementById("create").onsubmit = function (event) {
    event.preventDefault();
    const name = document.getElementById("name").value;
    const job = document.getElementById("job").value;
    send("POST", "/api/users", { name, job });
};

send("GET", "/api/users/2");
