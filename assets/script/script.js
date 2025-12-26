const next = document.querySelector("#carousel_next");
const but = document.querySelector("#but");
const perv = document.querySelector("#carousel_perv");
const inner = document.querySelector("#carousel_inner");
const carouselGradient = document.querySelector(".carousel_gradient")
const carouselTitle = document.querySelector(".carousel_title")

colors = ["linear-gradient(180deg,rgba(28, 163, 217, 1) 0%,rgba(0, 0, 0, 1) 100%)","linear-gradient(180deg,rgba(210, 3, 3, 1) 0%,rgba(0, 0, 0, 1) 100%)",
    "linear-gradient(180deg,rgba(113, 3, 210, 1) 0%,rgba(0, 0, 0, 1) 100%)", "linear-gradient(180deg,rgba(3, 210, 48, 1) 0%,rgba(0, 0, 0, 1) 100%)",
    "linear-gradient(180deg,rgba(210, 3, 103, 1) 0%,rgba(0, 0, 0, 1) 100%)", "linear-gradient(180deg,rgba(55, 3, 210, 1) 0%,rgba(0, 0, 0, 1) 100%)"]

titles = ["okarun","momo",  "seiko", "turbo babka", "aira", "evileye"]

const items = document.querySelectorAll(".carousel_item");
let number = 0;
document.querySelector("#carousel_inner").scrollLeft

console.log(items);


next.addEventListener('click', ()=>{
    carouselGradient.style.animationName = "none"
    document.querySelector("#carousel_inner").scrollLeft += 1000
    number += number < items.length - 1 ? 1 : 0;
    carouselGradient.style.animationName = "gradient"
    carouselGradient.style.background = colors[number]
    console.log(number);
    console.log(items[number-1].lastElementChild);
    items[number-1].classList.remove("right", "left")
    items[number].classList.add("right")
    carouselTitle.innerText = titles[number];
})
perv.addEventListener('click', ()=>{
    carouselGradient.style.animationName = "none"
    document.querySelector("#carousel_inner").scrollLeft -= 1000
    number -= number > 0 ? 1 : 0;
    carouselGradient.style.animationName = "gradient"
    carouselGradient.style.background = colors[number]
    items[number+1].classList.remove("left", "right")
    items[number].classList.add("left")
    carouselTitle.innerText = titles[number];
    console.log(items[number]);
})