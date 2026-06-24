//Datatypes : 1. PRIMITIVE datatype / not part of objects/references / fixed memo / no garbage character
// 2. Non primitive datatype - about objects , arrays , functions , classes etc. / dynamic memo - heap memo

//primitive data type :
//1. Number :

let i=10;
console.log(i);
console.log(typeof(i));

let j=12.33;
console.log(i);
console.log(typeof(j));

const PI = 3.14;
console.log(typeof(PI));

//Size : 8 bytes = 64 bits 
//1. byte = 8 bits

//2. string : '' or ""
let name = "Testing";
let firstname = "Naveen";
let isExe = 'y';
console.log(firstname);
console.log(typeof(firstname));

//2-bytes for character

//3. Boolean - true or false
//size of boolean - 1-byte
let flag=true;
console.log(flag);
console.log(typeof(flag));

//limit of numbers :
//Range :
console.log(Number.MIN_SAFE_INTEGER);
console.log(Number.MAX_SAFE_INTEGER);

let num = 9007199254740991;
let num1 = num+1;
console.log(num1);

//4.BigInt: when a number ends at n becomes a bigint

let amt = 9007199254740992n;
console.log(typeof amt);
//not allowed and point integers not allowed
let amt1 = 2n;
let amt2 = 2;
// console.log(amt1+amt2);

// let pop = BigInt(100);
// console.log(pop);
// console.log(typeof pop);

//5. null : nothing / no value
//size : 0 to 8 depends on v8 engine
let myname = null;
let data = null;
console.log(data);
console.log(typeof data);//js bug : result is object 

//6. undefined :1:27:26
let v;
console.log(v);
console.log(typeof v);
//size 0 to 8 depends on engine 

