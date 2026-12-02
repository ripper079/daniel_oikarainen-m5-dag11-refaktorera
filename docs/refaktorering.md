# Refaktorering av kassan

## 1. Kodlukter jag hittade

Skriv minst åtta. En kodlukt är något som gör koden svår att läsa, ändra eller testa (till exempel dåliga namn, duplicering, långa funktioner, magiska tal, gammal `var`, `==` istället för `===`, global state).

| Var (rad)                     | Lukt           | Varför det är ett problem                                                                           |
| ----------------------------- | -------------- | --------------------------------------------------------------------------------------------------- | --- |
| 14,15,16,                     | Dåliga namn    | Så du vet vad den gör eller är lättare                                                              |     |
| 23,27,30,33,41                | Magiska Tal    | Tal säger mig inte mkt till skillnad från namngiva ting                                             |     |
| 27,30,36,62-65,81,83...       | Duplicering    | Mardröm att underhålla/ändra på flera ställen                                                       |     |
| 14, 90(gränsfall)             | Lång funktion  | Funktioner ska vara korta, svårt att följa koden                                                    |     |
| 26-35, 45-53(mer struktur)    | Djup nästling  | Lättare att gå vilse för varje nivå man går ner                                                     |     |
| 8                             | Global State   | En variabel som kan ändras var som helst. Deklarar helst lokalt eller skicka med som parameter      |     |
| 15-18,20,21,72,73,91,92       | Gammal Stil    | Oftast brukar nya feature innebära ngn förbättring och lösa ett problem som den gammla stilen har   |     |
| 27,30,33,35,62-65,81,83,85-86 | Blandad ansvar | Man vill helst seperera kod så dom är så oberoende av varandra som möjligt. Underlätttar tester bla |     |

OMG - Vad effektiv du var med att addera teknisk skuld till funktionerna.
Förlåt, men dom ser riktigt risiga ut :D! Värre än att hacka lök...
MASSIV refaktorisering måste till här! De får ett urval här

## 2. Min plan för moduler

Vilka moduler vill jag ha, och vad ansvarar varje för? (Plan FÖRE du kodar.)

| Modul      | Ansvar                                                     |
| ---------- | ---------------------------------------------------------- |
| konstanter | Samlingsplats för alla konstanter. Gäller för alla moduler |

Kommer Lägga till innan jag implementerar koden i separat modul.

## 3. Det jag valde bort

Vilka förbättringar övervägde jag men valde bort, och varför?

## 4. Stegen jag tog

Ett steg per rad. Efter varje steg: testerna gröna? commit-meddelande?

| Steg | Testerna gröna? | Commit |
| ---- | --------------- | ------ |
|      |                 |        |

## 5. Före och efter

- Längsta funktionen före (rader):
- Längsta funktionen efter (rader):
- Antal magiska tal före / efter:
- Fick jag ändra något i testerna? (Svaret ska vara nej.)

## 6. Reflektion

Vad var svårast? Vad blev bättre? Vad skulle jag göra annorlunda?
