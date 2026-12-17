let elephantGame = {}
let gameIsRunning = false
let hannibalSpawnInterval
let timerInterval
let timerIntervalCountdown
let arrowInterval
let counterVict = 0

function toggleSelected(event) {
  event.target.classList.toggle("selected")
}

// Funktion som hämtar data från form och konfigurerar spelet

function setupGame() {
  const spelarnamn = document.querySelector('input[name="spelarnamn"]')
  const svarighet = document.querySelector('input[name="svarighet"]:checked')


  elephantGame = {
    speltid: 60,
    svarighet: Number(svarighet.value),
    score: 0,
    elephantImage: "",
    spelarnamn: (spelarnamn.value),
  

  
  }

}

document.getElementById("myForm").addEventListener("submit", async function (event) {
  event.preventDefault()
  setupGame()

  elephantGame.config = await loadConfig(elephantGame.svarighet)

  document.body.innerHTML = "<h1>Please wait....</h1>"



  await getSplashscreen()
  await new Promise(resolve => setTimeout(resolve, 10000)) // Loadingscreen timer
  await getBackground()
  await getElephant()
  await getHannibal()

  console.log(elephantGame)

  startGame()
})

// Funktion för at starta spelet


function startGame() {
  counterVict = 0
  gameIsRunning = true
  document.body.innerHTML = `
        <audio id="piltraff" src="sounds/piltraff.mp3" preload="auto"></audio>
        <audio id="victory" src="sounds/victory.mp3" preload="auto"></audio>
        <audio id="roar" src="sounds/roar.mp3" preload="auto"></audio>
        <div id="score">Poäng: ${elephantGame.score}</div>
        <div id="time">Tid: ${elephantGame.speltid}</div>
        <div id="game"></div>
        
        <div id="controls">
        <button id="up">↑</button>
        <div class ="middle-controls">
        <button id="left">←</button>
        <button id="down">↓</button>
        <button id="right">→</button>
        </div>
        
    </div>`

  document.body.classList.remove("splash")
  document.body.classList.add("background")
     

  document.getElementById("up").addEventListener("click", moveUp)
  document.getElementById("down").addEventListener("click", moveDown)
  document.getElementById("left").addEventListener("click", moveLeft)
  document.getElementById("right").addEventListener("click", moveRight)


  spawnElephant()


  // Touchkontroller för platta/mobil

  createArrow()
  hannibalSpawnInterval = setInterval(() => {
    if (gameIsRunning) {
      spawnHannibal()
    }
  }, Math.random() * 20000)


  arrowInterval = setInterval(function () {
    if (gameIsRunning) {
      createArrow()
    }


  }, elephantGame.config.arrowInterval)



  let timeLeft = elephantGame.speltid



  timerInterval = setInterval(function () {
    timeLeft--

    document.getElementById("time").textContent = "Tid: " + timeLeft


    if(timeLeft <= 0) {
      clearInterval(timerInterval)
      clearInterval(hannibalSpawnInterval)
      clearInterval(arrowInterval)
      endGame()
    }

    let elephant = document.getElementsByClassName("elephant")

    
    if(elephant.length == 0) {
      if (counterVict == 3 || counterVict == 2 || counterVict == 1) {
        elephantGame.score += timeLeft + elephantGame.config.scoreAdder

      }
      document.getElementById("score").textContent =
      "Poäng: " + elephantGame.score
  
      endGame()
    }



    

  }, 1000)
}

// Funktion för att avsluta spelet

function endGame() {
  gameIsRunning = false
  clearInterval(timerInterval)
  clearInterval(arrowInterval)
  saveHighScore()
  document.body.innerHTML = `
        <audio id="outro" src="sounds/shine.mp3" preload="auto"></audio>
        <h1>Spelet är slut!</h1>
        <h2>Din insats för Kartago genererade ${elephantGame.score} poäng.</h2>
        <button onclick="sessionStorage.setItem('spelaIgen', 'true'); location.reload()"
        >Tillbaka till menyn</button >

`
  document.body.classList.add("game-over") // animation för game over-screen.
  outro()

  for (let i = 0; i < 40; i++) {
    const sparkle = document.createElement("span")
    sparkle.className = "sparkle"
    sparkle.textContent = "✦"
    sparkle.style.left = Math.random() * 100 + "vw"
    sparkle.style.top = Math.random() * 100 + "vh"
    sparkle.style.animationDelay = Math.random() * 2 + "s"

    document.body.appendChild(sparkle)



  }

}



// Funktioner för hämta bilder, intro och outro nedan samt 'spawna' elefanter och Hannibalikon



