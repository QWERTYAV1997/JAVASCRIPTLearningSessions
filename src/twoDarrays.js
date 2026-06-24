let num = [
    [1,2,3],
    [4,5,6],
    [7,8,9]
];

// 4x3 matrix or a 2D-Array - [row][column]- a balanced 2D Array
// console.log(num[2][0]);//7
// console.log(num[3][0]);

// //index-normal loop:
// for(let i=0;i<num.length;i++){
//     for (let j=0;j<num[i].length;j++){
//         console.log(num[i][j]);
//     }
// }

//  console.log('-----------------------------');
// //index-normal loop:
// for(let i=0;i<num.length;i++){
//     for (let j=0;j<num[i].length;j++){
//         process.stdout.write(`${num[i][j]} `);
//     }
//     process.stdout.write(`\n`); //To generate new line 
// }
//output:-
// 1 2 3 
// 4 5 6 
// 7 8 9 

console.log(num); //[ [ 1, 2, 3 ], [ 4, 5, 6 ], [ 7, 8, 9 ] ]

//jagged array - for every row column count can be anything
console.log('-----------------------------');
let marks = [[1,2,3],
[10],
[24,35,55,44], 
[90,80]];

console.log(marks);
console.log('-----------Jagged array-------------');

for (let i=0;i<marks.length;i++){ //for row
    for (let j=0;j<marks[i].length;j++)  //for column
    {
         process.stdout.write(`${marks[i][j]} `);   
    }
    process.stdout.write(`\n`);
}

