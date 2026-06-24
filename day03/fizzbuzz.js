for (let i = 1; i <= 20; i++) {
    if (i % 15 === 0) console.log("FizzBuzz");
    else if (i % 3 === 0) console.log("Fizz");
    else if (i % 5 === 0) console.log("Buzz");
    else console.log(i);
}
console.log('--- while-loop version ---');
let j = 1;
while (j <= 20) {
    if (j % 15 === 0) console.log("FizzBuzz");
    else if (j % 3 === 0) console.log("Fizz");
    else if (j % 5 === 0) console.log("Buzz");
    else console.log(j);
    j++;
}