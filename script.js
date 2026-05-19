// NAVBAR SCROLL EFFECT

const navbar = document.querySelector(".navbar");

window.addEventListener("scroll", () => {

  if(window.scrollY > 60){
    navbar.classList.add("scrolled");
  }
  else{
    navbar.classList.remove("scrolled");
  }

});


// MOBILE MENU

const hamburger = document.querySelector(".hamburger");
const mobileMenu = document.querySelector(".mobile-menu");

hamburger.addEventListener("click", () => {

  mobileMenu.classList.toggle("active");

});

// =========================
// COUNT UP ANIMATION
// =========================

const counters = document.querySelectorAll(".counter");

const startCounter = (counter) => {

  const target = +counter.getAttribute("data-target");

  let count = 0;

  const increment = target / 120;

  const updateCounter = () => {

    count += increment;

    if(count < target){

      counter.innerText = Math.floor(count);

      requestAnimationFrame(updateCounter);

    }
    else{

      counter.innerText = target;

    }

  };

  updateCounter();

};


// =========================
// INTERSECTION OBSERVER
// =========================

const hiddenElements = document.querySelectorAll(".hidden");

const observer = new IntersectionObserver((entries) => {

  entries.forEach(entry => {

    if(entry.isIntersecting){

      entry.target.classList.add("show");

      // START COUNTER
      const counter =
      entry.target.querySelector(".counter");

      if(counter && !counter.classList.contains("started")){

        counter.classList.add("started");

        startCounter(counter);

      }

    }

  });

},{
  threshold:0.3
});

hiddenElements.forEach(el => {
  observer.observe(el);
});