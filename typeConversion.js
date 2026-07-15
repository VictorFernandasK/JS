// typeconversion

let age = 23;
console.log(typeof age);  //number

age = String(age);
console.log(typeof age);  //String


let isAdult = true;
isAdult = String(isAdult);
console.log(isAdult);  // true

let num = null;

num = String(num);

console.log(num);  //null

let date = '23';

console.log(typeof date); 

console.log(date+3);

let num2 = 'true';  //string value

console.log(typeof num2);

num2 = Number(num2);

console.log(typeof num2);

console.log(num2);  //NaN  (not a number)

let num3 = true;  

console.log(typeof num3);

num3 = Number(num3);

console.log(typeof num3);

console.log(num3);  //1

let x = 1;

console.log(typeof x);  //number

x = Boolean(x);

console.log(typeof x);  //boolean

console.log(x);  //true