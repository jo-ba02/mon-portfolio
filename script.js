// ==========================================
// PORTFOLIO DE MAFONKPO Mawunyo John Basile
// app.js - Version finale
// ==========================================

// 1. ANIMATION DES BARRES HTML / CSS / JS
window.addEventListener('load', () => {
  const html = document.querySelector('.fill.html');
  const css = document.querySelector('.fill.css');
  const js = document.querySelector('.fill.js');

  // On part de 0
  html.style.width = '0%';
  css.style.width = '0%';
  js.style.width = '0%';

  // Après 300ms, on remplit doucement
  setTimeout(() => {
    html.style.width = '70%';
    css.style.width = '50%';
    js.style.width = '40%';
  }, 300);
});

// 2. CITATION QUI CHANGE TOUTE SEULE
const citations = [
  "« Le code, c'est de la passion. »",
  "« À Lomé, on crée, on répare, on innove. »",
  "« Un bon développeur ne lâche jamais. »",
  "« ice_Glow_COMPANY - La qualité à prix juste. »"
];

let indexCitation = 0;
const maCitation = document.querySelector('.citation');

function changerCitation() {
  maCitation.textContent = citations[indexCitation];
  indexCitation = (indexCitation + 1) % citations.length;
}
changerCitation();
setInterval(changerCitation, 4000);

// 3. FORMULAIRE DE CONTACT
const boutonEnvoyer = document.querySelector('.contact-box button');
const inputEmail = document.querySelector('.contact-box input');
const inputMessage = document.querySelector('.contact-box textarea');

boutonEnvoyer.addEventListener('click', () => {
  if (inputEmail.value === "" || inputMessage.value === "") {
    alert("Oups ! Remplis ton Email et ton Message d'abord 🙏");
  } else {
    alert("Merci ! Ton message a bien été envoyé. Je te réponds vite sur WhatsApp 📱");
    inputEmail.value = "";
    inputMessage.value = "";
  }
});

// 4. ONGLETS Services / Articles / Contact - Défilement doux
document.querySelectorAll('.onglets a').forEach(lien => {
  lien.addEventListener('click', (e) => {
    e.preventDefault();
    let id = lien.getAttribute('href');

    // Correction des majuscules dans ton HTML
    if (id === "#articles") id = "#Articles";
    if (id === "#contact") id = "#Contact";

    document.querySelector(id).scrollIntoView({ behavior: 'smooth' });
  });
});

// 5. BOUTON RETOUR EN HAUT ⬆️
const btnHaut = document.createElement('button');
btnHaut.textContent = '⬆️';
btnHaut.id = 'btnHaut';
document.body.appendChild(btnHaut);

btnHaut.addEventListener('click', () => {
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

window.addEventListener('scroll', () => {
  if (window.scrollY > 400) {
    btnHaut.style.display = 'block';
  } else {
    btnHaut.style.display = 'none';
  }
});

// 6. PETIT EFFET BONUS : Message de bienvenue dans la console
console.log("Bienvenue sur le portfolio de MAFONKPO Mawunyo John Basile - ice_Glow_COMPANY 🔥");