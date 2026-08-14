/**
 * what is Destructuring?
 * ans :Extract values from arrays or objects into variables.
 * (অর্থ্যাৎ array এর value কে variable হিসেবে ব্যবহার করে।);
 * ...rest is collecting the remaining elements.
 * 
 */

// 6. Array Destructuring
const numbers: number[] = [10, 20, 30, 40, 50];
let [first, second, ...rest] = numbers;
console.log(first)
console.log(second)
console.log(rest)


// Object Destructuring
// const user: {
//     name: string,
//     age: number,
//     city: string
// } = {
//     name: "Arjun",
//     age: 25,
//     city: "Dhaka"
// };

// let { name, age, city } = user;
// console.log(name)

const user1 = {
    name: "Arjun",
    age: 25,
    city: "Dhaka",
    language: ["html", "Css", "JavaScript", "TypeScript"]
};

let { name: userName, age, ...otherInfo } = user1

console.log(otherInfo)
