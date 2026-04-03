let images = [
  "images/VV.jpeg",
  "images/a.jpeg",
  "images/b.jpeg",
  "images/pp.jpeg"
];
let index = 0;
let slide = document.getElementById("slideImage");

// preload images (VERY IMPORTANT for fast switching)
images.forEach(src => {
  let img = new Image();
  img.src = src;
});

function showSlide(i) {
  slide.style.transition = "transform 0.4s ease-in-out";

  // move out quickly
  slide.style.transform = "translateX(-100%)";

  setTimeout(() => {
    index = i;
    slide.src = images[index];

    // appear from right instantly
    slide.style.transition = "none";
    slide.style.transform = "translateX(100%)";

    setTimeout(() => {
      slide.style.transition = "transform 0.4s ease-in-out";
      slide.style.transform = "translateX(0)";
    }, 50);

  }, 150); // 🔥 very short wait (fast change)
}

function nextSlide() {
  let i = (index + 1) % images.length;
  showSlide(i);
}

function prevSlide() {
  let i = (index - 1 + images.length) % images.length;
  showSlide(i);
}

// 🔥 faster auto slider (like news websites)
setInterval(nextSlide, 2500);