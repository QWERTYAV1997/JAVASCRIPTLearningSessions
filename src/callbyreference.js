//
let user = {
    name : 'pratik',
    age : '30',
    city : 'LA',
};

/**
 * 
 * @param {object} userObj 
 */

function printUserData(userObj){
    user.age = 40;
    console.log(userObj);
}
printUserData(user);
