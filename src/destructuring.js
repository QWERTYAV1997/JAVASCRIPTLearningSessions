//Destructuring : clean way to extract the values from arrays and assign them to variables in a single line.
//Array Destructuring : 

let [a,b,c] = [10,20,30];
console.log(a,b,c);

let arr = [40,50,60];
let [x,y,z] = arr;
console.log(x,y,z);

let [p, r] = arr;
console.log(p,r);

let ar =[10 , 40];
let [a1 , b1 = 50] = ar;
console.log(a1);
console.log(b1);

let num = [1,2,3,4];
let [t1, t2, ...pop] = num;
console.log(t1);

//Object Destructuring : 
let user = {   
    names : 'Tom',
    age : 30
}

let {names , age} = user;
console.log(names , age);

console.log('----------------------------');

let customer = {
    names : 'Peter',
    age : 40,
    city : 'LA',
    zip : 1010
};

function placeorder ({names , city}){
    console.log(names , city);
};

placeorder(customer);

console.log('----------------------------');

function launchBrowser({browsername , headless , url}){
    console.log(browsername,headless,url);
};

let page = {
    title : 'login',
    browsername : 'chrome',
    url : 'https://nal.com',
    headless : true ,
    footers : [1,2,3]
};

launchBrowser(page); //object called in function via destructuring
