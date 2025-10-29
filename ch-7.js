let word1 = "hello";
let word2 = "level";

function check(str) {
    if (str == str.split("").reverse().join("")) {
        console.log(true);
    } else {
        console.log(false);
    }
}

check(word1);
check(word2);
