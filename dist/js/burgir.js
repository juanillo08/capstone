const btn = document.querySelector('.burgir');
const header = document.querySelector('.header');
const nav = document.querySelector('.header__content');
const dropdowns = document.querySelectorAll("a"); 

btn.addEventListener("click", () => {
nav.classList.toggle("open");
header.classList.toggle("open");
});

dropdowns.forEach((dropdown) => {
    dropdown.addEventListener("click", () => {
        dropdown.nextElementSibling.classList.toggle("open");
    });
});

const burgirBtn = document.querySelector(".burgir");
const headerNav = document.querySelector(".header__nav");



burgirBtn.addEventListener("click", () => {
    burgirBtn.classList.toggle("open");
    headerNav.classList.toggle("open");
    
});


var slider = tns({
    container: '.star__slider',
    items: 1,
    slideBy: 'page',
    speed:  400,
    gutter: 100,
    autoplay: true,
    nav: false,
    navPosition: "bottom",
    controls: false,
    autoplayButtonOutput: false,
    mouseDrag: true,	
    prevButton:false,

  });


var slider = tns({
    container: '.kitch__slider',
    items: 1,
    slideBy: 'page',
    speed:  400,
    gutter: 100,
    autoplay: false,
    nav: false,
    navPosition: "bottom",
    controls: false,
    autoplayButtonOutput: false,
    mouseDrag: true,	
    prevButton:true,

  });

var slider = tns({
    container: '.living__slider',
    items: 1,
    slideBy: 'page',
    speed:  400,
    gutter: 100,
    autoplay: false,
    nav: false,
    navPosition: "bottom",
    controls: false,
    autoplayButtonOutput: false,
    mouseDrag: true,	
    prevButton:true,

  });










// const burgirBtn = document.querySelector(".burgir");
// const headerNav = document.querySelector(".header__nav");



// burgirBtn.addEventListener("click", () => {
//     burgirBtn.classList.toggle("open");
//     headerNav.classList.toggle("open");
    
// });