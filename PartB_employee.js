let employees = [
  { id: 1, name: "Ram", dept: "Information Technology" },
  { id: 2, name: "Laxman", dept: "Sales" },
  { id: 3, name: "Manav", dept: "HR" },
];

const team = employees;

team[0].dept = "Cloud computing team";

console.log(employees);
console.log(team);

//According to me both changed because this is not a copy or creating a new array it's just giving employee array a nickname with team. Changing one will chnage other as well since we are referring to the same location in the memory.

let newTeam = structuredClone(employees);

newTeam.push({ id: 4, name: "Yale", dept: "Business solutions" });

console.log(newTeam);

let safeTeam = structuredClone(employees);
safeTeam[0].dept = "Tech Sales";

console.log(safeTeam);

let safeTeam1 = [...employees];
safeTeam1[0] = { id: 1, name: "Apple", dept: "Business solutions" };

console.log(safeTeam1);

safeTeam1[1].dept = "X";
console.log(employees[1].dept);
console.log(employees);
// Employees[1] department will change to X since this is shallow copy and not full copy
