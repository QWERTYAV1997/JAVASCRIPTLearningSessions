//Arrow functions => Has no name and used in callback function
//no function keyword

//1. no param arrow function
let print = ()=> console.log('hello js');
print();

console.log('-------------------------');

//2. One parameter arrow function : 
let printName = (name)=> console.log(name);
printName('Naveen');

console.log('-------------------------');

let addName = (a)=> console.log(a+10);
addName(10);

console.log('-------------------------');

let printNUM = (num)=> console.log(`total num : ${num+100}`);
printNUM(40);

console.log('-------------------------');

let printTOTAL = total => console.log(total+1000);
printTOTAL(40);

console.log('-------------------------');

let printBill = (billing) => {
     console.log(billing+1000);
     console.log(`billing is done
bye!!!!!!!!!!!!`);}
printBill(200);

console.log('-------------------------');

let pro = (a) => a+4;
let r1 =pro(100);
console.log(r1) ;

console.log('-------------------------');

doLowerCase = (name) => name.toLowerCase();
let lower = doLowerCase('Testing')
console.log(lower);

console.log('-------------------------');

let sum = (a,b) => a+b;
let p1 = sum(10,20);
console.log(p1);

console.log('-------------------------');

let initbrowsers =  browsername=> {
    console.log(`browser name is " ${browsername}`);
    switch (browsername.trim().toLowerCase()) {
        case 'chrome':
            console.log('launch chrome');
            return true;

        case 'ff':
            console.log('launch ff');
            return true;

        case 'safari':
            console.log('launch safari');
            return true;
    
        default: console.log('plz pass the correct browser');
         return false;
            
    }
};

let flag = initbrowsers('chrome');
console.log(flag);

console.log('-------------------------');
let printDetails = (...details) =>{
    console.log(details);
    console.log(details.length);
};
printDetails('Pawam','pooja','avi');