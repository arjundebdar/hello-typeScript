// type User = string | boolean | number;

// let userOne: User = "Arjun";
// console.log(userOne)

// let userTwo: User = 102;
// console.log(userTwo);

// //union with function



// function userId(id: string | number) {
//     console.log(id)
// }

// userId(101)

//type alias with array
type addNumber = number[];
let scores: addNumber = [80, 30, 20];
console.log(scores)


//union with array

let listOfArray: (string | number | boolean)[] = ["Arjun", 100, true];
console.log(listOfArray)

type List = string | number | boolean; // alias with union

let arrayOfList: List[] = ["Arjun", "Basu"];
console.log(arrayOfList);

