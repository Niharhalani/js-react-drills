//Task 1
const formatName = (first, last) => {
  const fullname = `${first} ${last ?? ""}`.trim();
  return `${fullname}`;
};

console.log(formatName("Nihar", undefined));

//Task 2
const double = (n) => n * 2; //given: use this to test

const applyTwice = (fn, x) => {
  const result = fn(x);
  const twice = fn(result);
  return twice;
};

console.log(applyTwice(double, 3));

//alternative scenario in one liner

const applyTwice1 = (fn, x) => fn(fn(x));

console.log(applyTwice1(double, 3));

//Task 3
//Function factory, this is the function which return the function in return. A function returning a function is called function factory.

const makeGreeter = (greeting) => {
  return (name) => `${greeting} ${name}`;
};

const sayHello = makeGreeter("Hello");
console.log(sayHello("RAM"));

//Notes: I made a mistake here that I return the factory function by creating a variable and assigning this sub function to it without let and also did this in return instead of assinging that to a variable and then returning it.

//Task 4
function changeDept(list, id, newDept) {
  for (const emp of list) {
    if (emp.id === id) emp.dept = newDept; // ← changes the original object!
  }
  return list; // ← returns the SAME array
}

// This will change the orginal object and that means it will change the original list which was passed in. Since the  list is not deep copied to a new list and then chnaged the object

function changeDeptPure(list, id, newDept) {
  const updatedList = list.map((emp) => {
    if (emp.id === id) {
      return { ...emp, dept: newDept };
    }
    return emp;
  });

  return updatedList;
}

//Q5
//Calling the function here directly will run the function first and value will be passed in.
//test changes
function button(onClick) {
  console.log("clicked");
  onClick();
}

function handler() {
  console.log("handler ran");
}

button(handler);
