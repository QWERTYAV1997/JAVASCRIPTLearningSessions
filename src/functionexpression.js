//

let cart = function addtocart(productName){
console.log('add to cart',productName);
return true;
};

//function expression = Cart 
//Actual fxn - add to cart
//calling function;

//cart();
//addtoCart();

//call the function :
let n1 = cart('macbook pro');
console.log(n1);

let waitFor= function waitforElementPresenceExplicitWaitonthePage(productName){
console.log('add to cart', productName);
return true;
}

console.log(waitFor('sim card'));
console.log(waitFor('sim'));

let flag = waitFor('imac');
console.log(flag);

flag = waitFor('macbook');
console.log(flag);

flag = waitFor('samsung');
console.log(flag);

console.log(waitFor.name);