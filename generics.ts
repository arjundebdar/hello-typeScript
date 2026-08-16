function getValue<T>(vlaue: T): T {
    return vlaue;
};

console.log(getValue("Arjun"))
console.log(getValue(2020))

//generic with arr

function getArrayValue<T>(item: T[]): T {
    return item[0]
};

console.log(getArrayValue([10, 20, 30, 40, 85]))

function identity<T>(value: T): T {
    return value
};

console.log(identity("Arjun"))
console.log(identity(1010))

function getFirst<T>(value: T[]): T {
    return value[0]
}

console.log(getFirst([20, 30]))
console.log(getFirst(["A", "B"]))

function createBox<T>(value: T): { value: T } {
    return { value }
}

console.log(createBox("book"));

function createPair<T, U>(name: T, age: U): { name: T, age: U } {
    return { name, age }
};

console.log(createPair("Arjun", 22))


//advanced generic topic

function add<T extends { length: number }>(value: T): number {
    return value.length;
}

console.log(add("Hello"))

function plus<T extends number, U extends number>(value1: T, value2: U): number {
    return value1 + value2;
}

console.log(plus(10, 20))
console.log(plus(100, 20))