// ==========================
// TYPING ANIMATION
// ==========================

const roles = [
  "Data Analyst",
  "Power BI Developer",
  "SQL Specialist",
  "Python Developer",
  "Business Intelligence Enthusiast"
];

let roleIndex = 0;
let charIndex = 0;

const typingElement =
document.querySelector(".hero-left h2");

function typeText(){

if(!typingElement) return;

if(charIndex < roles[roleIndex].length){

typingElement.textContent +=
roles[roleIndex].charAt(charIndex);

charIndex++;

setTimeout(typeText,100);

}
else{

setTimeout(deleteText,1500);

}

}

function deleteText(){

if(charIndex > 0){

typingElement.textContent =
roles[roleIndex].substring(
0,
charIndex - 1
);

charIndex--;

setTimeout(deleteText,50);

}
else{

roleIndex++;

if(roleIndex >= roles.length){

roleIndex = 0;

}

setTimeout(typeText,300);

}

}

// ==========================
// PAGE LOAD
// ==========================

window.addEventListener("load",()=>{

if(typingElement){

typingElement.textContent="";

typeText();

}

const loader =
document.getElementById("loader");

if(loader){

setTimeout(()=>{

loader.style.display="none";

},1200);

}

});

// ==========================
// SCROLL TOP BUTTON
// ==========================

const scrollBtn =
document.createElement("button");

scrollBtn.innerHTML = "↑";

scrollBtn.classList.add(
"scroll-top"
);

document.body.appendChild(
scrollBtn
);

window.addEventListener(
"scroll",
()=>{

if(window.scrollY > 400){

scrollBtn.style.display=
"block";

}
else{

scrollBtn.style.display=
"none";

}

}
);

scrollBtn.addEventListener(
"click",
()=>{

window.scrollTo({

top:0,

behavior:"smooth"

});

}
);

// ==========================
// IMAGE ZOOM
// ==========================

const galleryImages =
document.querySelectorAll(
".gallery img"
);

galleryImages.forEach(img=>{

img.addEventListener(
"click",
()=>{

galleryImages.forEach(i=>{

if(i!==img){

i.classList.remove(
"zoomed"
);

}

});

img.classList.toggle(
"zoomed"
);

}
);

});

// ==========================
// ACTIVE NAVIGATION
// ==========================

const navLinks =
document.querySelectorAll(
"nav a"
);

const currentPage =
window.location.pathname
.split("/")
.pop();

navLinks.forEach(link=>{

const linkPage =
link.getAttribute("href");

if(linkPage===currentPage){

link.classList.add(
"active"
);

}

});

// ==========================
// COUNTER ANIMATION
// ==========================

const counters =
document.querySelectorAll(
".counter"
);

counters.forEach(counter=>{

const updateCounter=()=>{

const target=
+counter.getAttribute(
"data-target"
);

const count=
+counter.innerText;

const increment=
target/80;

if(count < target){

counter.innerText=
Math.ceil(
count + increment
);

setTimeout(
updateCounter,
20
);

}
else{

counter.innerText=
target;

}

};

updateCounter();

});

// ==========================
// DARK MODE
// ==========================

const themeBtn =
document.getElementById(
"themeToggle"
);

themeBtn?.addEventListener(
"click",
()=>{

document.body.classList.toggle(
"light-mode"
);

if(
document.body.classList.contains(
"light-mode"
)
){

themeBtn.innerHTML="☀️";

}
else{

themeBtn.innerHTML="🌙";

}

}
);