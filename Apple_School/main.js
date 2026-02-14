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

// Close mobile menu function
function closeMenu() {
  mobileMenu.classList.add('translate-x-full');
  overlay.classList.add('hidden');
}

// Close when overlay clicked
if (overlay) {
  overlay.addEventListener('click', closeMenu);
}

// Close when cross clicked (better than inline onclick)
const closeBtn = document.querySelector('#mobile-menu button');
if (closeBtn) {
  closeBtn.addEventListener('click', closeMenu);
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
document.addEventListener("DOMContentLoaded", function () {

  const visioneventTrack = document.getElementById("visionTrack");
  const slides = visioneventTrack.children;
  let index = 0;
  const totalSlides = slides.length;

  const firstClone = slides[0].cloneNode(true);
  visioneventTrack.appendChild(firstClone);

  function moveSlide() {
    index++;
    visioneventTrack.style.transform = `translateX(-${index * 100}%)`;
    if (index === totalSlides) {
      setTimeout(() => {
        visioneventTrack.style.transition = "none";
        visioneventTrack.style.transform = "translateX(0%)";
        index = 0;

        setTimeout(() => {
          visionTrack.style.transition = "transform 0.9s ease-in-out";
        }, 50);
      }, 900);
    }
  }

  setInterval(moveSlide, 3000);

});


// award section
document.addEventListener("DOMContentLoaded", function () {

  // ===== RIGHT SLIDER =====
  const mainSlider = document.getElementById("mainSlider");
  const slides = mainSlider.querySelectorAll(".slide");
  const slideWidth = slides[0].offsetWidth + 24; // width + margin
  let index = 0;

  // Clone first slide and append for smooth loop
  const firstClone = slides[0].cloneNode(true);
  mainSlider.appendChild(firstClone);

  function moveMainSlider() {
    index++;
    mainSlider.style.transition = "transform 0.7s ease-in-out";
    mainSlider.style.transform = `translateX(-${index * slideWidth}px)`;

    if (index === slides.length) {
      setTimeout(() => {
        mainSlider.style.transition = "none";
        mainSlider.style.transform = `translateX(0px)`;
        index = 0;
      }, 700);
    }
  }

  setInterval(moveMainSlider, 2500);


  // ===== LEFT VERTICAL SLIDER =====
  const miniSlider = document.getElementById("miniSlider");
  const miniSlides = miniSlider.children;
  const miniHeight = miniSlides[0].offsetHeight;
  let miniIndex = 0;

  // Clone first image
  const miniClone = miniSlides[0].cloneNode(true);
  miniSlider.appendChild(miniClone);

  function moveMiniSlider() {
    miniIndex++;
    miniSlider.style.transition = "transform 0.7s ease-in-out";
    miniSlider.style.transform = `translateY(-${miniIndex * miniHeight}px)`;

    if (miniIndex === miniSlides.length) {
      setTimeout(() => {
        miniSlider.style.transition = "none";
        miniSlider.style.transform = `translateY(0px)`;
        miniIndex = 0;
      }, 700);
    }
  }

  setInterval(moveMiniSlider, 2500);

});

//counter logic
const counters = document.querySelectorAll('.counter');
  const startCounter = (counter) => {
    const target = +counter.getAttribute('data-target');
    let count = 0;
    const speed = target / 100; // control speed

    const updateCount = () => {
      if (count < target) {
        count += speed;
        counter.innerText = Math.floor(count);
        requestAnimationFrame(updateCount);
      } else {
        counter.innerText = target;
      }
    };

    updateCount();
  };

  // Scroll par start karne ke liye
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        startCounter(entry.target);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.5 });

  counters.forEach(counter => {
    observer.observe(counter);
  });

// motherslider logic
document.addEventListener("DOMContentLoaded", function () {
const tracktest = document.getElementById("carouselTrack");
const slidestest = Array.from(tracktest.children);
const slideCount = slidestest.length;

// Clone slides for infinite loop
slidestest.forEach(slidecard => {
  const clone = slidecard.cloneNode(true);
  tracktest.appendChild(clone);
});

let indextest = 0;

function moveSlide() {
  indextest++;
  const slideWidth = slidestest[0].getBoundingClientRect().width;
  tracktest.style.transition = "transform 0.7s ease-in-out";
  tracktest.style.transform = `translateX(-${indextest * slideWidth}px)`;
  // Reset to first slide after last
  if (indextest >= slideCount) {
    setTimeout(() => {
      tracktest.style.transition = "none";
      tracktest.style.transform = `translateX(0px)`;
      indextest = 0;
    }, 700); // match transition duration
  }
}
// Auto-slide every 3 seconds
setInterval(moveSlide, 3000);
});

// grand event logic
document.addEventListener("DOMContentLoaded", function () {

  const eventTrack = document.getElementById("eventTrack");
  const slides = document.querySelectorAll(".slide");

  let index = 0;

  function updateCarousel() {
    const slideWidth = slides[0].offsetWidth;
    const containerWidth = eventTrack.parentElement.offsetWidth;

    // Center active slide
    const offset = (containerWidth / 2) - (slideWidth / 2);
    eventTrack.style.transform = `translateX(${-index * slideWidth + offset}px)`;

    // Reset all slides
    slides.forEach(slide => {
      slide.classList.remove("scale-110", "opacity-100");
      slide.classList.add("scale-90", "opacity-60");
    });

    // Active slide
    slides[index].classList.add("scale-110", "opacity-100");
    slides[index].classList.remove("scale-90", "opacity-60");
  }

  function nextSlide() {
    index++;
    if (index >= slides.length) {
      index = 0;
    }
    updateCarousel();
  }

  // Initial call
  updateCarousel();

  // Auto slide every 3 seconds
  setInterval(nextSlide, 3000);

  // Responsive fix
  window.addEventListener("resize", updateCarousel);

});





