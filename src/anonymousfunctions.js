//has no name : Anonymous function 
let world = function (){
    console.log('hello world');
    return 100;
}

console.log(world());
let t1 = world();
console.log(t1);

console.log('--------------------');

//initDriver(`chrome`); //Hoisiting not allowed in this case 

/**
 * 
 * @param {string} browsername 
 */

let initDriver = function(browsername){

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

let isInit = initDriver(`chrome`);
if (isInit){
    console.log('enter the url : google.com');
}


