let name = prompt("Введите имя:");
let age = prompt("Введите возраст:");


console.log("Пользователь: " + name + ", возраст: " + age);


let n1 = prompt("25 + 5 = ?");
let n2 = prompt("25 - 5 = ?");
let n3 = prompt("25 * 5 = ?");
let n4 = prompt("25 / 5 = ?");
let n5 = prompt("25 % 5 = ?");


console.log("25 + 5 = 30 (Ваш ответ: " + n1 + ")");
console.log("25 - 5 = 20 (Ваш ответ: " + n2 + ")");
console.log("25 * 5 = 125 (Ваш ответ: " + n3 + ")");
console.log("25 / 5 = 5 (Ваш ответ: " + n4 + ")");
console.log("25 % 5 = 0 (Ваш ответ: " + n5 + ")");

alert("Проверь консоль!");




let x = prompt("Первое число:");
let y = prompt("Второе число:");
let z = prompt("Третье число:");


let sum = Number(x) + Number(y) + Number(z);


let res = sum / 3;


alert("Среднее: " + res);