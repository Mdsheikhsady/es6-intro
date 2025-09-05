const numbers = [5,10,15,20,25,30,35]
console.log(...numbers);
const max = Math.max(...numbers)
console.log(max);


const first = [1,2,3,4,5];
const second = [...first];
const third = [0, ...first, ...second, 10]
second.push(6);
console.log(first);
console.log(second);
console.log(third);

