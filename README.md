# RC Balance Game

A dorm life type test for KENTECH RC (dormitory) students.

Users answer 12 balance game questions. The site then shows a four letter type code, like MBTI, that describes their dorm life style. It also suggests a roommate type that fits well and a roommate type that needs more talking.

Deployment URL: https://rc-balance-game.vercel.app

## Type code

| Letter | Meaning |
|---|---|
| E / I | Extrovert / Introvert |
| M / N | Morning bird / Night owl |
| T / R | Tidy / Relaxed |
| D / C | Delivery food / Cafeteria food |

Example. INRC means an introvert, night owl, relaxed and cafeteria type student.

## Main features

- Balance game with 12 questions, a progress bar and a back button
- Result page with the type code, type name, score bars for each letter pair and a short description
- Roommate match that shows a good match type and a type that needs more talking
- Copy link button that shares the result (for example #result=INRC)
- Type gallery with letter filter buttons that show only the types you choose
- The last result is saved in the browser with localStorage

## Pages

- Home. Introduction and start button
- Game. Questions and choices
- Result. Type code, description and roommate match
- Types. All 16 types with filters
- About. Purpose of the service and the meaning of each letter

## Files

- index.html. Page structure for all sections
- style.css. Layout and design
- script.js. Questions, result calculation, filters and page switching

## How to run locally

1. Download or clone this repository.
2. Open index.html in a web browser.

You can also run a simple local server in this folder.

```
python -m http.server 8000
```

Then open http://localhost:8000 in a browser.

## Deployment

This site is a static website with no build step. It is deployed on Vercel by importing this GitHub repository.
