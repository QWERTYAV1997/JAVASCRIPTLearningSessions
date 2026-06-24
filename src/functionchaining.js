//
function login(){
    console.log("login to app");
    search();
};

function search(){
    console.log("perform search");
    addtoCart();
};

function addtoCart(){
    console.log("add to cart");
    //login();
};

login();
//if infinite callings happens than it becomes stack overflow.

 console.log("-----------------------------------");

function billing(){
    console.log("add to cart");
    let x = 10;
    let y = x+20;
    console.log(y);
    billing();      //Recurssive Function - function calling itself must be avoided

};

billing();


//Homework -----------------------------
function factorial(n){
    if (n<0){
        return "Factorial is not defined for negative numbers";
    }
    if (n===0 ||  n===1){
        return 1;
    }
    else {
    return n * factorial(n - 1); // Recursive step
  }
}

console.log(factorial(5));
console.log(factorial(-1));
console.log(factorial(0));