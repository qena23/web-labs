function show(text) {
    console.log(text);
    document.getElementById("result").textContent += text + "\n";
}

show("Привет, мир!");

let a = 17;
let b = 4;
show("a = " + a);
show("b = " + b);
show("Сложение: " + (a + b));
show("Вычитание: " + (a - b));
show("Умножение: " + a * b);
show("Деление: " + a / b);
show("Квадрат числа a: " + a ** 2);
show("Остаток от деления: " + a % b);

let x = a;
x++;
show("Увеличение на 1: " + x);
x--;
show("Уменьшение на 1: " + x);

let word = "JavaScript";
show("Верхний регистр: " + word.toUpperCase());
show("Нижний регистр: " + word.toLowerCase());

let minutes = 90 * 3;
let hours = Math.floor(minutes / 60);
let time = hours + " ч " + minutes % 60 + " мин";
console.log("Задание 1:", time);
document.getElementById("time").textContent = time;

let change = 500 - 48 * 5;
console.log("Задание 2:", change, "руб.");
document.getElementById("change").textContent = change + " руб.";
