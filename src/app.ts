const student = {
  name: "Alice",
  age: 21,
};

function printUser(user: { name: string; age: number }): void {
  console.log(`${user.name} is ${user.age} years old`);
}

printUser(student);

// type alias
type User = {
  name: string;
  age: number;
};

function showUser(user: User) {
  console.log(user.name);
}

showUser({ name: "book", age: 25 });

// product type
type product = {
  id: number;
  name: string;
  price: number;
  description?: string;
};

const item1: product = {
  id: 1,
  name: "Abu Saeed",
  price: 200,
  description: "Hello Bangladesh ",
};

const item2: product = {
  id: 1,
  name: "Abu Saeed",
  price: 200,
};
