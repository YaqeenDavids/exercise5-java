// TODO: Create a multiline string using template literals
let message = `Hello, World!
My name is Yaqeen davids.
I love programming in JavaScript.`

console.log(message)

// TODO: Create a function that uses template literals for HTML generation
const createCard = (title, description) => `
  <div class="card">
    <h2>${title}</h2>
    <p>${description}</p>
  </div>
`;

console.log(createCard("JavaScript", "Learn modern JavaScript features"));

// TODO: Convert regular functions to arrow functions
const add = (a, b) => a + b;

const greet = name => `Hello, ${name}!`;

console.log(add(5, 3));
console.log(greet("Yaqeen davids"));

// TODO: Use arrow functions with array methods
const numbers = [1, 2, 3, 4, 5];

const doubled = numbers.map(num => num * 2);
const evens = numbers.filter(num => num % 2 === 0);
const total = numbers.reduce((sum, num) => sum + num, 0);

console.log(doubled); // [2, 4, 6, 8, 10]
console.log(evens);   // [2, 4]
console.log(total);   // 15