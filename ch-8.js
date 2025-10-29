let str = "hello",
    obj = {};

for (let i = 0; i < str.length; i++) {
    let count = 0;

    for (let j = 0; j < str.length; j++) {
        if (str[i] == str[j]) {
            count++;
        }
    }

    obj[`${str[i]}`] = count;
}

console.log(obj);
