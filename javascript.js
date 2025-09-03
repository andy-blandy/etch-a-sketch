// NEXT STEPS:

const container = document.querySelector(".container");
const changeSizeButton = document.querySelector("button");

// Create a 16x16 grid of square divs
function CreateGrid(gridSize){
    for (let i = 0; i < gridSize; i++){
        let row = document.createElement("div");
        row.classList.add("col");
        for (let j = 0; j < gridSize; j++){
            const div = document.createElement("div");
            div.classList.add("tile");
            AddEventListeners(div);
            row.appendChild(div);
        }
        container.appendChild(row);
    }
}

function AddEventListeners(newDiv) {
    newDiv.addEventListener("mouseenter", () => {
        newDiv.setAttribute("style", "background: black;");
    });

    newDiv.addEventListener("mouseleave", () => {
        newDiv.setAttribute("style", "background: clear;");
    });
}

CreateGrid(30);

// Add code for button to change the size of the grid

changeSizeButton.addEventListener("click", ChangeSize);

function ChangeSize() {
    let newSize = prompt("Enter a new size for the grid", 60);
    console.log(newSize);
    if (newSize != null) {
        // Delete current grid
        while(container.firstChild) {
            container.removeChild(container.firstChild);
        }
        
        // Create new grid
        CreateGrid(newSize);
    }
}