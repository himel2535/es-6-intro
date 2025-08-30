// Changes its from array although i have changed copy arrays-
const first=[1,2,3,4,5];
const second=first;
second.push(6);
// console.log(first,second)


// if i will apply spead then its cover another memory and doesn't change the copy item---

const first1=[1,2,3,4,5];
const second1=[12,...first1,3,5,10];
second1.push(6);
// console.log(first1,second1)


const age=[1,4,5,7];
const price=[20,65,80,80];
const all =[...age,5555,...price];
// console.log(all)


// for object-->
const person={name:'monwar',age:25}
const employee={designation:'dev', ...person}
// console.log(employee)


// const total=(a,b,c)=>a+b+c;
// const result=total(45,55,66);
// const digits=[78,55,90]
// total(...digits)
// console.log(total(10,20,30))


// for spreadless math.max console show NaN
let arr=[12,75,37,89,90,100];
// console.log(Math.max(arr));
console.log(Math.max(...arr));