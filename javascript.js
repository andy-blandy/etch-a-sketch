// NEXT STEPS:

// Create a 16x16 grid of square divs
function CreateGrid(gridSize){
    const container = document.querySelector(".container");
    for (let i = 0; i < gridSize; i++){
        let row = document.createElement("div");
        row.classList.add("col");
        for (let j = 0; j < gridSize; j++){
            const div = document.createElement("div");
            div.classList.add("tile");
            row.appendChild(div);
        }
        container.appendChild(row);
    }
}

CreateGrid(30);