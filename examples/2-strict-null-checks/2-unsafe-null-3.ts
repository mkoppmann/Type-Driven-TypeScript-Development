type User = { name: string; age: number }
const loggedInUsername = "Bob";
const users = [{ name: "Alice", age: 19 }]

const loggedInUser = users.find((u) => u.name === loggedInUsername);
console.log(loggedInUser.age);
