function getExperienced(studentsList, minExp) {
    return studentsList
        .filter(student => student.exp >= minExp)
        .map(student => student.name);
}

const students = [
    { name: "Макар", role: "teamlead", exp: 5 },
    { name: "Денис", role: "programmer", exp: 4 },
    { name: "Анна", role: "programmer", exp: 2 },
    { name: "Даша", role: "designer", exp: 1 }
];

console.log(getExperienced(students, 3));