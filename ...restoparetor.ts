// 1. Rest Operator ...

function sum(...number: number[]): number {
    let total = 0;
    for (let num of number) {
        total += num;
    }
    return total;
}

console.log(sum(10, 20, 30));


// Rest with normal parameters
let x = 80;

function sumAll(first: number, ...number: number[]): number {
    let total = 0;
    for (let num of number) {
        total = total + first + num;
    }

    return total;
}

console.log(sum(x, 20, 30));