let arr = [2, 4, 6, -3, 5, 7],
    result = 0;
for (let i = 0; i < arr.length; i++) {
    if (arr[i] < 0) {
        break;
    }

    result += arr[i];
}

console.log(result);
