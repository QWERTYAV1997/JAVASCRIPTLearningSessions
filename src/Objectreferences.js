//
    let u1 = {
    name : 'Tom',
    city : 'Eu',
    age : 23 
    };

    let u2 = {
    name : 'rom',
    city : 'Dallas',
    age : 20 
    };

    let u3 = {
    name : 'com',
    city : 'LA',
    age : 24 
    };

     let u4 = {
    name : 'dom',
    city : 'In',
    age : 29 
    };

    console.log('====================');

    u1 = u2;
    u2 = u3;
    u3 = u4;
    u4 = u1;

    console.log(u1);
    console.log(u2);
    console.log(u3);
    console.log(u4);