# Design av Duckhunt The game

Nu ska vi designa ett spel Duckhunt.

## Krav

1. Spela spelet Duckhunt
1. Spelplan i webbsida
1. Visa poängställning på varje klickad anka. en anka ger en poäng
1. Slumpa fram en position för en anka och visa upp den på skärmen.
1. När ankan visas så kan spelaren klicka på den. 
    1. Ett klick ger en poäng, 
    1. och ankan ska då försvinna från spelskärmen.
1. Visa som mest ankor samtidigt.

## Tekniska beslut

1. Spelet skall bara fungera med HTMl, CSS och JavaScript.
1. Använd ej canvas elementet.

## Pseudokod

```text
ConfigGameProperties {
    duckImagePath
    score
    maxDucks
}

DrawGameArea()
SetSCoreToZero()¨

while(true)
    if numberofDucks < 5
    SpawnADuck

function spawnADuck()
    createDuck
    addDucktoDom
    addEventListener click destroyduck incScore


EndGame()
```

## Flödesdiagram

```mermaid

---
title: DuckHunt the Game
---

flowchart TB
A("Config the game properties {}") --> 
B("Create the game area")
B --> C("While true spawn ducks")
B --> Z("End game")

```