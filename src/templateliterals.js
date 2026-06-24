//template literals :

//1. //back tick : `` - Use to print multiple lines
let mesg = `this is abhi`;
let para = `this is my JS code
            And I love to program 
            it`;
console.log(para);

//op : I love 'js' coding
console.log('I love \'JS\' Coding');
console.log('I love \"JS\" Coding');
console.log(`I love 'JS' Coding and 'its fun learning'`);

//dynamic values : 
let username ='seller';
console.log('welcome ' + username);
console.log(`welcome ${username}`);

let prodname ='Applemac';
let price =1001.1;
console.log(`Search product name is ${prodname} and price is ${price}`);

let pname = 'joe';
console.log(`//button[text()='${pname}']`);

//
let n1=1;
let n2=2;
console.log(`sum of ${n1} and ${n2} is ${n1+n2}`);

let email='automation@gmail.com';
let pwd='123';
console.log(`email of user is ${email} and pwd is ${pwd} `);
console.log(email,pwd,`admin`);

//${} - Placeholder is only applicable for the template literals

//addition :
console.log("1"+1);
console.log("1"+"1");

//Substraction : 
console.log(1-"1");
console.log("5"-"1");
//console.log(5-"hello"); //Nan
console.log('hello'-'hi');

//Division :
console.log(10-"10"/10)//10

//Multiplication :
//console.log(1*"1");//1
console.log(10-"10"+10)//10

//unary plus operator : +
console.log("42"+5);//425 //non unary
console.log("42"+ +5);
console.log(+"42"+5);//47 //unary
let billamount = "1000";
console.log(+billamount+100);

//unary negation : -
console.log(-"42"+5);
console.log(-billamount+200);
console.log(Number.parseInt(billamount)+100);

//Division :
console.log(10-"10"/10)//9
console.log(10-"10"/2)//5
//
console.log(+"2"- -"2")//4





