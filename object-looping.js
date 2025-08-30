

const employee={
    name:'monwar',
    age:27,
    year:'final year',
    homeDistrict:'kishoreganj',
    experience:0,
    salary:20000,
}

for (const key in employee){
    const value=employee[key]
    console.log(key,value)
}