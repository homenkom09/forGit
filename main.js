// main.js

// Исходные данные
const grades = [
    { name: "Макар", score: 85 },
    { name: "Денис", score: 92 },
    { name: "Анна", score: 78 },
    { name: "Даша", score: 88 },
    { name: "Студент_X", score: 45 }
];

// Программист 1 (Денис): функция calculateAverage
function calculateAverage(data) {
    if (data.length === 0) return 0;
    let sum = 0;
    for (let student of data) {
        sum += student.score;
    }
    return sum / data.length;
}

// Программист 2: функция findTopStudent
function findTopStudent(data) {
    if (data.length === 0) return null;
    let topStudent = data[0];
    for (let student of data) {
        if (student.score > topStudent.score) {
            topStudent = student;
        }
    }
    return topStudent.name;
}

// Программист 3: функция filterFailed
function filterFailed(data, passScore = 60) {
    let failed = [];
    for (let student of data) {
        if (student.score < passScore) {
            failed.push(student.name);
        }
    }
    return failed;
}

// Программист 4: функция addLetterGrade
function addLetterGrade(data) {
    let newData = JSON.parse(JSON.stringify(data)); // копируем массив
    for (let student of newData) {
        if (student.score >= 90) {
            student.letter = "A";
        } else if (student.score >= 75) {
            student.letter = "B";
        } else {
            student.letter = "C";
        }
    }
    return newData;
}

// Тимлид (Макар): демонстрация работы всех функций
console.log("=== Анализ успеваемости ===\n");

console.log("1. Средний балл группы:", calculateAverage(grades));

console.log("2. Лучший студент:", findTopStudent(grades));

console.log("3. Список должников (ниже 60):", filterFailed(grades, 60));

console.log("\n4. Итоговый массив с буквенными оценками:");
console.table(addLetterGrade(grades));