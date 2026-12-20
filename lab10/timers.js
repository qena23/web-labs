console.log("Запуск таймеров");

setTimeout(function () {
    console.log("setTimeout: прошло 0,5 секунды");
}, 500);

let count = 0;
let timer = setInterval(function () {
    count++;
    console.log("setInterval: прошло секунд — " + count);

    if (count === 3) {
        clearInterval(timer);
        console.log("Таймер остановлен");
    }
}, 1000);
