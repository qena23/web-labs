const users = [
    {
        "id": 1,
        "email": "george.bluth@reqres.in",
        "first_name": "George",
        "last_name": "Bluth",
        "avatar": "https://reqres.in/img/faces/1-image.jpg"
    },
    {
        "id": 2,
        "email": "janet.weaver@reqres.in",
        "first_name": "Janet",
        "last_name": "Weaver",
        "avatar": "https://reqres.in/img/faces/2-image.jpg"
    },
    {
        "id": 3,
        "email": "emma.wong@reqres.in",
        "first_name": "Emma",
        "last_name": "Wong",
        "avatar": "https://reqres.in/img/faces/3-image.jpg"
    },
    {
        "id": 4,
        "email": "eve.holt@reqres.in",
        "first_name": "Eve",
        "last_name": "Holt",
        "avatar": "https://reqres.in/img/faces/4-image.jpg"
    },
    {
        "id": 5,
        "email": "charles.morris@reqres.in",
        "first_name": "Charles",
        "last_name": "Morris",
        "avatar": "https://reqres.in/img/faces/5-image.jpg"
    },
    {
        "id": 6,
        "email": "tracey.ramos@reqres.in",
        "first_name": "Tracey",
        "last_name": "Ramos",
        "avatar": "https://reqres.in/img/faces/6-image.jpg"
    }
];

function demoRequest(url, options) {
    if (options.method === 'POST') {
        const { name, job } = JSON.parse(options.body);
        if (!name.trim() || !job.trim()) {
            return Response.json({ error: 'Укажите имя и должность' }, { status: 400 });
        }
        return Response.json({
            name: name.trim(),
            job: job.trim(),
            id: Math.floor(Math.random() * 1001),
            createdAt: new Date().toISOString()
        }, { status: 201 });
    }

    if (url === '/api/users') {
        return Response.json({ data: users });
    }

    const id = Number(url.split('/').pop());
    if (!Number.isInteger(id) || id < 0) {
        return Response.json({ error: 'Некорректный ID' }, { status: 400 });
    }
    const user = users.find(item => item.id === id);
    if (!user) {
        return Response.json({ error: 'Пользователь не найден' }, { status: 404 });
    }
    return Response.json({ data: user });
}
