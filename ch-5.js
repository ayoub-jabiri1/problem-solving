let arr = [1, 2, 3],
    newArr = [];

// Simple Solution
// newArr = [...arr, ...arr.reverse()];

// Another Solution
newArr = arr;
for (let i = arr.length - 1; i >= 0; i--) {
    newArr.push(arr[i]);
}

console.log(newArr);
