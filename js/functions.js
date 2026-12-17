function hello () {
  return "Hello from my function"

}



hello()
hello()
hello()

//------------------------


const ret = hello()
console.log(ret)

//--------------------------

function add(a, b) {
  return a + b


}

console.log(add(40, 2))

//-----------------------------------

const add2 = function(a, b) {
  return a + b


}

console.log(add2(2, 40))

//-------------------


const add3 = (a, b) => {
  return a + b
}

console.log(add3(3, 39))