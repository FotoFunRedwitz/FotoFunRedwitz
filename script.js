let slideIndex = 1;
showSlides(slideIndex);

function plusSlides(n) {
  showSlides(slideIndex += n);
}

function currentSlide(n) {
  showSlides(slideIndex = n);
}

function showSlides(n) {
    const slides = document.getElementsByClassName("mySlide");
    const dots = document.getElementsByClassName("dot");
  
    if (n > slides.length) { slideIndex = 1 }
    if (n < 1) { slideIndex = slides.length }
  
    for (let i = 0; i < slides.length; i++) {
      slides[i].classList.remove("active");
    }
  
    for (let i = 0; i < dots.length; i++) {
      dots[i].classList.remove("active");
    }
  
    slides[slideIndex - 1].classList.add("active");
    dots[slideIndex - 1].classList.add("active");
  }
  
  
  setInterval(() => {
      plusSlides(1);
    }, 4000); // alle 4 Sekunden



//Header bei Runterscrollen verstecken, bei hochscrollen anzeigen
let lastScrollTop = 0; // letzte Scroll-Position
let header = document.querySelector('.navbar');

window.addEventListener('scroll', function() {
  let currentScroll = window.pageYOffset || document.documentElement.scrollTop;

  if (currentScroll > lastScrollTop) {

    header.style.top = "-15%"; // Höhe des Headers
  } else {
    header.style.top = "0";
  }

  lastScrollTop = currentScroll <= 0 ? 0 : currentScroll; // Verhindert negatives Scrollen
});


// Array mit Texten, die angezeigt werden sollen
const texts = [
    "... und deine Gäste zum Strahlen bringen",
    "... und einzigartige Erinnerungen schaffen",
    "... und deine Feier unvergesslich machen",
    "... und die Stimmung auf das nächste Level bringen"
];

let currentIndex = 0; // Startindex

const textContainer = document.getElementById("answer_change");

// Funktion zum Ändern des Textes
function changeText() {
    // Textcontainer ausblenden (sanfter Übergang)
    textContainer.style.opacity = 0;

    setTimeout(() => {
        // Neuen Text setzen
        textContainer.textContent = texts[currentIndex];

        // Textcontainer einblenden
        textContainer.style.opacity = 1;

        // Index aktualisieren und zurücksetzen, falls am Ende des Arrays
        currentIndex = (currentIndex + 1) % texts.length;
    }, 500); // Zeit für die Ausblendung
}

// Start der Loop (alle 5 Sekunden)
setInterval(changeText, 5000);

// Initialen Text setzen
changeText();


// Kontaktformular: Event-Adresse ein- und ausblenden
(() => {
  const haken = document.getElementById("same-address");
  if (!haken) return;
  const bereich = document.getElementById("event-adresse");
  const felder = ["street", "house-number", "zip", "city"];
  const feld = id => document.getElementById(id);

  function kopieren() {
    if (!haken.checked) return;
    felder.forEach(f => feld("event-" + f).value = feld(f).value);
  }

  haken.addEventListener("change", () => {
    bereich.hidden = haken.checked;
    felder.forEach(f => {
      feld("event-" + f).required = !haken.checked;
      if (!haken.checked) feld("event-" + f).value = "";
    });
    kopieren();
  });

  felder.forEach(f => feld(f).addEventListener("input", kopieren));
  // fängt auch automatisch ausgefüllte Felder ab
  haken.form.addEventListener("submit", kopieren);
})();

// Firmenname nur bei Firmenevent anzeigen
(() => {
  const anlass = document.getElementById("event-type");
  if (!anlass) return;
  const bereich = document.getElementById("firma-bereich");
  const firma = document.getElementById("firma");
  function pruefen() {
    const zeigen = anlass.value === "Firmenevent";
    bereich.hidden = !zeigen;
    firma.disabled = !zeigen; // ausgeblendet wird nichts gesendet
  }
  anlass.addEventListener("change", pruefen);
  pruefen(); // falls der Browser die Auswahl wiederherstellt
})();

// Formular absenden und danach zur Danke-Seite wechseln
(() => {
  const form = document.getElementById("contact-form");
  if (!form) return;
  form.addEventListener("submit", async event => {
    event.preventDefault();
    const knopf = document.getElementById("contact-submit");
    const beschriftung = knopf.textContent;
    knopf.disabled = true;
    knopf.textContent = "Wird gesendet …";
    try {
      const antwort = await fetch(form.action, { method: "POST", body: new URLSearchParams(new FormData(form)) });
      const text = await antwort.text();
      if (antwort.ok && text.startsWith("Danke")) {
        location.href = "danke.html";
        return;
      }
      alert(text.startsWith("<") ? "Das hat leider nicht geklappt." : text);
    } catch (fehler) {
      alert("Wir konnten den Versand nicht bestätigen. Bitte melde dich per Mail an fotofunredwitz@gmail.com.");
    }
    knopf.disabled = false;
    knopf.textContent = beschriftung;
    if (window.turnstile) turnstile.reset();
  });
})();