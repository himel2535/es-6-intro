// seal:modification applied but doesn't delete-->

const employee={
    name:'monwar',
    age:27,
    year:'final year',
    homeDistrict:'kishoreganj',
    experience:0,
    salary:20000,
}

Object.seal(employee)

delete employee.experience
delete employee.year

employee.salary=employee.salary+5000;
employee.location='Dhaka'
console.log(employee)
