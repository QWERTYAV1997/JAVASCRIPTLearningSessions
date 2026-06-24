//1. var : it is used in Old JS and never  use it in the modern JS / Tools / PW
var x = 10;
var x = 20;
console.log(x); //3 times stored in memory

//Reassignment :
var y = 100; 
y = 200;
y = 300;    
console.log(y);// one time stored in memory

//Hoisting :
console.log(t);
var t = 90;
console.log(t);

//2. let:
// Redeclaration is not allowed.
let p = 10;
console.log(p);

let a;
console.log(a); //undefined

//Reassignment :
let total = 900;
total = 970;
total = 1000;
console.log(total);

//Hoisting but with error at RT: 
console.log(h); //cant access 'h' before initialization
let h = 25;

//3. const :
const PI = 3.14;
//PI = 90.99; Can not change constant gives error
const LOGIN_TITLE = "LoginPage";
const DAYS_OF_WEEK = 7;

//Constant handling : title , url , days , month , PI , logo , baseurl

//duplicate variables not allowed 
//const tr = 200;
//const tr = 100;

//const pi; error

console.log(pi); //can not access pi before initialisation
const pi = 3.14;

//let constant var : 






