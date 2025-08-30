
// for object
const product={name:'shirt',price:1000,quality:6};
const {name,price,quality,tax=10}=product;

const discount=price*20/100;
console.log(name,discount,quality,tax)



// for array:

const [first,second,third,fourth]=[10,20,30,60];
console.log(first)

const students={name:'monwar',age:27,roll:2535};
const {name:name2}=students;
console.log(name2)
