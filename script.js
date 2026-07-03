document.addEventListener("DOMContentLoaded", () => {
  const book = document.getElementById("book");
  const cover = document.getElementById("leaf-cover");
  const sweet = document.getElementById("leaf-sweet");
  const savory = document.getElementById("leaf-savory");

  const leaves = [cover, sweet, savory];
  let step = 0;

  book.addEventListener("click", () => {
    if (step < leaves.length) {
      leaves[step].classList.add("flip");
      step++;
    } else {
      leaves.forEach((leaf) => leaf.classList.remove("flip"));
      step = 0;
    }
  });
});
