# Design av Duckhunt The game

Nu ska vi designa ett spel Duckhunt.

## Krav för landningssida

1. Onepage med med sektioner, rader och kolumner. 



1. Stylad med CSS på ett snyggt sätt

1. Den ska vara responsiv, aka funka för platta och mobil.

1. Innehålla header med en navbar, inledningen av min onepage ska det finnas bilder som refererar till spelet

1. Det ska finnas en footer som är indelad i tre delar. Ska ha info som är relant för projektet och spelet.

## Tekniska krav, spelet

1. Konfigen som styr inställningarna ska flyttas till egna filer, easy.json, normal.json, hard.json. Konfiguartionen ska läsas in med fetch. Inställningarna ska styra t.ex. hastigheten och storleken på föremålet, tid som föremål visas med mera.

1. Innan man startar spelet ska man kunna välja svårighetsgrad via formulär. Rätt json-fil ska då läsas in och användas till den spelomgången.

1. Nya bilder ska användas, inget från Duckhunt.

1. Gör en sektion i onepage där spelet berättas om och spelidén. Lägg till bilder för att visualisera hur spelet ser ut. Förklara för användaren hur spelet fungerar och styrs.

1. i Min onepage skall det finnas en rad/Sektion som visar hur man kommer igång med spelet och spelar en spelomgång. Spelet kan startas i min onepage eller i en separat fil.

## Highscore lista i tabell

1. Visa poängen när man spelar en spelomgång

1. En spelomgång har tidsbegränsning. Man kan se tiden och den tickar ner. När tiden når 0 är spelomgången över.

## CSS-animationer

1. När man klickar på objektet försvinner det med en animation. Kanske en explosion?

1. Objektet ska röra sig på skärmen i en godtyckling riktning. Det ska förflytta sig sidled, uppifrån och ner eller i en slumpmässig riktning.

1. Gör ett intro till mitt spel. Precis innan spelet börjar händet det någon form av animation eller splash screen som visar spelets namn.

4. gör en outro till spelet, något som händer när spelet är avslutat.

5. Valfri animation... Anka som går?


## Krav 5, extra features

Ljud: Lägg till ljudeffekter i spelet.

Fler objekt: Lägg till fler typer av objekt som kan dyka upp i spelet där olika typer ger olika för/nackdelar.

Ett objekt ger extra bonuspoäng när man klickar på det.

Ett objekt som inte får klickas, om man klickar får man minuspoäng.

Ett objekt som ger extra tid.

Ett objekt som förstör alla andra objekt, om man klickar på det.

Valfri likvärdig feature.

## Spelarbat på mobil-läsplatta

Du måste ha utfört krav 4 och 5, för att kunna göra detta krav.

Gör så att ditt spel går att spela på mobilen eller på en läsplatta.

Gör en sektion i din onepage som beskriver hur du gjort för att spelet ska gå att spela på mobil/läsplatta. Lägg till bilder för att visualisera hur det ser ut på mobilen/läsplattan.

ALTERNATIVT

Gör så att spelet är indelat i olika nivåer med ökande svårighetsgrad. Du kan t.ex. börja med att göra en “easy” nivå, sedan en “normal” nivå och slutligen en “hard” nivå.

För att klara en nivå måste man nå ett visst antal poäng innan tiden är slut. Klarar man det så hoppar man till nästa nivå. Annars är spelet över.

Lägg till i highscorelistan vilken poäng och nivå och svårighetsgrad som spelaren nådde.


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