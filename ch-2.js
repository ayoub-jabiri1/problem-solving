const prompt = require("prompt-sync")();

let n = +prompt("Donner un nombre: ");

while (n <= 0) {
    n = +prompt("Donner un positif nombre: ");
}

for (let i = 1; i <= n; i++) {
    switch (true) {
        case i % 5 == 0 && i % 3 == 0:
            console.log("TechLead");
            break;
        case i % 5 == 0:
            console.log("Lead");
            break;
        case i % 3 == 0:
            console.log("Tech");
            break;
        default:
            console.log(i);
    }
}
