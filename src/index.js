import reportGenerator from './lib/reportGenerator.js';
const { generateReport } = reportGenerator;

const studentName = "Alice";
const studentScores = [12, 15, 9, 10];

const report = generateReport(studentName, studentScores);
console.log(report);

const studentName2 = "Bob";
const studentScores2 = [8, 9, 7, 5];
const report2 = generateReport(studentName2, studentScores2);
console.log(report2);