async function getBackground() {

  document.body.innerHTML = ``

  let temp = await fetch("https://raw.githubusercontent.com/Syllabeer1/Sylla-s-Rep/main/alpsbann.png") // Hämta bilddatan

  let blob = await temp.blob() // Skapa en blob

  let backgroundImage = URL.createObjectURL(blob) // Hämta en användbar URL från blob

  document.body.style.backgroundImage = `url(${backgroundImage})` // Sätt bilden som bakgrund
  document.body.classList.add("background") // Lägg till css klassen
}

  
async function getSplashscreen() {

  let temp = await fetch("https://raw.githubusercontent.com/Syllabeer1/Sylla-s-Rep/main/crossing.jpg") // Hämta bilddatan

  let blob = await temp.blob() // Skapa en blob

  let backgroundSplash = URL.createObjectURL(blob) // Hämta en användbar URL från blob

  let countdown = 10

  document.body.innerHTML = `<audio id="overmountain" src="sounds/overmountain.mp3" preload="auto"></audio>`
  intro()
  let div = document.createElement("div")
  div.id = "countdown"
  document.body.appendChild(div)




  document.body.style.backgroundImage = `url(${backgroundSplash})`
  document.body.classList.add("splash") // Lägg till css klassen

  timerIntervalCountdown = setInterval(function () {
    countdown--

    
    document.getElementById("countdown").textContent = "Nedräkning för att korsa Alperna med tre elefanter, gör dig redo!  "  + countdown

    if (countdown <= 0) {
      clearInterval(timerIntervalCountdown)
    }

  }, 1000)




}

async function getElephant() {
  let temp = await fetch("https://raw.githubusercontent.com/Syllabeer1/Sylla-s-Rep/main/elephant.svg")
  let blob = await temp.blob()

  let elephantImage = URL.createObjectURL(blob)

  elephantGame.elephantImage = elephantImage
}

function spawnElephant(){
  for (let i = 0; i < 3; i++) {
    const elephant = document.createElement("img")

    elephant.src = elephantGame.elephantImage
    elephant.className = "elephant"

    const storlek = elephantGame.config.elephantSize

    elephant.style.width = storlek + "px"
    elephant.style.height = storlek + "px"

    elephant.style.position = "fixed"
    elephant.style.left = (10 + i * 150) + "px"
    elephant.style.bottom = (10 + i * 150) + "px"
    

    elephant.addEventListener("click", toggleSelected)

    document.getElementById("game").appendChild(elephant)


  
  }
}

async function getHannibal() {
  let temp = await fetch("https://raw.githubusercontent.com/Syllabeer1/Sylla-s-Rep/main/Portrait_Hannibal_Barca.jpg")
  let blob = await temp.blob()

  let hannibalImg = URL.createObjectURL(blob)

  elephantGame.hannibalImg = hannibalImg
}
function expandHannibal(hannibal) {
  hannibal.classList.add("activate")

  hannibal.addEventListener("animationend", function () {
    roar()
    hannibal.remove()

  }, { once: true })
}

function spawnHannibal() {
  const hannibal= document.createElement('img')

  hannibal.src = elephantGame.hannibalImg
  hannibal.className = "hannibal"

  let randomDir = 150

  const x = Math.floor(Math.random() * (window.innerWidth - randomDir))
  const y = Math.floor(Math.random() * (window.innerHeight - randomDir))

  hannibal.style.top = y + 'px'
  hannibal.style.left = x + 'px'

  document.getElementById("game").appendChild(hannibal)

  hannibal.addEventListener("click", function () {
    const arrows = document.querySelectorAll(".arrow")

    expandHannibal(hannibal)
    for (const arrow of arrows){
      arrow.remove()
    }

    spelaTraffLjud()
  })

}

// Funktioner för keyboard och kontroller nedan

