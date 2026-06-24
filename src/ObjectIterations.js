//
let user = {
    name : 'Tom',
    city : 'Eu',
    age : 23 ,
    address :{
        flat : 101,
        zip : 54545,
        lat : 10.34,
        long : 11.22
    },
    devices : ['iphone','mouse','keyboard']
    };

    //for in loop :
    for (let key in user){
        console.log(key ,':' , user[key]);    //type of Key - String 
    }

    console.log(user.devices.length);
