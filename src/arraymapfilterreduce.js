//1. map 
let number = [1,2,3,4,5];

let num = number.map(e=>e*2);
console.log(num);

let num2 = number.map(e=>e*e);
console.log(num2);

console.log(number);

let alpha = ['Uday','abhi','ramy'];
let upper = n => n.toUpperCase();
let upperalpha = alpha.map(upper);
console.log(upperalpha);

//2.Filter : remove elements based on consitions

let numb = [10,20,30,40,50];
let grthan30=numb.filter(n=>n>30);
console.log(grthan30);

//even
let numbers = [10,20,30,49,50];
let evennum=numbers.filter(n=>n%2==0);
console.log(evennum);

//odd
let numbers1 = [10,3,30,9,50];
let oddnum = numbers1.filter(n=>n%2!=0);
console.log(oddnum);

//len>3
let alphachar = ['Ud','abhi','ruoiuoamy'];
let len = alphachar.filter(n=>n.length>3);
console.log(len);

//only apple products
let productData = ['apple mac','apple iph','samsung galaxy','apple air'];
let appleProducts = productData
                  .filter(p=>p.startsWith('apple'))
                  .filter(p=>p.includes('ph'))
                  .map(p=>p.replace('iph','iPhone'));
console.log(appleProducts);

//3. reduce : combine everything to one value 
let numberData = [10,20,30,40,50];
let total = numberData.reduce((sum,n)=>sum+n , -10);
console.log(total);

let empAddress = ["500","pune", "India"];
let actaddress = empAddress.reduce((address, word) => address + word +",");
console.log(actaddress);

//chain all the methods : 
//give even numbers >> square them >> sum them

let numlist = [10,3,30,9,50];
// let evenlist = numlist.filter(n=>n%2==0);
// console.log(evenlist);
// let sqrtlist = evenlist.map(e=>e*e);
// console.log(sqrtlist);
// let sumlist = sqrtlist.map(e=>e+e);
// console.log(sumlist);

let finalsum = 
numlist
    .filter(n=>n%2==0)
    .map(e=>e*e)
    .reduce((sum,n) => sum+n,0);
    console.log(finalsum);