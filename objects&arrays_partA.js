// Q1
const { name, age = 30 } = { name: "Ram" };
console.log(name, age);

//Answer : Ram 30. Object destructuring. Unpacking the values

// Q2
const { title: jobTitle } = { title: "Developer" };
console.log(jobTitle);
console.log(title);

//Answer : Developer fot the jobTitle console.log value and
// title is not defined.

// Q3
const [a, , c] = [10, 20, 30];
console.log(a, c);
//Answer : Value of A and C will be printed

// Q4
const base = { theme: "dark", size: "M" };
const x = { ...base, theme: "light" }; //
const y = { theme: "light", ...base };
console.log(x.theme, y.theme);

//Answer console.log for thr x.theme will be light and for y.theme will be dark.

// Q5
const user = { address: null };
console.log(user.address?.city);
console.log(user.address?.city ?? "No city");
console.log(user.address.city);

//Answeer to this console.log will be
// undefined, No city , typerror cannot read properties of null

// Q6
const { id, ...rest } = { id: 1, name: "Ram", dept: "HR" };
console.log(rest);
//Answer console.log will print name and dept with their keys
