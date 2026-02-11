function toggleMenu(){
  const menu = document.getElementById("menu2");
  if(menu) menu.classList.toggle("open");
}

document.addEventListener("click", (e) => {
  const menu = document.getElementById("menu2");
  const btn = document.querySelector(".menuBtn");
  if(!menu || !btn) return;

  const clickedInside = menu.contains(e.target) || btn.contains(e.target);
  if(!clickedInside) menu.classList.remove("open");
});

const year = document.getElementById("year");
if(year) year.textContent = new Date().getFullYear();
let sliderIndex = 0;
let sliderTimer = null;

function sliderInit(){
  const slides = document.querySelectorAll("#heroSlider .slide");
  const dotsWrap = document.getElementById("sliderDots");
  if(!slides.length || !dotsWrap) return;

  dotsWrap.innerHTML = "";
  slides.forEach((_, i) => {
    const d = document.createElement("button");
    d.className = "dot" + (i===0 ? " active" : "");
    d.type = "button";
    d.addEventListener("click", () => sliderGo(i));
    dotsWrap.appendChild(d);
  });

  sliderTimer = setInterval(() => sliderNext(), 4500);
}

function sliderGo(i){
  const slides = document.querySelectorAll("#heroSlider .slide");
  const dots = document.querySelectorAll("#sliderDots .dot");
  if(!slides.length) return;

  slides[sliderIndex].classList.remove("active");
  dots[sliderIndex].classList.remove("active");

  sliderIndex = i;

  slides[sliderIndex].classList.add("active");
  dots[sliderIndex].classList.add("active");
}

function sliderNext(){
  const slides = document.querySelectorAll("#heroSlider .slide");
  if(!slides.length) return;
  sliderGo((sliderIndex + 1) % slides.length);
}

function sliderPrev(){
  const slides = document.querySelectorAll("#heroSlider .slide");
  if(!slides.length) return;
  sliderGo((sliderIndex - 1 + slides.length) % slides.length);
}

document.addEventListener("DOMContentLoaded", sliderInit);
