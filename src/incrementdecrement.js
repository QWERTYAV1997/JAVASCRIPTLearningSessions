//++ or --//

//1. Post (later) increment :
let a=1;
let b=a++;
console.log(a);//2
console.log(b);//1

//2.Pre increment ++1 :
let p=1;
let q=++p;
console.log(p);//2
console.log(q);//2

//3.Post decrement 1-- :
let p2=2;
let q2=p2--;
console.log(p2);//1
console.log(q2);//2

//4.Pre drecrement --4 :
let p3=2;
let q3=--p3;
console.log(p3);//1
console.log(q3);//1

//------------------------------

// let i=11;
// let j=--(i++); //error
//error : console.log(++11);

//-------------------------------
let m = 0 , n = 0;
let z = --m * --n * n-- * m--;
console.log(z);
console.log(m);
console.log(n);

//console.log(++true); //error

let a1 = 10n;
console.log(++a1);
    

