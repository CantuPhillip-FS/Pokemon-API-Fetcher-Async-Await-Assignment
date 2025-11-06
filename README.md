<!-- README.md -->

# Pokémon API Fetcher – Async/Await Assignment

> **Full Sail University – Web Development Degree**  
> **Student:** Phillip Cantu  
> **ID:** 0005394162  
> **Email:** <pvcantu@student.fullsail.edu>

## 📌 Project Overview

This project demonstrates **asynchronous JavaScript/Node.js** using `async/await` and `fetch` to interact with the **[PokéAPI](https://pokeapi.co/)**.

- `assignmentTask()` generates a random Pokémon ID (1–151) and calls the getPokemonData function.
- `getPokemonData(id)` makes **two parallel API calls**:
  1. `https://pokeapi.co/api/v2/pokemon/{id}/` → name, height, weight, types
  2. `https://pokeapi.co/api/v2/pokemon-species/{id}/` → habitat, legendary status, English flavor text
- The function returns a typed `Pokemon` object and logs a friendly message.

## ⚡️ How to Run

1. Prerequisites
   You must have Node.js installed on your system.
   Download Node.js here → [https://nodejs.org/en](https://nodejs.org/en)
2. Clone the Repository
3. Run the Script

```bash
node index.js
```

Sample Output

```text
Congratulations! You've caught a Pikachu.

{
  name: 'pikachu',
  height: 4,
  weight: 60,
  habitat: 'forest',
  isLegendary: false,
  types: [ 'electric' ],
  Flavors: [
    'It occasionally uses an electric shock to recharge a fellow PIKACHU that is in a weakened state.',
    '...'
  ]
}
```

### 🔗 Resources

- PokéAPI: [https://pokeapi.co](https://pokeapi.co)
- Node.js: [https://nodejs.org/en](https://nodejs.org/en)
- Inspiration: [YouTube: Wait for Multiple Fetch Request to Finish](https://www.youtube.com/watch?v=gwY5wMe7Xbw)
