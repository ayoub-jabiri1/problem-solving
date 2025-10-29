let str = "development",
    vol = ["a", "e", "i", "o", "u"],
    count = 0;

for (let i = 0; i < str.length; i++) {
    if (vol.includes(str[i])) {
        count++;
    }
}

console.log(count);
