const log = document.getElementById("log");
const button = document.getElementById("run");

button.onclick = function () {
    button.disabled = true;
    log.textContent = "Запуск таймеров";
    setTimeout(function () {
        log.textContent += "\nsetTimeout: прошло 0,5 секунды";
    }, 500);

    let count = 0;
    const timer = setInterval(function () {
        count++;
        log.textContent += "\nsetInterval: прошло секунд — " + count;
        if (count === 3) {
            clearInterval(timer);
            log.textContent += "\nТаймер остановлен";
            button.disabled = false;
        }
    }, 1000);
};

dayjs.locale("ru");
document.querySelector("form").onsubmit = function (event) {
    event.preventDefault();
    const date = dayjs(document.getElementById("start").value);
    const days = Number(document.getElementById("days").value);
    const end = date.add(days, "day");
    document.getElementById("result").textContent = "Сдать до: " + end.format("DD.MM.YYYY, dddd");
};
