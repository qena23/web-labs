const dayjs = require("dayjs");
require("dayjs/locale/ru");
dayjs.locale("ru");

const start = process.argv[2] || "2026-09-01";
const days = Number(process.argv[3] || 14);
const date = dayjs(start);

if (!date.isValid() || date.format("YYYY-MM-DD") !== start) {
    console.log("Введите существующую дату в формате ГГГГ-ММ-ДД.");
} else if (!Number.isInteger(days) || days < 0) {
    console.log("Количество дней должно быть целым и неотрицательным.");
} else {
    const end = date.add(days, "day");
    console.log("Дата выдачи: " + date.format("DD.MM.YYYY"));
    console.log("Срок в днях: " + days);
    console.log("Сдать до: " + end.format("DD.MM.YYYY, dddd"));
}
