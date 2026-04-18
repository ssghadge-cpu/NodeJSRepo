// app.js
const fs = require('fs');
const _ = require('lodash'); 
const math = require('./mathOperations');

// Use local module
const result1 = math.add(10, 5);
const result2 = math.multiply(10, 5);
console.log(`Addition: ${result1}`);
console.log(`Multiplication: ${result2}`);

// Use core module (fs)
const fileContent = fs.readFileSync('data.txt', 'utf8');
console.log("File content:", fileContent);

// Use lodash
const numbers = [1, 2, 3, 4, 5, 6, 7, 8];
const chunks = _.chunk(numbers, 3);
console.log("Array chunks (lodash):", chunks);