function printName(obj: { first: string, last?: string }) {
    console.log(`${obj.first} ${obj.last}`);
}

printName({ first: "Bob" });
printName({ first: "Alice", last: "Alisson" });
