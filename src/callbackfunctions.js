//Simple function passed as an argument to another Function which will be called 
// call by value 
// call by object reference 
// call by function : callback

let sayHi = function()
{
    console.log('hii');
}

let sayHello = function(callback){
    callback();
}

sayHello(sayHi); //sayHello>>callback==sayhi>>return sayhi values

console.log('============================');

//calculator utilities :
let add = (a,b) => a+b;
let sub = (a,b) => a-b;
let mult = (a,b) => a*b;
let div = (a,b) => a/b;

/**
 * 
 * @param {int} a 
 * @param {int} b 
 * @param {utility functions} callback 
 */

//end user function : Similar to Encapsulation  
function calc(a,b,callback){
return callback(a,b);
};

calc(10,20,div);

let r1 = calc(10,20,add);
console.log(r1);

r1 = calc(10,20,sub);
console.log(r1);

r1 = calc(10,20,mult);
console.log(r1);

r1 = calc(10,20,div);
console.log(r1);

console.log('============================');

function initDriver(browsername){
console.log('browser name : ', browsername);

switch(browsername.trim().toLowerCase()){
    case 'chrome' : 
    console.log('launch chrome');
    return true;
    case 'firefox' : 
    console.log('launch ff');
    return true;
    case 'Brave' : 
    console.log('launch brave');
    return true;
    case 'edge' : 
    console.log('launch edge');
    return true;

    default :  console.log('plz pass the right browser :: ',browsername);
    break;
}
}

function enterURL(browsername,URL,callback){
console.log('Starting test case execution..............');

callback(browsername);
console.log('enter the URL: ',URL);
}

enterURL('chrome','https.naveen.com',initDriver);

console.log('============================');

function myCalc(a,b,callback){
return (callback,a,b);
};

let t1 = myCalc(10,20,(a,b)=> a+b);
console.log(t1);

t1 = myCalc(10,20,(a,b) => a/b);
console.log(t1);

console.log('============================');

function launchBrowser(browsername,callback){
return callback(browsername);
}

let flag = launchBrowser('chrome',(browsername) => {
console.log('browser name : ', browsername);

switch(browsername.trim().toLowerCase()){
    case 'chrome' : 
    console.log('launch chrome');
    return true;
    case 'firefox' : 
    console.log('launch ff');
    return true;
    case 'Brave' : 
    console.log('launch brave');
    return true;
    case 'edge' : 
    console.log('launch edge');
    return true;

    default :  console.log('plz pass the right browser :: ',browsername);
    break;
}
});

if (flag){
    console.log('enter the URL');
}

console.log('============================');

let num = [1,2,3,4,5];
num.forEach(e=> console.log(e+5));

num.filter(e=>e>3);
console.log(nm);