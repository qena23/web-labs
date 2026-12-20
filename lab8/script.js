function love() {
    let firstName = prompt("Введите первое имя");
    if (!firstName || !firstName.trim()) return;

    let secondName = prompt("Введите второе имя");
    if (!secondName || !secondName.trim()) return;

    let result = Math.floor(Math.random() * 101);
    let message = firstName.trim() + " подходит к " + secondName.trim() + " на " + result + " процентов!";
    document.getElementById("loveResult").textContent = message;
    alert(message);
}

function bmi() {
    let weight = prompt("Введите вес в килограммах");
    if (weight === null) return;
    let height = prompt("Введите рост в сантиметрах");
    if (height === null) return;

    weight = Number(weight.replace(",", "."));
    height = Number(height.replace(",", "."));
    if (!Number.isFinite(weight) || !Number.isFinite(height) || weight <= 0 || height <= 0) {
        alert("Введите положительные числа.");
        return;
    }

    let index = weight * 10000 / (height ** 2);
    let result;
    if (index <= 18.5) {
        result = "Недостаточный вес";
    } else if (index <= 25) {
        result = "Нормально";
    } else if (index <= 30) {
        result = "У вас излишек веса";
    } else {
        result = "Ожирение";
    }

    document.getElementById("bmiResult").textContent = "ИМТ: " + index.toFixed(2) + ". " + result;
    alert(result);
}

function checkYear() {
    let input = prompt("Введите год");
    if (input === null) return;

    let year = Number(input);
    if (!Number.isInteger(year) || year <= 0) {
        alert("Введите целый положительный год.");
        return;
    }

    let result;
    if (year % 400 === 0 || (year % 4 === 0 && year % 100 !== 0)) {
        result = "Високосный год";
    } else {
        result = "Не является високосным";
    }
    document.getElementById("yearResult").textContent = year + " — " + result;
    alert(result);
}

let names = ["Дима", "Катя", "Петр", "Лена"];
document.getElementById("people").textContent = names.join(", ");

function dinner(people) {
    let i = Math.floor(Math.random() * people.length);
    let result = "Оплачивать будет " + people[i];
    document.getElementById("dinnerResult").textContent = result;
    alert(result);
}
