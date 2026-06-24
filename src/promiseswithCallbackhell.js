//
function startMachine(){
   return  new Promise((resolve,reject) =>{
      setTimeout(()=>{
        console.log('machine started');
        resolve();
      },5000)
   })
};

function grindMachine(){
   return  new Promise((resolve,reject) =>{
      setTimeout(()=>{
        console.log('grind beans');
        resolve();
      },2000)
   })
};

function boilWater(){
   return  new Promise((resolve,reject) =>{
      setTimeout(()=>{
        console.log('boil water ');
        resolve();
      },4000)
   })
};

function brewCoffee(){
   return  new Promise((resolve,reject) =>{
      setTimeout(()=>{
        console.log('brew coffee');
        resolve();
      },3000)
   })
};

function pourCofee(){
   return  new Promise((resolve,reject) =>{
      setTimeout(()=>{
        console.log('pour coffee');
        resolve();
      },1000)
   })
};

startMachine()
        .then(()=>grindMachine())
        .then(()=>boilWater())
        .then(()=>brewCoffee())
        .then(() =>pourCofee())
        .then(()=>console.log('coffee is ready'))
        .finally(()=>console.log('start working'));