// BasicOperators

//7 + 11 = 18
// + is the operator
// 7, 11 are opearands


// Unary Operators (using one operator)

let x = 1;
x = -1;

console.log(x);  //-1

// Binary Operators (+, -, *, /, %, **)

let a = 12, b = 6;
let sum = a + b;
console.log(sum);  //18

let sub = a - b;
console.log(sub);  //6

let mul = a * b;
console.log(mul);  //72

let div = a / b;
console.log(div);  //2

let mod = a % b;
console.log(mod);  //0

let exp = a ** b;
console.log(exp);  //2985984

let c = '12';
let d = '6';

let sum2 = +c + +d;  //string to number conversion
console.log(sum2);  //18

let e = f = g = 10;

console.log(e, f, g);  //10 10 10

//Modify in place

let y = 12;

y += 6;  

console.log(y);  //18

// increment and decrement operators

let i = 11;

i++;  //increment

console.log(i); //12
console.log(--i);  //11

//practice

let j = 12, k = 13;

let q = ++j + k--;

console.log(q)  //26 (13+13)