let num = [10,20,30,40];

//to print array : Index based loop
for (let i=0;i<num.length;i++){
console.log(num[i]);
}

console.log('-------------');
//for..of loop
 for (let e of num){//iterate values 
console.log(e);
 }

 console.log('-------------');
//for..in loop
for (let k in num){ //k is for index
   console.log(k+ " : " + num[k]); //0,1,2,3 - index corresponding to Index
}

 console.log('-----Forward----');
let empdata = ['abhi','srqa,','30','ibm',true,12.33];
 for (let e of empdata){//iterate values 
console.log(e);
if (e==='ibm'){
    console.log('10% hike');
    break;
}
}

console.log('-----Reverse-----')
let empldata = ['abhi','srqa,','30','ibm',true,12.33];
for (let i = empldata.length-1;i>=0;i--){
console.log(empldata[i]);
}

console.log('-----Reverse Assignment -----')
let empldatas = ['abhi','srqa,','30','ibm',true,12.33];
for (let e of empldatas){//iterate values 
console.log(e);

 }