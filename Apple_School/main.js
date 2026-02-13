document.addEventListener("DOMContentLoaded", function () {

  // AOS
  AOS.init({
    duration: 1000,
    once: true
  });

  // Elements
  const mobileMenuBtn = document.getElementById('mobile-menu-btn');
  const mobileMenu = document.getElementById('mobile-menu');
  const overlay = document.getElementById('overlay');

  // Open mobile menu
  if (mobileMenuBtn) {
    mobileMenuBtn.addEventListener('click', () => {
      mobileMenu.classList.remove('translate-x-full');
      overlay.classList.remove('hidden');
    });
  }

  // Accordions
  const accordions = document.querySelectorAll(".accordion-btn");

  accordions.forEach((btn) => {
    btn.addEventListener("click", function () {

      const submenu = this.nextElementSibling;
      const arrow = this.querySelector(".arrow");

      document.querySelectorAll(".submenu").forEach((menu) => {
        if (menu !== submenu) {
          menu.style.maxHeight = null;
        }
      });

      document.querySelectorAll(".arrow").forEach((arr) => {
        if (arr !== arrow) {
          arr.classList.remove("rotate-180");
        }
      });

      if (submenu.style.maxHeight) {
        submenu.style.maxHeight = null;
        arrow.classList.remove("rotate-180");
      } else {
        submenu.style.maxHeight = submenu.scrollHeight + "px";
        arrow.classList.add("rotate-180");
      }
    });
  });

});
//  vision-carsoul

const track = document.getElementById("carouselTrack");
const slides = track.children;

let index = 0;
const totalSlides = slides.length;

// Clone first slide
const firstClone = slides[0].cloneNode(true);
track.appendChild(firstClone);
function moveSlide() {
  index++;
  track.style.transition = "transform 0.9s ease-in-out";
  track.style.transform = `translateX(-${index * 100}%)`;

  // Jab clone par pahunch jaaye
  if (index === totalSlides) {
    setTimeout(() => {
      track.style.transition = "none";
      track.style.transform = `translateX(0%)`;
      index = 0;
    }, 3000); // same duration as transition
  }
}

setInterval(moveSlide, 3000);