function keyboardPress(event){

  if (!gameIsRunning) return
  const key = event.key

  switch (key) {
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


function moveRight() {
  const all = document.querySelectorAll(".selected")

  for (const item of all) {
    if (item.offsetLeft + item.offsetWidth + 1 <= window.innerWidth) {
      item.style.left = item.offsetLeft + 5 + "px"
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
  const maxTop = window.innerHeight * 0.50

  for (const item of all) {
    if (item.offsetTop - 5 >= maxTop) {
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


// Funktioner för att spawna pilar nedan

function createArrow() {
  const arrow = document.createElement("div")
  arrow.classList.add("arrow")


  if (Math.random() < 0.5) {

    arrow.style.left = Math.floor(Math.random() * Math.max(0, window.innerWidth - 40)) + "px"
    arrow.style.top = "-40px"

  }
  else{
    arrow.classList.add("arrow-left")
    arrow.style.top = Math.floor(window.innerHeight / 2) + Math.random() * (window.innerHeight / 2 ) + "px"
    arrow.style.transform = "rotate(90deg)" // roterar pilen 90grader så att de pekar rätt håll animationsmässigt
  }

  document.body.appendChild(arrow)
  watchCollision(arrow)
}


// Funktion för att kontrollera ifall pilens rektangulära area är inom elefantens area

function checkArrowCollision(arrow, elephant) { 
  const a = arrow.getBoundingClientRect() // Hämtar pilarnas aktuellt rektangulära område i förhållande till webbläsarens synliga fönster
  const e = elephant.getBoundingClientRect() // Hämtar elefanterna aktuellt rektangulära område i förhållande till webbläsarens synliga fönster

  return ( // alla fyra villkor måste vara sanna
    a.left < e.right && // Pilens vänsterkant är till vänster om elefantens högerkant
        a.right > e.left && // Pilens högerkant är till höger om elefantens vänsterkant
        a.top < e.bottom && // Pilens överkant är ovanför elefantens underkant
        a.bottom > e.top // Pilens underkant är nedanför elefantens överkant
  )

}

// Funktion som använder checkArrowCollision för att att sedan aktivera explodeElephant funktioner som tar bort elefant, följt av pilen som träffar elefant blir borttagen. Pilträff ljud spelas även upp

function watchCollision(arrow) {
  function check() {
    if (!arrow.isConnected) { // Kontrollerar om pilen fortfarande finns kvar i HTML-dokumentet. Om det är "connected"
      return
    }

    const elephants = document.querySelectorAll(".elephant") // hämtar alla nuvarande elefant HTML-element

    for (const elephant of elephants) {


      if (elephant.classList.contains("exploding")) continue // Om en elefant håller på att dö så inte flera pilar kan träffa samma elefant

      if(checkArrowCollision(arrow,elephant)) { // Undersöker om den aktuella pilen överlappar den aktuella elefanten
        explodeElephant(elephant)
        arrow.remove()
        spelaTraffLjud()
        elephantGame.score -= elephantGame.svarighet

        document.getElementById("score").textContent =
                "Poäng: " + elephantGame.score


        return
      }

    }
    requestAnimationFrame(check)

  }

  requestAnimationFrame(check)
}

function checkBounds() { // När en elefant når högra skärmens kant så försvinner de och spelaren får poäng
  const elephants = document.querySelectorAll(".elephant")

  elephants.forEach(elephant => {
    const rect = elephant.getBoundingClientRect()

    if (rect.right >= window.innerWidth) {
      elephant.remove()
      victorySound()

      elephantGame.score += elephantGame.svarighet

      document.getElementById("score").textContent =
    "Poäng: " + elephantGame.score
  

    }
  

  })
  requestAnimationFrame(checkBounds)

}
requestAnimationFrame(checkBounds)



function explodeElephant(elephant) { // Elefant exploderar via CSS-animationer
  elephant.classList.add("exploding")

  elephant.addEventListener("animationend", function () {
    elephant.remove()

  }, { once: true })
}



// Funktioner för ljuduppspelning nedan.

function intro() {
  const intro = document.getElementById("overmountain")

  intro.currentTime = 0
  intro.volume = 0.3
  intro.play()

}

function victorySound() {
  const ljud = document.getElementById("victory")

  ljud.currentTime = 0
  ljud.volume = 0.2
  ljud.play()
  counterVict ++

}


function roar() {
  const roar = document.getElementById("roar")

  roar.currentTime = 0
  roar.volume = 0.3
  roar.play()

}

function outro() {
  const outro = document.getElementById("outro")

  outro.currentTime = 0
  outro.volume = 0.3
  outro.play()

}


function spelaTraffLjud() {
  const ljud = document.getElementById("piltraff")

  ljud.currentTime = 0
  ljud.volume = 0.2
  ljud.play()

}


// Funktioner för konfiguration via JSON-fil samt funktioner för Highscore Leaderboard nedan.


async function loadConfig(difficulty) {
  const filnamn = 
  difficulty === 1 ? "easy.json" :
    difficulty === 2 ? "normal.json" :
      difficulty === 3 ? "hard.json" :
        difficulty === 4 ? "impossible.json" :
          "noroadsleadtorome.json"


  const response = await fetch(`config/${filnamn}`)


  if (!response.ok) {
    throw new Error("Kunde inte läsa in konfigurationen")

  }

  const config = await response.json()

  return config

}

function saveHighScore() {
  let highscores = JSON.parse(localStorage.getItem("highscores")) || []

  highscores.push({
    spelarnamn: elephantGame.spelarnamn,
    score: elephantGame.score,
    svarighet: elephantGame.svarighet
  })

  localStorage.setItem("highscores", JSON.stringify(highscores))
}

function showHighScores() {
  let highscores = JSON.parse(localStorage.getItem("highscores")) || []
  let tableBody = document.getElementById("myTableBody")

  if (!tableBody) return

  highscores.sort((a, b) => b.score - a.score)

  tableBody.innerHTML = ""

  highscores.forEach(function(result) {
    tableBody.innerHTML += `
    <tr>
      <td>${result.spelarnamn}</td>
      <td>${result.score}</td>
      <td>${result.svarighet === 1 ? "Easy" :
    result.svarighet === 2 ? "Normal":
      result.svarighet === 3 ? "Hard":
        result.svarighet === 4 ? "Impossible?":
          result.svarighet === 5 ? "No roads lead to Rome!": "Okänd"}</td>
    </tr>
    `

  })
}

if (sessionStorage.getItem("spelaIgen") === "true") {
  sessionStorage.removeItem("spelaIgen")
} else {
  localStorage.removeItem("highscores")
}

showHighScores()
