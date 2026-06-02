// ============ Слайдер ============
(function initSlider() {
  const track = document.getElementById("slides");
  const slider = document.getElementById("slider");
  const dotsBox = document.getElementById("dots");
  if (!track) return;

  const total = track.children.length;
  let index = 0;

  // створюємо крапки
  for (let i = 0; i < total; i++) {
    const dot = document.createElement("button");
    dot.className = "dot" + (i === 0 ? " active" : "");
    dot.type = "button";
    dot.setAttribute("aria-label", "Слайд " + (i + 1));
    dot.addEventListener("click", () => goTo(i));
    dotsBox.appendChild(dot);
  }

  function render() {
    track.style.transform = "translateX(" + -index * 100 + "%)";
    Array.from(dotsBox.children).forEach((d, i) =>
      d.classList.toggle("active", i === index)
    );
  }

  function goTo(i) {
    index = (i + total) % total;
    render();
  }

  slider.querySelector(".next").addEventListener("click", () => goTo(index + 1));
  slider.querySelector(".prev").addEventListener("click", () => goTo(index - 1));

  // автопрокрутка
  let timer = setInterval(() => goTo(index + 1), 4000);
  slider.addEventListener("mouseenter", () => clearInterval(timer));
  slider.addEventListener("mouseleave", () => {
    timer = setInterval(() => goTo(index + 1), 4000);
  });
})();

// ============ Акордеон ============
(function initAccordion() {
  const items = document.querySelectorAll(".acc-item");

  items.forEach((item) => {
    const header = item.querySelector(".acc-header");
    const body = item.querySelector(".acc-body");

    header.addEventListener("click", () => {
      const isOpen = header.getAttribute("aria-expanded") === "true";

      // закриваємо всі
      items.forEach((other) => {
        const h = other.querySelector(".acc-header");
        const b = other.querySelector(".acc-body");
        h.setAttribute("aria-expanded", "false");
        b.style.maxHeight = null;
      });

      // відкриваємо поточний, якщо був закритий
      if (!isOpen) {
        header.setAttribute("aria-expanded", "true");
        body.style.maxHeight = body.scrollHeight + "px";
      }
    });
  });
})();
