let gridContainer = document.querySelector("#grid-container");
// Use fragment to prevent page re-render until container is added to the DOM
let fragment = document.createDocumentFragment();
let numDivs = 16;

for (let i = 0; i < numDivs ** 2; i++) {
  const div = document.createElement("div");
  // for the box size to scale with grid dimensions
  div.style.flex = `1 1 ${(1 / numDivs) * 100}%`;
  div.classList.add("grid-box");

  div.addEventListener("mouseover", (e) => {
    e.target.style.backgroundColor = "blue";
  });

  fragment.appendChild(div);
}

gridContainer.appendChild(fragment);
