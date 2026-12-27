const gridContainer = document.querySelector("#grid-container");
let randomColor = `rgb(${Math.random() * 255}, ${Math.random() * 255}, ${Math.random() * 255})`;
let divOpacity = 0.1;

const resetBtn = document.querySelector("#reset");
resetBtn.addEventListener("click", () => window.location.reload());

const changeGridBtn = document.querySelector("#change-grid");
changeGridBtn.style.backgroundColor = randomColor;
changeGridBtn.addEventListener("click", () => {
  let numSquares = parseInt(prompt("Number of squares(1-100):"));
  if (numSquares && numSquares <= 100) {
    gridContainer.replaceChildren();
    drawGrid(numSquares);
  } else {
    alert("Invalid input entered.");
  }
});

function drawGrid(numDivs) {
  let fragment = document.createDocumentFragment(); // Use fragment to prevent page re-render until container is added to the DOM

  for (let i = 0; i < numDivs ** 2; i++) {
    let div = document.createElement("div");
    div.style.flex = `1 1 ${(1 / numDivs) * 100}%`; //for the box size to scale with grid dimensions
    div.classList.add("grid-box");

    div.addEventListener("mouseover", (e) => {
      if (e.target.style.backgroundColor === "") {
        if (divOpacity < 1) {
          divOpacity += 0.1;
        }
        e.target.style.backgroundColor = randomColor;
        e.target.style.opacity = divOpacity;
      }
    });

    fragment.appendChild(div);
  }

  gridContainer.appendChild(fragment);
}

drawGrid(16);
