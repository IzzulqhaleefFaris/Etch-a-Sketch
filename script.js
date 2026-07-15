const container = document.querySelector(".container");

function randomColor() {
    const red = Math.floor(Math.random() * 256);
    const green = Math.floor(Math.random() * 256);
    const blue = Math.floor(Math.random() * 256);

    const color = `rgb(${red}, ${green}, ${blue})`;
    return color;
}

function createGrid(gridSize) {
    container.innerHTML = "";
    const squareSize = 500 / gridSize;

    for (let i = 0; i < gridSize * gridSize; i++) {
        let div = document.createElement("div");
        div.classList.add("square");
        div.style.width = squareSize + "px";
        div.style.height = squareSize + "px";

        div.addEventListener("mouseenter", () => {
            div.style.backgroundColor = randomColor();
        });

        container.appendChild(div);
    }
}

const resizeButton = document.querySelector(".buttonInput");

resizeButton.addEventListener("click", () => {
    const userInput = prompt("Enter no .of grid per side");

    if (isNaN(userInput) || userInput.trim() === "") {
        alert("Please enter number only");
        return;
    }

    const gridSize = Number(userInput);

    if (gridSize >= 1 && gridSize <= 100) {
        createGrid(gridSize);
    } else {
        alert("Please enter a number between 1 and 100");
    }
});
