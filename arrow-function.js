

// no need  return if one line code--
const add=(a,b)=>a+b; 
// console.log(add(10,20));


// multiple line code must be use second bracket and use return
const mult=(a,b,c)=>{
    multi=a*b*c;
    return multi;
}
console.log(mult(10,10,5))


// for single parameter no need parenthesis--
const sqr=x =>x*x;
console.log(sqr(10))

const half=x=>x/2;
console.log(half(20))

// no parameter-->
const sayHello=()=> "Hello World"
console.log(sayHello());