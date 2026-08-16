//type alias
/**
 * work : a type alias lets create own type name for a type
 *
 */


//basic syntex :
// type UserName = string;

// let userName: UserName = "Arjun";
// console.log(userName);

// type Value = number; //type alias

// let number: Value = 100;
// console.log(number)

// /**
//  * break type alias
//  * use type keyword for made custome type
//  * decelare type name always upprecase name.
//  * The custome type internally just a string
//  *
//  */

// //create object type alias
// type User = {
//     name: string,
//     age: number,
//     isActive: boolean,
//     email?: string
// }

// let user: User = {
//     name: "Arjun",
//     age: 22,
//     isActive: true,
// }


// type DetailsOfStudent = {
//     name: string,
//     age: number,
//     class: string
// }

// let student1: DetailsOfStudent = {
//     name: "Arjun",
//     age: 22,
//     class: "five",
// }

// console.log(student1.class);

// type Id = string | number

// let employId: Id = 101;
// console.log(employId)


// type CarDatils = {
//     brand: string,
//     model: string,
//     year: number
// };

// let car1: CarDatils = {
//     brand: "Bmw",
//     model: "Special Edition",
//     year: 2023
// }
// console.log(car1)

// let car2: CarDatils = {
//     brand: "Toyta",
//     model: "Special Edition",
//     year: 2023
// };
// console.log(typeof car2.year)


// //type alias with function

// type USER = {
//     name: string,
//     age: number
// }

// // function printUser()

// function add(a: number, b: number): number {
//     return a + b;
// }

// console.log(add(2, 2))


// type Addfunction = (a: number, b: number) => number;

// let sub: Addfunction = (a, b) => {
//     return a + b;
// };

//type alias with union
type Id = string | number;
let userId: Id;

userId = 101;
userId = "USER101";

console.log(userId)

