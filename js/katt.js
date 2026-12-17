let animal = {
  "sound": "",
  "color": "",
  "age": 0,
  "print": function () {
    console.log(` I am ${this.color} and ${this.age} years old. I sound like this: ${this.sound}`)
  },
  "init": function (newsound, newage, newcolor) {
    this.sound = newsound
    this.age = newage
    this.color = newcolor
  }
}


let cow = Object.create(animal)
cow.init('moo', 100, 'red')

let horse = Object.create(animal)
horse.init('nyaaah', 10, 'yellow')

cow.print()
horse.print()



let myObject = {
  size: {
    height: 200,
    width: 400
  },
  background: "green",
  draw: function() {
    let element = document.getElementById("content")
    let obj = document.createElement("div")
    obj.style.height = this.size.height + "px"
    obj.style.width = this.size.width + "px"
    obj.style.backgroundColor = this.background

    element.appendChild(obj)
    
  }
}

myObject.draw()


document.body.innerHTML = "<h1>Please wait...</h1>" // Ett meddelande som visas under tiden
let temp = await fetch(`https://raw.githubusercontent.com/bth-webtec/teacher/refs/heads/main/kmom06/backgrounds/1.jpg`) // Hämta bilddatan
let blob = await temp.blob() // Skapa en blob
let backgroundImage = URL.createObjectURL(blob) // Hämta en användbar URL från blob

document.body.style.backgroundImage = `url(${backgroundImage})` // Sätt bilden som bakgrund
document.body.classList.add("background") // Lägg till css klassen

document.body.innerHTML = "" // Ta bort den temporära datan när bilden är klar


const data = {
  city: "Stockholm",
  population: 975000
}
const jsonText = JSON.stringify(data)

console.log(jsonText) // {"city":"Stockholm","population":975000}