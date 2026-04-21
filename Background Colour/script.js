// const btn = document.getElementById("parent");

// btn.addEventListener("click", (e) => {
//   // console.log(e.target)
//   const target = e.target;
//   const body= document.querySelector("body");
//   body.style.backgroundColor=target.id
// });
const btn = document.getElementById("parent");

btn.addEventListener("click", (e) => {
  const target = e.target;
  const body = document.body;

  if (target.tagName === "BUTTON") {
    body.style.backgroundColor = target.id;
  }
});