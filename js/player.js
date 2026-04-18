class Player {
  constructor(left, top, width, height, playerImage) {
    this.gameScreen = document.querySelector("#game-screen");
    this.left = left;
    this.top = top;
    this.width = width;
    this.height = height;
    this.directionX = 0;
    this.directionY = 0;
    //this creates the <img /> in js to append to the game screen
    this.element = document.createElement("img");
    this.element.style.position = "absolute";

    this.element.src = playerImage; // './images/carImage.png'
    this.element.style.height = `${height}px`;
    this.element.style.width = `${width}px`;
    this.element.style.top = `${this.top}px`;
    this.element.style.left = `${this.left}px`;
    //this actually adds the img to the DOM
    this.gameScreen.appendChild(this.element);
  }
  move() {
    this.left += this.directionX;
    this.top += this.directionY;
    
    // Define screen boundaries
    const maxLeft = window.innerWidth - this.width;
    const maxTop = window.innerHeight - this.height;

    if (this.left < 0) {
      this.left = 0;
    }
    if (this.left > maxLeft) {
      this.left = maxLeft;
    }
    if (this.top < 0) {
      this.top = 0;
    }
    if (this.top > maxTop) {
      this.top = maxTop;
    }

    this.updatePosition();
  }
  //this method visually shows us where the player move
  updatePosition() {
    this.element.style.top = `${this.top}px`;
    this.element.style.left = `${this.left}px`;
  }
  didCollide(obstacle) {
    const playerRect = this.element.getBoundingClientRect();
    const obstacleRect = obstacle.element.getBoundingClientRect();

    if (
      playerRect.left < obstacleRect.right &&
      playerRect.right > obstacleRect.left &&
      playerRect.top < obstacleRect.bottom &&
      playerRect.bottom > obstacleRect.top
    ) {
      this.element.classList.add("spin");
      setTimeout(() => {
        this.element.classList.remove("spin");
      }, 500);
      return true;
    } else {
      return false;
    }
  }
}
