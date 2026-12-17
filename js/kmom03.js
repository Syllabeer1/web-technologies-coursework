/*
let max = 100
let result = 0


for (let i = 1; i < 100; i++) {
    console.log(i)
    // result += i

}

// console.log(result)

let max1 = 100
let result1 = 0
let counter = 3
let steps = 0

while (result1 < max) {
    result1 += counter
    steps++
    console.log(result1)
    console.log(steps)


}

*/

const width = 10
const height = 5

for (let i = 0; i < height; i++) {
    
  let row = ""

  for (let j = 0; j < width; j++) {
    if (i === 0 || i === height - 1 || j === 0 || j === width - 1) {
      row += "*"    
    } else {
      row += " "
    }
      

  }

  console.log(row)

}

