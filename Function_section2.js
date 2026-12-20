//Q1

console.log(double(4));
function double(n) {
  return n * 2;
}

//Answer: 8,  this will return answer 8. We can call the function before decalring the function since it is defined using standard function and it's not an arrow function. With arrow function we can't do this.

//Q2

console.log(triple(4));
const triple = (n) => n * 3;

//Answer : Here we are using the arrow function so it can't be invoked before the declaration. Arrow function are not hoisted

//Q3

const square = (n) => {
  return n * n;
};
console.log(square(5));

//Asnwer : 25

// Q4
const makeUser = () => ({ name: "Ram" }); // Passed inside the parantheses otherwise JS read part of the code and value is not returned. THis is used in react so rememeber this
console.log(makeUser());

// This will call the function with any parameters passed in and Return Ram.

// Q5
function greet(name = "Guest") {
  return `Hi ${name}`;
}
console.log(greet(), greet(undefined), greet(null));

// Answer :  Hi Guest, Hi Guest , Hi null.
// Second one where undefined is passed default value will kick and value will be Hi Guest

function sayHi() {
  return "hi";
}
const a = sayHi;
const b = sayHi();
console.log(typeof a, typeof b);

//Answer : function , string
