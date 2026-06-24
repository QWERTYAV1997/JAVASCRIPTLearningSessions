//var args : rest parameter : ...

function selectCountryFromDropdown(...countryName){
    console.log('Select country : ', countryName);  
    console.log(countryName.length);  

    for (let e of countryName){
        console.log(e);
    }
}
/**
 * 
 * @param {string} name 
 * @param {...any} details
 */

function fillValues(name,...details){
    console.log('Checking details for : '+name, details);  
    console.log(details.length);  

    for (let e of details){
        console.log(e);
    }
}

selectCountryFromDropdown('India','UK','USA','UAE','Russia');
selectCountryFromDropdown('India');
fillValues('Pawan',101,'new colony','sector 2',);