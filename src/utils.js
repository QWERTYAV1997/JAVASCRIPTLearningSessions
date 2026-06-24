//utils :
import { rest } from "./utilstest.js"

let name = 'Tom';
let flag = 'True';

function add(a,b){
    return a+b;
}

function test(){
  console.log('test method');
}

export default function print() {
    console.log('print something.........');
}

let addTwoNum = (a,b) => a+b;

rest();
export {name , flag , add, test  , addTwoNum};

