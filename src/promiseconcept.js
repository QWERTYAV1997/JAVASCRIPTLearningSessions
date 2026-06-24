//promises concept -- Is use to handle Async calls
//things that take time...............

//ex.
//1.API calls
//2.file reading
//3.DB Query
//AJAX : elements is coming on the page
// 5 ,10, 15,20

//instead of callbacks, Js has introduced promises to handle the async operations in a cleaner way...

//Promise:
// you place the order: promise is created
// prepare the food: pending/in-progress
// food is delivered: Resolved / fullfilment
// cancels the order: Rejected / Error

//3 states: pending, Resolved & Rejected

   let myPromise = new Promise((resolve,reject)=>{
   let success = true ;
   if (success){
       resolve('Task completed - 200 ok');
   }
   else{
       reject('Task failed - 500 error');
   }
});

myPromise
      .then((result)=>{
      console.log(result);
      })
      .catch((error)=>{
      console.log(error);
      });

      console.log('-------------');

      //Ex. Real Async opeartions set Timeout 3000 ms
      
     let dataPromise = new Promise((resolve,reject)=>{
        setTimeout(()=>{
         reject('data is not received from server');
        },3000);
     });

     dataPromise 
      .then((result)=>{
        console.log(result);
      })
      .catch((error)=>{
      console.log(error);
      });

      //Ex. Real Async opeartions set Timeout 3000 ms with proper data

      function fetchUser(){
        return new Promise((resolve,reject)=>{

        let flag = false;

    if (flag){   
         setTimeout(()=>{
         let user = {
            name : 'priya',
            desig : 'QA'
         };
         resolve(user);   
        },5000);
    }
    else {
        setTimeout(()=>{
         reject('user is not found 404');   
        },5000);
    }
    });
};

    fetchUser()
            .then((user)=>{
                console.log(user);
            })
            .catch((error)=>{
                console.log(error);
            })
            .finally(()=>{
                console.log('disconnect with the data base');
            });

            console.log('==================');

            //promise chaining

            let p1= new Promise((resolve , reject)=>{
                resolve(5);
            });
            p1 
             .then((n)=>n*2)
             .then((n)=>n*3)
             .then(result => console.log(result));