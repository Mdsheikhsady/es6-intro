//function declaration
function add(num1, num2){
    return num1+num2;
}

add(10,20);

// function expression 

const addition = function(num1, num2){
    return num1+num2;
}
// arrow function
const add2 = (num1, num2)=> num1+num2;



const result = add2(15,25);
console.log(result);

const multiply = (num1,num2) => num1*num2;
const resultM = multiply(15,25);
console.log(resultM);





const substract = (num3, num4)=> num3-num4;
resultS= substract(10,5);
console.log(resultS);