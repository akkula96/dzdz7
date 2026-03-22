var text = "java"
var number = 123
console.log (undefined)
console.log (false)
console.log (true)
console.log (NaN)
console.log (number)
console.log (text)

var price = Number(prompt("Cумма покупки в $:"));
var discount = 0;

if (price < 100) {
    discount = 0;
}   else if (price >= 100 && price < 500) {
    discount = 5;
}   else if (price >= 500 && price < 1000) {
    discount = 10;
}   else if (price >= 1000) {
    discount = 15;
}

var total = price - (price * discount / 100);

console.log("Сумма покупки: $" + price);
console.log("Скидка:" + discount + "%");
console.log("Итоговая сумма: $" + total);