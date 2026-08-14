"use strict";
function printUser(name, age) {
    return `${name} is ${age} years old`;
}
;
console.log(printUser("Amina", 22));
let productName = "Laptop";
let price = 45000;
let isAvailable = true;
console.log(`${productName} cost ${price} and is Available : ${isAvailable}`);
let arr = ["Amina", "Rahim", "Karim", "Salma", "Rafi"];
console.log(arr.length);
let personDitels = ["Amina", 22];
let [useName, age] = personDitels;
console.log(`${useName} is ${age} years old.`);
let userInfo = {
    name: "Amina",
    email: "Not provided"
};
let { name, email } = userInfo;
console.log(`Name : ${name}, Email : ${email}`);
function even(num) {
    if (num % 2 === 0) {
        return true;
    }
    return false;
}
console.log(even(8));
function sumAllNumber(...numbers) {
    let sum = 0;
    for (let i = 0; i < numbers.length; i++) {
        sum += numbers[i];
    }
    return sum;
}
console.log(sumAllNumber(1, 2, 3, 4));
let arr1 = [1, 2, 3];
let arr2 = [4, 5, 6];
let arr3 = [...arr1, ...arr2];
console.log(arr3);
function isPositive(num) {
    return num > 0 ? "Positive" : "Negative";
}
;
console.log(isPositive(8));
let userNameInfo = undefined;
let displayName = userNameInfo ?? "Guest";
console.log(displayName);
// 1. Rest Operator ...
function sum(...number) {
    let total = 0;
    for (let num of number) {
        total += num;
    }
    return total;
}
console.log(sum(10, 20, 30));
// Rest with normal parameters
let x = 80;
function sumAll(first, ...number) {
    let total = 0;
    for (let num of number) {
        total = total + first + num;
    }
    return total;
}
console.log(sum(x, 20, 30));
