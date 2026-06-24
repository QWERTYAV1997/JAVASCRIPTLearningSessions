//Reverse array by : for of... or for in.... loop
let num = [1,2,3,4,5];

//let count = num.length-1;//4 
// for (let e of num ){
//     let count = num.length - num.indexOf(e)-1; //5-0-1=4
//     console.log(num[count]);//num[4]=5
//     count--; //4-1=3
// }

console.log('-------------------');
let counter = num.length-1;//5-1=4
for (let e in num ){
    e = counter;
    console.log(num[e]);
    counter--;  
    
}