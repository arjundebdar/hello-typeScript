interface User {
    name: string,
    age: number
};

let user1: User = {
    name: "Arjun",
    age: 22
}
console.log(user1);

interface Product {
    name: string,
    price: number,
    quantity: number
};

let productOne: Product = {
    name: "apple",
    price: 20,
    quantity: 20
};
console.log(productOne)

interface Employee {
    id: number | string,
    name: string,
    salary: number
};

let employee1: Employee = {
    id: 101,
    name: "Arjun",
    salary: 20000
}
console.log(employee1)

let employee2: Employee = {
    id: 102,
    name: "Basu",
    salary: 20000
}
console.log(employee2);

interface Mobile {
    brand: string,
    model: string,
    price: number,
    is5G: true
}
let mobile: Mobile = {
    brand: "smasung",
    model: "A51",
    price: 55000,
    is5G: true
};
console.log(mobile)