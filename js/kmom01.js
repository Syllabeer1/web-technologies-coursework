let myName = "Kasper"

let now = new Date()
let birth = new Date("1990-07-24")

console.log(myName + " was born " + (now - birth) + "ms ago" )

let diff = now - birth


let days = (1.15740741) * Math.pow(10, -8) * diff

console.log(days)
