let num = [10,20,30,40];

console.log(num.length);
num.push(50); //will be added after the highest index or at the end //50 added at end
console.log(num);
num.unshift(50);//added 50 at Li
console.log(num); 
num.pop(50); //remove last element from the array
console.log(num); 

num.shift();//remove the first value
console.log(num); 

//Imp. method : SPLICE method -- Internally Push method is using splice only
let fruits = ['apple','grapes','banana','cherry'];
console.log(fruits);
fruits.splice(0,2,'water melon,berries');//start index , delete values count , replace values)
console.log(fruits);
fruits.splice(0,fruits.length);
console.log(fruits);

//Remove cherry and add two fruits here 
let fruity = ['apple','grapes','banana','cherry'];
fruity.splice(2,2,'pea','cashew');
console.log(fruity);

console.log('---------------------'); 

let marks = [1,2,3,4,1,1,5,6];
console.log(marks.indexOf(1));
console.log(marks.indexOf(50));//give -1 if something not in list

console.log('---------------------'); 
console.log(marks.indexOf(1,marks.indexOf(1)+1)); //4
console.log(marks.indexOf(1,marks.indexOf(1)+2));

console.log('---------------------'); 
let myfruits = ['apple','banana','orange','apple','banana','apple'];
console.log(myfruits.indexOf('apple',myfruits.indexOf('apple')+1));

let p = myfruits.indexOf('apple',myfruits.indexOf('apple')+1);//3
console.log(myfruits.indexOf('apple',p+1)); //5th index apple



