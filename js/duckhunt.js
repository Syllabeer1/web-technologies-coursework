let duckGame = {}

let timerInterval
let duckInterval
let duckSpawnInterval

let directionX = 1
let directionY = 1

function setupGame() {
  const background = document.querySelector('input[name="background"]:checked')
  const speltid = document.querySelector('input[name="speltid"]:checked')
  const hastighet = document.querySelector('input[name="hastighet"]:checked')
  const svarighet = document.querySelector('input[name="svarighet"]:checked')

  duckGame = {
    background: Number(background.value),
    speltid: Number(speltid.value),
    hastighet: Number(hastighet.value),
    svarighet: Number(svarighet.value),
    score: 0,
    duckImage: "",
    maxDucks: 5,
    numberofDucks: 0,
  }


}


document.getElementById("startaSpel").addEventListener("click", async function () {
  setupGame()

  document.body.innerHTML = "<h1>Please wait....</h1>"
    
  await getBackground()
  await getDuck()

  console.log(duckGame)

  startGame()

})

async function getBackground() {

  if (duckGame.background === 0) {
    duckGame.background = Math.floor(Math.random() * 5) + 1

  }
  let temp = await fetch(`https://raw.githubusercontent.com/bth-webtec/teacher/refs/heads/main/kmom06/backgrounds/${duckGame.background}.jpg`) // Hämta bilddatan

  let blob = await temp.blob() // Skapa en blob

  let backgroundImage = URL.createObjectURL(blob) // Hämta en användbar URL från blob

  document.body.style.backgroundImage = `url(${backgroundImage})` // Sätt bilden som bakgrun
  document.body.classList.add("background") // Lägg till css klassen
}

async function getDuck() {
  let temp = await fetch('https://raw.githubusercontent.com/bth-webtec/teacher/refs/heads/main/kmom06/duck/duck.png')
  let blob = await temp.blob()

  let duckImage = URL.createObjectURL(blob)

  duckGame.duckImage = duckImage
}

function spawnDuck() {
  const duck = document.createElement('img')

  duck.src = duckGame.duckImage
  duck.className = "duck"

  directionX = Math.floor(Math.random() *2) * 2 - 1
  directionY = Math.floor(Math.random() *2) * 2 - 1

  if (duckGame.svarighet === 1) {
    duck.style.width = "150px"
    duck.style.height = "150px"
  }
  if (duckGame.svarighet === 2) {
    duck.style.width = "100px"
    duck.style.height = "100px"
  }
  if (duckGame.svarighet === 3) {
    duck.style.width = "50px"
    duck.style.height = "50px"
  }


  let duckSize = 100

  const x = Math.floor(Math.random() * (window.innerWidth - duckSize))
  const y = Math.floor(Math.random() * (window.innerHeight - duckSize))

  duck.style.top = y + 'px'
  duck.style.left = x + 'px'

  document.getElementById("game").appendChild(duck)

  duck.addEventListener("click", function () {
    if (duckGame.svarighet === 1) {
      duckGame.score += 1
    }
    if (duckGame.svarighet === 2) {
      duckGame.score += 2
    }
    if (duckGame.svarighet === 3) {
      duckGame.score += 3
    }


    document.getElementById("score").textContent = "Poäng: " + duckGame.score
    duck.remove()
    spelaTraffLjud()
  })

}

function moveDuck() {
  const ducks = document.querySelectorAll(".duck")

  ducks.forEach(duck => {

    let x = duck.offsetLeft
    let y = duck.offsetTop

    x = x + (80 * directionX)
    y = y + (80 * directionY)

    if (x + duck.offsetWidth >= window.innerWidth) {
      directionX = -1
    }

    if (x <= 0){
      directionX = 1
    }

    if (y + duck.offsetHeight >= window.innerHeight) {
      directionY = -1
    }

    if (y <= 0){
      directionY = 1
    }

    duck.style.top = y + 'px'
    duck.style.left = x + 'px'
  })

}

function startGame() {
  document.body.innerHTML = `
        <audio id="awp" src="sounds/awp.mp3" preload="auto"></audio>
        <div id="score">Poäng: ${duckGame.score}</div>
        <div id="time">Tid: ${duckGame.speltid}</div>
        <div id="game"></div>`
  
  duckSpawnInterval = setInterval(() => {
    if (document.querySelectorAll(".duck").length < duckGame.maxDucks) {
      spawnDuck()
    }
  }, 2000)

  let timeLeft = duckGame.speltid

  timerInterval = setInterval(function () {
    timeLeft--

    document.getElementById("time").textContent = "Tid: " + timeLeft

    if(timeLeft <= 0) {
      clearInterval(timerInterval)
      endGame()


    }

  }, 1000)

  duckInterval = setInterval(function () {
    moveDuck()
  }, duckGame.hastighet * 1000)

}


function endGame() {
  clearInterval(duckSpawnInterval)
  clearInterval(timerInterval)
  clearInterval(duckInterval)
  document.body.innerHTML = `
        <h1>Spelet är slut!</h1>
        <h2>Du fick ${duckGame.score} poäng.</h2>
        <button onclick="location.reload()">Spela igen</button>
        `

}


function spelaTraffLjud() {
  const ljud = document.getElementById("awp")

  ljud.currentTime = 0
  ljud.volume = 0.2
  ljud.play()

}


/// 'https://raw.githubusercontent.com/bth-webtec/teacher/refs/heads/main/kmom06/duck/duck.png'