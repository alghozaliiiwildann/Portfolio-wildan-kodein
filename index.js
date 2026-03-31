const hamburger = document.getElementById("hamburger");
const menu = document.getElementById("mobile-menu");

hamburger.addEventListener("click", () => {
  menu.classList.toggle("hidden");
});

// Tutup menu saat link diklik
document.querySelectorAll("#mobile-menu a").forEach(link => {
  link.addEventListener("click", () => {
    menu.classList.add("hidden");
  });
});

// Navbar blur saat scroll
const navbar = document.getElementById("navbar");

window.addEventListener("scroll", () => {
  if (window.scrollY > 50) {
    navbar.classList.add("backdrop-blur-md","bg-black/60","shadow-lg");
  } else {
    navbar.classList.remove("backdrop-blur-md","bg-black/60","shadow-lg");
  }
});

//loading
const statusMessages = [
  "Fetching components...",
  "Optimizing assets...",
  "Rendering UI...",
  "Ready to launch!"
];

let progress = 0;
const bar = document.getElementById('bar');
const percentText = document.getElementById('percent');
const statusText = document.getElementById('status');

function updateLoader() {
  // Logika progres: acak namun tertata
  let increment = Math.random() * 15;
  progress += increment;

  if (progress > 100) progress = 100;

  // Update DOM
  bar.style.width = `${progress}%`;
  percentText.innerText = Math.floor(progress);

  // Update Status Messages berdasarkan persentase
  if (progress < 30) statusText.innerText = statusMessages[0];
  else if (progress < 60) statusText.innerText = statusMessages[1];
  else if (progress < 90) statusText.innerText = statusMessages[2];
  else statusText.innerText = statusMessages[3];

  if (progress < 100) {
    // Memberikan jeda acak agar terasa "manusiawi"
    setTimeout(updateLoader, Math.random() * 400 + 100);
  } else {
    // Selesai! Tunggu sebentar lalu hilangkan
    setTimeout(() => {
      document.body.classList.add('loaded');
    }, 500);
  }
}



// Jalankan saat semua asset web (gambar, dsb) selesai di-load
window.addEventListener('load', updateLoader);

window.addEventListener("load", () => {
  const loader = document.querySelector(".loader");

  loader.classList.add("fade-out");

  setTimeout(() => {
    loader.style.display = "none";

    document.body.classList.add("loaded");

  }, 500);
});
