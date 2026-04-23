class Obstacle {
  constructor() {
    this.gameScreen = document.querySelector("#game-screen")
    this.width = 100
    this.height = 100

    // Calculate max left position based on window/gameScreen width
    const maxWidth = window.innerWidth - this.width
    this.left = Math.floor(Math.random() * maxWidth)

    this.top = -200

    //this creates the <img /> in js to append to the game screen
    this.element = document.createElement("img")
    this.element.style.position = "absolute"
    this.element.src = "images/ufo.png"
    this.element.style.height = `${this.height}px`
    this.element.style.width = `${this.width}px`
    this.element.style.top = `${this.top}px`
    this.element.style.left = `${this.left}px`
    //this actually adds the img to the DOM
    this.gameScreen.appendChild(this.element)

    // This tracks how many points/lives this obstacle takes away
    this.damage = 1
    this.points = 1
  }
  move() {
    this.top += 5
    this.updatePosition()
  }
  //this method visually shows us where the player move
  updatePosition() {
    this.element.style.top = `${this.top}px`
    this.element.style.left = `${this.left}px`
  }
}

// Create a new class that extends Obstacle for our Boss
class BossObstacle extends Obstacle {
  constructor() {
    super() // Call the constructor of the Obstacle class

    // Override properties for the Boss
    this.width = 150 // Make it bigger
    this.height = 150
    this.element.src = "images/Boss_1_A_Large.png" // New image

    // Update the element's style to match new size
    this.element.style.width = `${this.width}px`
    this.element.style.height = `${this.height}px`

    // This removes 2 lives instead of 1
    this.damage = 2
    this.points = 2
  }
}
