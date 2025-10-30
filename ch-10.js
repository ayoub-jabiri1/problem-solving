let arr = [0, 0, 1, 1, 0, 1, 0, 0, 1, 1],
    count = 0;

for (const el of arr) {
    if (el === 0) {
        count++;
    }
}

console.log(count);
