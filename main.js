const grid = document.querySelector("#grid");
const colorPicker = document.querySelector("#colorPicker");

let currentMode = "colorPicker";
  
  document.querySelector("#randomBtn").addEventListener("click", () => {
    currentMode = "random";
  })
  document.querySelector("#eraserBtn").addEventListener("click", () => {
    currentMode = "eraser";
  })
function createGrid(size) {
    grid.innerHTML = "";
    const squareSize = 500 / size;
   for (let i = 0; i < size; i++) {
    for (let j = 0; j < size; j++){
        const square = document.createElement("div");
        square.style.width = squareSize + "px";
        square.style.height = squareSize + "px";
        square.addEventListener("mouseover", () => {
            if (currentMode === "colorPicker") {
                square.style.backgroundColor = colorPicker.value;
            } else if (currentMode === "eraser") {
                square.style.backgroundColor = "";
            } else if (currentMode === "random") {
                const r = Math.floor(Math.random() * 256);
                const g = Math.floor(Math.random() * 256);
                const b = Math.floor(Math.random() * 256);
                square.style.backgroundColor = `rgb(${r}, ${g}, ${b})`; 
            }
        })
        grid.appendChild(square);
    }
    
   }
    
}

const resetBtn = document.querySelector("#resetBtn");
  resetBtn.addEventListener("click", () => {
    const size = parseInt(prompt("Enter the size of the grid (1-100):"));
    if (size > 0 && size <= 100) {
        createGrid(size);
    } else {
        alert("Please enter a number between 1 and 100");
    }
  })

createGrid(16);