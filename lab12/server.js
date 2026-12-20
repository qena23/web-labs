const express = require("express");
const users = require("./users.json");

const app = express();
const port = process.env.PORT || 3000;

app.use(express.json());
app.use(express.static(__dirname + "/public"));

app.get("/api/users", (req, res) => {
    res.json({ data: users });
});

app.get("/api/users/:id", (req, res) => {
    const id = Number(req.params.id);
    if (!Number.isInteger(id) || id < 0) {
        return res.status(400).json({ error: "Некорректный ID" });
    }

    const user = users.find(item => item.id === id);
    if (!user) {
        return res.status(404).json({ error: "Пользователь не найден" });
    }
    res.json({ data: user });
});

app.post("/api/users", (req, res) => {
    const { name, job } = req.body || {};
    if (typeof name !== "string" || !name.trim() || typeof job !== "string" || !job.trim()) {
        return res.status(400).json({ error: "Укажите имя и должность" });
    }

    const user = {
        name: name.trim(),
        job: job.trim(),
        id: Math.floor(Math.random() * 1001),
        createdAt: new Date().toISOString()
    };
    res.status(201).json(user);
});

app.use((req, res) => {
    res.status(404).json({ error: "Страница не найдена" });
});

app.use((err, req, res, next) => {
    res.status(400).json({ error: "Некорректный запрос" });
});

const host = process.env.RENDER ? "0.0.0.0" : "127.0.0.1";

app.listen(port, host, () => {
    console.log(process.env.RENDER_EXTERNAL_URL || "Сайт запущен: http://127.0.0.1:" + port);
});
