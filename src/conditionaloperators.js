//if else 
//if else if
//nested if
//switch case

let x = 10;
if (x>=10) {
    console.log('hi');
}
else {
    console.log('bye');
}
    console.log('--------------------');

if (false) {
    console.log('hiji');  //dead code
}
else {
    console.log('byeji'); 
}
    console.log('--------------------');

    if (true) {
    console.log('hiji');  
}
else {
    console.log('byeji'); //dead code
}

    console.log('--------------------');

    let isEleexist = true;
    if(isEleexist){
       console.log('click the element');
    }
    else {
        console.log('throw error')
    }

    console.log('--------------------');
    let marks = 99;
    if(marks>=90){
       console.log('log grade A');
       if (marks>=95){
        console.log('A++ grade');
        if (marks === 100){
            console.log("You are eligible for scholarship");
        }
        else {
            console.log("You are not eligible for scholarship");
        }
       }
    }
    else {
        console.log('B grade');
    }
   console.log('------Parallel if-if--------------');

   let browser = 'chrome';
   if (browser==='chrome'){
       console.log('launch chrome');
   }
   if (browser==='Firefox'){
       console.log('launch ff');
   }
   if (browser==='edge'){
       console.log('launch edge');
   }
   if (browser==='safari'){
       console.log('launch safari');
   }
   else {
       console.log('Pls pass the right browser ..invalid ..browser');
   }

   console.log('---------if-else-if--------------');

   let browsername = 'safari';

   if (browsername==='chrome'){
       console.log('launch chrome');
   }
   else if (browsername==='Firefox'){
       console.log('launch ff');
   }
   else if (browsername==='edge'){
       console.log('launch edge');
   }
   else if (browsername==='safari'){
       console.log('launch safari');
   }
   else {
       console.log('Pls pass the right browser ..invalid ..browser');
   }

   