
Variable
let and Const

let name = "GIAS";
name = "GIASH UDDIN"

const countryName = "BD";


If else

const num = 40;

if (num> 20 && num<=30) {
    console.log("yes")

}

else {
    console.log("Noo")
}



// Array system

const friends = ["HERO", "JKR", "SRK", "SA"];

friends.push("AR")
friends.pop()
friends.unshift("BD")
friends.shift()

console.log(friends.slice(2,3))
console.log(friends.splice(2,3))

// for loop

for (let index = 0; index < friends.length; index ++) {
    const element = friends[index];
    console.log(element)
}

// Function

function sum(a,b){
    const result = a+b;
    return result;
}

const output = sum(4,5);
console.log(output)

const person = {
    name: "Gias",
    age: 10,
    friends: friends
    
}

person.name ="Arpuu"


console.log(person)