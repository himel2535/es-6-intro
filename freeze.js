const employee={
    name:'monwar',
    age:27,
    year:'final year',
    homeDistrict:'kishoreganj',
    experience:0,
    salary:20000,
}

Object.freeze(employee)

delete employee.experience
delete employee.year

employee.salary=employee.salary+5000;
employee.location='Dhaka'
console.log(employee)

// if i want to unchange everything if anyone wanted then doing freeze
Object.freeze(employee)

employee.varsity='JU'
console.log(employee)