const numbers = [1,2,54,1,4,9];
for(const number of numbers){
    // console.log(number);
}

const employee = {
    name: 'raja rani',
    designation: 'QA',
    salary: 200000,
    age:22
}
for(const key in employee){
    const value = employee[key];
    console.log(key, value);
}
/* const keys = Object.keys(employee);
console.log(keys); */
