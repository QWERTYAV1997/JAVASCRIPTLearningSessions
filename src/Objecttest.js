//-----ObjectTest -----

 let u1 = {
    name : 'Tom',
    city : 'Eu',
    age : 23 
    };

    let u2 = {
    name : 'rom',
    city : 'Dallas',
    age : 20,
    country : 'India' 
    };

    console.log(u1.country); //undefined

    u1=u2; 
    console.log(u1.age); //20
    console.log(u2.name); //rom

    console.log(typeof u1); //object 

    let u3 = {};
    //u3=u1; //{ name: 'rom', city: 'Dallas', age: 20, country: 'India' }
           // u3 points to u1 which is also pointing to u2
    console.log(u3);
    u3=u1;
    console.log(u1); //u1 not defined -- Role of Garbage collector
    