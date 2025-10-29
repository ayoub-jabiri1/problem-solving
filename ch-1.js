const prompt = require("prompt-sync")();

let n = +prompt("Donner un nombre: "),
    count = 1,
    x = "",
    tab = [[..."1".repeat(n)].join("+")];

console.log(count);
console.log(tab);
