
const cover = document.getElementById("cover");
const journey = document.getElementById("journey");
const letterSection = document.getElementById("letterSection");

const startButton = document.getElementById("startButton");
const letterButton = document.getElementById("letterButton");

const music = document.getElementById("music");
const musicButton = document.getElementById("musicButton");

let musicStarted = false;


// INICIAR RECORRIDO

startButton.addEventListener("click", async () => {

  cover.classList.add("hidden");
  journey.classList.remove("hidden");

  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });

  // Intentar reproducir música después del clic.
  try {

    await music.play();

    musicStarted = true;
    musicButton.textContent = "♫ Música ON";

  } catch (error) {

    musicButton.textContent = "♫ Activar música";

  }

});


// BOTÓN DE MÚSICA

musicButton.addEventListener("click", async () => {

  if (music.paused) {

    try {

      await music.play();
      musicButton.textContent = "♫ Música ON";

    } catch (error) {

      musicButton.textContent = "♫ No disponible";

    }

  } else {

    music.pause();
    musicButton.textContent = "♫ Música OFF";

  }

});


// ABRIR MINI CARTA

letterButton.addEventListener("click", () => {

  journey.classList.add("hidden");
  letterSection.classList.remove("hidden");

  window.scrollTo({
    top: 0,
    behavior: "smooth"
  });

});


// ANIMACIÓN DE APARICIÓN AL BAJAR

const memories = document.querySelectorAll(".memory");

if ("IntersectionObserver" in window) {

  const observer = new IntersectionObserver((entries) => {

    entries.forEach((entry) => {

      if (entry.isIntersecting) {

        entry.target.animate(
          [
            {
              opacity: 0,
              transform: "translateY(25px)"
            },
            {
              opacity: 1,
              transform: "translateY(0)"
            }
          ],
          {
            duration: 750,
            easing: "ease-out",
            fill: "forwards"
          }
        );

        observer.unobserve(entry.target);

      }

    });

  }, {
    threshold: 0.15
  });

  memories.forEach((memory) => {
    observer.observe(memory);
  });

}