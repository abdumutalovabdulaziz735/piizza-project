for(let user = 0; user <= 20; user++){
  console.log(user)
}


-------------------

let user = 0;

for(let user = 0; user <= 50; user++){
  if(user % 2 == 0 ){
    console.log(user)
  }
}


----------------

let sum = 0;

for(let i = 0; i <= 100; i++){
  sum = sum + i
}


----------------

  let sum = 0;

for(let user = 0; user <= 100; user++){
  if(user % 2 != 0 ){
    sum = sum + user
  }
}

----------------------

const array = [
  { id: 1, name: aziz, age: 20},
  { id: 2, name: ahmad, age: 21},
  { id: 3, name: alish, age: 22},
  { id: 4, name: azamat, age: 23},
  { id: 5, name: polat, age: 24},
]

function adduser(user){
  
  return (...array, user)
}
consoe.log(adduser( { id: array.length + 1, name: daruh, age: 30}))


-----------------------

const array = [
  { id: 1, name: aziz, age: 20},
  { id: 2, name: ahmad, age: 21},
  { id: 3, name: alish, age: 22},
  { id: 4, name: azamat, age: 23},
  { id: 5, name: polat, age: 24},
]


function adduser(user) {
  return [...array,user]
  
}
console.log(adduser({ id: array.length + 1, name: azamat, age: 40}))






const array = [
  { id: 1, name: aziz, age: 20},
  { id: 2, name: ahmad, age: 21},
  { id: 3, name: alish, age: 22},
  { id: 4, name: azamat, age: 23},
  { id: 5, name: polat, age: 24},
]


function adduser(user){
  return[...array,user]
}

console.log(adduser( { id: array.length + 1, name: azmat, age: 10}))

-----------------------------------------------------


const sortByAge()=>{
  return array.sort{(a,b) a.age - b.age}
}
console.log(sortByAge())



-----------------------------------------------------


const addusername()=>{
  return array,sort{(a,b) a.name localcompaire(b.name)}
}

console.log(addusername())



-----------------------------------------------------


const searchiser(str)=>{
  return array.filter(value => value.name.toLowerCase().includes(str.toLowerCase()))
}

console.log(searchuser("a"))



const user = [ali , sara]

function adduser(user){
  return [...array,user]
}
console.log(adduser())