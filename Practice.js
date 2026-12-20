// Q1
let x = 5;
let y = x;
y++;
console.log(x, y);

//Answer : 5, 6

const arr1 = ["a", "b"];
const arr2 = [...arr1];
arr2[0] = "c";
console.log(arr1, arr2);

//Answer : ["c","b"] , ["c","b"]

const p1 = { id: 1 };
const p2 = { id: 1 };
console.log(p1 === p2);

//Object when created they point to the different memory location hence they are never equal when created new.
//Answer : False, both the object value are not the same

//Q4
const t = { items: [1, 2] };
const t2 = { ...t };
const t3 = structuredClone(t);
t2.items.push(3);
console.log(t.items);
console.log("Are they equal " + (t.items === t2.items));
console.log("Are they equal " + (t !== t2));

//Answer will be [1,2,3] // in the spread  operator it's a shallow copy

const config = { theme: "dark" };
config.theme = "light";
console.log(config.theme);

// This one will not throw an error
