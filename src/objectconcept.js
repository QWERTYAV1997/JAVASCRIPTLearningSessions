//Objects : non primitive data type 
//reference type 
//key - value pair format 

let user = {
    name : 'Tom',
    city : 'LA',
    isActive : true,
    address : {
     flat : 101,
     zip  : 545454,
     lat  : 10.34 
    }
};

console.log(user);

//GET :
console.log(user.city);

console.log(user['city']);
console.log(user.address.flat); //. operator
console.log(user.address['zip']);

//Update a pair : 
user.email = 'tom@gmail.com';
console.log(user);

//delete : 
delete user.city;
console.log(user);
user.name = 'Tom automation';
console.log(user);

