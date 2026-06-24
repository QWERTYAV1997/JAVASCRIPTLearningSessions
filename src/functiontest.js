//
function search (){ //0 param
    console.log('hello search-1');
}

function search (prodname){ //1 param
    console.log('hello search-2',prodname);
}

function search (prodname,price){ //1 param
    console.log('hello search-2',prodname,price);
}

//duplicate function can be written but latest function will be called....
//function overloading not concept in JS
search('macbook',1000);