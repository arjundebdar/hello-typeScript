// 2. Spread Operator ...
let number1: number[] = [10, 20, 30];
console.log(number1)
let number2: number[] = [...number1];
number2.push(40)
console.log(number2)

// Combining arrays
const frontend: string[] = ["HTML", "CSS"];
console.log(frontend)
const backend: string[] = ["Node", "Express"];
backend.push("Python")
console.log(backend)
let fullStuck: string[] = [...frontend, ...backend];
fullStuck.push("JavaScript")
console.log(fullStuck);

// 4. Spread With Objects
/**
 * Spread also works with objects.
 * The Spread Operator (...) is used to expand/unpack the elements of an array.
 * also expand or unpack the properties of an object.
 * Spread = খুলে ছড়িয়ে দেওয়া
 * 
 */

const user: {
    name: string,
    age: number
} = {
    name: "Arjun",
    age: 25
};
let updatedUser = {
    ...user,
    age: 26,
    hasEmail: false,
    isActive: true
};
console.log(updatedUser)


// 1. Spread with Arrays
let arr1: number[] = [1, 2, 3];
let arr2: number[] = [4, 5, 6];
let arr3 = [...arr1, ...arr2]
console.log(arr3)

//shallo copy an array
let numbersOfArray: number = [10, 20, 30];
let copy: number[] = [...numbersOfArray];
console.log(copy)
//This creates a new array.

let numbers: number[] = [2, 3, 4];
let newNumbers: number[] = [1, ...numbers, 2]
console.log(newNumbers)

let fruits1: string[] = ["Apple", "Banana"];
let fruits2: string[] = ["Mango", "Orange"];
// Create fruits3 using spread.
let fruits3: string = [...fruits1, ...fruits2];
console.log(fruits3)

// Problem 2 — Add at Beginning
let number: number[] = [20, 30, 40];
let newNumber: number[] = [10, 20, 30, 40, ...number];
console.log(newNumber)
console.log(number)