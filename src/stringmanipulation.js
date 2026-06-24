//
let str = 'hello';

console.log(str.length);
console.log(str.indexOf('h'));
console.log(str.indexOf('l'));
console.log(str.indexOf('p'));
console.log(str.lastIndexOf('l'));
console.log(str.includes('ll'));
console.log(str.startsWith('ll'));

//slice
console.log(str.slice(1,3));
console.log(str.slice(-3));
console.log(str.slice(-5,-3));
console.log(str.slice(-5,3));
console.log(str.substring(1,3));

let st = 'playwright';
console.log(st.charAt(0));
console.log(st.charAt(-1));

console.log("a".charCodeAt());
console.log("   hello   ".trim());
console.log("   hello   ".trimStart());
console.log("   hello   ".trimEnd());

//replace
console.log("hi hi".replace("hi","hey"));
console.log("hi hi".replaceAll("hi","hey"));

let dob = "01-01-1990";
console.log(dob.replaceAll("-","/"));

//concat 
console.log("hello".concat("  ","sele","automation"));

//padding
console.log("7".padStart(3,0)); //007
console.log("7".padEnd(3,0));//700
console.log("7".padEnd(3,'hi'));//700

//repeat
console.log("".repeat(3));

//split
let lang = 'java_python_ruby';
let lg = lang.split('_');
console.log(lg[0]);

