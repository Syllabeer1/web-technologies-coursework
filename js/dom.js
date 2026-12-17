

const box = document.getElementById("box")

function centerBox() {
  const winHeight = window.innerHeight
  const winWidth = window.innerWidth
  const boxHeight = box.clientHeight
  const boxWidth = box.clientWidth


  box.style.top = (winHeight / 2) - (boxHeight / 2) + "px"
  box.style.left = (winWidth / 2) - (boxWidth / 2) + "px"




  console.log(` Window height: ${winHeight} and window width: ${winWidth}`)
  console.log(`Box height ${boxHeight}`)
  console.log(`Box width ${boxWidth}`)
    

}

centerBox()

function toggleSelected(event) {
  event.target.classList.toggle("selected")



}

window.addEventListener("resize", centerBox)
box.addEventListener("click", toggleSelected)
box.addEventListener("dblclick", doubleClick)


function doubleClick(event) {
  event.target.classList.add("animateSize")
  event.target.style.height = "2px"
  event.target.style.width = "2px"
    
  setTimeout(function() { // Timingevent
    event.target.remove()



  },  2000)

}

function toggleCircle() {
  let all = document.getElementsByClassName("selected")

  for (const item of all) {
    item.classList.toggle("circle")

  }
}   

function selectAll()  {
  let all = document.querySelectorAll(".box")

  for (const item of all) {
    item.classList.add("selected")
  }

}    
function unselectAll()  {
  let all = document.querySelectorAll(".box")

  for (const item of all) {
    item.classList.remove("selected")

  }

}

function removeSelectAll()  {
  let all = document.querySelectorAll(".selected")

  for (const item of all) {
    item.remove()
  }
}

function toggleColor() {
  let all = document.getElementsByClassName("selected")

  for (const item of all) {
    if (item.classList.contains("red")) {
      item.classList.remove("red")
      item.classList.add("orange")
    } else if (item.classList.contains("orange")) {
      item.classList.remove("orange")
      item.classList.add("yellow")

    } else if (item.classList.contains("yellow")) {
      item.classList.remove("yellow")
      item.classList.add("green")

    } else if (item.classList.contains("green")) {
      item.classList.remove("green")
      item.classList.add("blue")

    } else if (item.classList.contains("blue")) {
      item.classList.remove("blue")
      item.classList.add("indigo")

    } else if (item.classList.contains("indigo")) {
      item.classList.remove("indigo")
      item.classList.add("violet")

    } else if (item.classList.contains("violet")) {
      item.classList.remove("violet")
      item.classList.add("red")

    } else {
      item.classList.add("orange")
    }  


  }
}   

function createRandomElement() {
  const newBox = document.createElement("div")
  newBox.classList.add("box")


  const colors = ["red", "orange", "yellow", "green", "indigo", "violet", "blue"]
  const randomColor = colors[Math.floor(Math.random() * colors.length)]

  newBox.classList.add(randomColor)

  if(Math.random() < 0.5) {
    newBox.classList.add("circle")
  }

  newBox.style.left = Math.floor(Math.random() * (window.innerWidth - 200)) + "px"
  newBox.style.top = Math.floor(Math.random() * (window.innerHeight - 200)) + "px"

  newBox.addEventListener("click", toggleSelected)
  newBox.addEventListener("dblclick", doubleClick)

  document.body.appendChild(newBox)

}

function moveRight() {
  const all = document.querySelectorAll(".selected")

  for (const item of all) {
    if (item.offsetLeft + item.offsetWidth + 10 <= window.innerWidth) {
      item.style.left = item.offsetLeft + 10 + "px"
    }
    

  }


}

function moveLeft() {
  const all = document.querySelectorAll(".selected")

  for (const item of all) {
    if (item.offsetLeft - 5 >= 0) {
      item.style.left = item.offsetLeft - 5 + "px"
    }


  }
}

function moveUp() {
  const all = document.querySelectorAll(".selected")
  const header = document.querySelector(".siteheader")
  const headerHeight = header.offsetHeight

  for (const item of all) {
    if (item.offsetTop - 5 >= headerHeight) {
      item.style.top = item.offsetTop - 5 + "px"
    }
    

  }


}

function moveDown() {
  const all = document.querySelectorAll(".selected")

  for (const item of all) {
    if (item.offsetTop + item.offsetHeight + 5 <= window.innerHeight) {
      item.style.top = item.offsetTop + 5 + "px"


    }


  }

}





function keyboardPress(event){
  let key = event.key

  switch (key) {
  case "e":
    toggleCircle()
    break
  case "r":
    toggleColor()
    break
  case "i":
    selectAll()
    break
  case "u":
    unselectAll()
    break
  case "y":
    removeSelectAll()
    break
  case "p":
    createRandomElement()
    break
  case "ArrowRight":
    event.preventDefault()
    moveRight()
    break
  case "ArrowLeft":
    event.preventDefault()
    moveLeft()
    break
  case "ArrowUp":
    event.preventDefault()
    moveUp()
    break
  case "ArrowDown":
    event.preventDefault()
    moveDown()
    break
            

  }

}

document.addEventListener("keydown", keyboardPress)
