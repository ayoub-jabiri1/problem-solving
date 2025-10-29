const prompt = require("prompt-sync")();

let arr = [1, 2, 2, 3, 4, 4, 5],
    newArr = [];

// Simple Solution
console.log([...new Set(arr)]);

// Another Solutuion
for (let i = 0; i < arr.length; i++) {
    if (!newArr.includes(arr[i])) {
        newArr.push(arr[i]);
    }
}

console.log(newArr);
