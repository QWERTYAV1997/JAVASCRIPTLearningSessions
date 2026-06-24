//JS Object Parsing to --> JSON : called Serialisation or  marshalling 
//JSON to ---> JS Object : de-serialisation (unmarshalling)

//API Automation : 
//POST Call : create user a JS object and convert to JSON string 
//JSON - Javascript Object Notation 
//API response comes in JSON so to read it we convert it to --> JS Object

    let user = {
    name : 'Tom',
    city : 'Eu',
    age : 23 ,
    isActive : true
    };
   
    //JS Object to JSON String :
    let userjson = JSON.stringify(user,null,4);
    console.log(userjson);
    console.log(typeof userjson);
    //OUTPUT : {"name":"Tom","city":"Eu","age":23,"isActive":true}

    //JSON String to JS Object : de-serialisation (unmarshalling)
    let userObj = JSON.parse(userjson);
    console.log(userObj);
    console.log(typeof userObj);

     console.log(user.name === userObj.name);

     console.log('------------');

    let customer = {
    name : 'Tomy',
    city : 'Europe',
    age : 28 ,
    address :{
        flat : 1010,
        zip : 54545,
        lat : 10.34,
        long : 11.22
    },
    devices : ['iphone','mouse','keyboard']
    };

    //call an API : given to the server-

    //JS Object to JSON String : 
    let customerjson = JSON.stringify(customer,null,4);
    console.log(customerjson);

    //JSON String to Javascript object : 
    let customerObj = JSON.parse(customerjson);
    console.log(customerObj);

    console.log('--------------------------------------');

    console.log(customer.devices.length === customerObj.devices.length);
    console.log(customer.address.flat === customerObj.address.flat);


