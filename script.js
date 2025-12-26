/* ===== COUNTERS ===== */
const counters = document.querySelectorAll(".counter");

counters.forEach(counter => {
  let value = 0;
  const target = +counter.dataset.target;

  function update() {
    if (value < target) {
      value++;
      counter.innerText = value;
      requestAnimationFrame(update);
    }
  }

  update();
});

/* ===== TIMELINE MODAL ===== */
const modal = document.getElementById("modal");
const modalContent = document.getElementById("modal-content");

function openEvent(id) {

  const data = {

    f2: `
      <h2>F2 World Champion — 2017</h2>
      <img src="images/F2_junior_career.jpg" width="100%">
      <p>Dominated FIA Formula 2 with PREMA Racing — multiple wins & poles.</p>
    `,

    sauber: `
      <h2>F1 Debut — Sauber (2018)</h2>
      <img src="images/entry1.jpg" width="100%">
      <p>Outstanding rookie season — consistent points & strong racecraft.</p>
    `,

    ferrari: `
      <h2>Ferrari Driver — 2019</h2>
      <img src="images/potrait2.jpg" width="100%">
      <p>First Ferrari victories — Spa & Monza.</p>
    `,

    2022: `
      <h2>2022 Season</h2>
      <p>Race winner & title contender — elite qualifying pace.</p>
    `
  };

  modalContent.innerHTML = data[id];
  modal.style.display = "block";
}

function closeModal() {
  modal.style.display = "none";
}

/* ===== LIGHTBOX GALLERY ===== */
const lightbox = document.getElementById("lightbox");
const lightboxImg = document.getElementById("lightbox-img");

function openImage(src) {
  lightboxImg.src = src;
  lightbox.style.display = "block";
}

function closeImage() {
  lightbox.style.display = "none";
}

/* ===== GALLERY TABS ===== */
function showTab(id) {

  document.querySelectorAll(".tab").forEach(btn =>
    btn.classList.remove("active")
  );

  document.querySelectorAll(".tab-content").forEach(tab =>
    tab.classList.remove("active")
  );

  document.getElementById(id).classList.add("active");
  event.target.classList.add("active");
}

/* ===== DARK / LIGHT MODE ===== */
const modeBtn = document.getElementById("modeToggle");

modeBtn.onclick = () => {
  document.body.classList.toggle("light");

  modeBtn.textContent =
    document.body.classList.contains("light")
      ? "🌞 Light Mode"
      : "🌙 Dark Mode";
};

/* ===== STATS BAR CHART ===== */
new Chart(document.getElementById("statsChart"), {
  type: "bar",
  data: {
    labels: ["Wins", "Podiums", "Poles"],
    datasets: [{
      data: [7, 34, 23]
    }]
  }
});
