# Space and Aliens 🚀👽

A retro-style 2D space shooter game built entirely with Vanilla JavaScript, HTML5, and pure CSS. In this game, players control a spaceship defending against an endless wave of incoming alien UFOs. Shoot lasers, dodge enemies, and try to get the highest score!

## 🎮 How to Play
* **Move Left/Right**: Use the `Left` and `Right` arrow keys to steer your spaceship.
* **Shoot**: Press the `Spacebar` to fire lasers at the alien ships.
* **Objective**: Destroy incoming aliens to increase your score, but don't let them hit you! You have 3 lives before it's Game Over.

## 🛠 Technologies Used
This project was built from scratch without the use of any external frameworks or libraries (No React, No Phaser, etc.).
* **HTML5**: For the semantic structure of the game screens (Start, Game, Game Over).
* **CSS3**: For all styling, layout (Flexbox), and animations. The moving starfield background is created entirely using pure CSS `radial-gradient` parallax layers!
* **Vanilla JavaScript (ES6+)**: For the core game logic and mechanics.

## 💻 Technical Highlights

This project demonstrates several core software engineering concepts:

### Object-Oriented Programming (OOP)
The game is structured using JavaScript ES6 Classes (`Game`, `Player`, `Obstacle`, and `Projectile`). The `this` keyword is heavily utilized to encapsulate state (like position, health, and speed) and behavior within individual objects. 

### DOM Manipulation
This game relies heavily on manipulating the Document Object Model (DOM) to render the graphics:
* Dynamically creating elements using `document.createElement()`.
* Injecting them into the screen using `appendChild()`.
* Tracking their movements via CSS `style.left` and `style.top` properties.
* Removing destroyed elements with `.remove()`.

### Game Loop & Arrays (`for` loops)
The game runs on a continuous `setInterval` loop that updates positions and checks for collisions every frame. 
* Multiple active elements (like lasers and aliens) are stored in JavaScript Arrays.
* Standard `for` loops are used every frame to iterate through these arrays, move the objects, and clean them up if they go off-screen or collide.

### Collision Detection
Custom collision detection logic uses `getBoundingClientRect()` to calculate if the rectangular boundaries of the spaceship, lasers, and aliens overlap.

### Local Storage & Data Parsing
High scores are saved persistently in the browser so they aren't lost when you refresh the page.
* The scores array is converted to a string using `JSON.stringify()` before being saved to `localStorage`.
* When the game ends, `JSON.parse()` is used to retrieve the stored string, convert it back into a JavaScript array, sort the scores, and display the Top 3 High Scores.

## 🚀 Setup & Installation
Because this is a pure Frontend application, no build steps or servers are required!
1. Clone this repository to your local machine.
2. Open `index.html` in any modern web browser.
3. Click "Start Game" and enjoy!
