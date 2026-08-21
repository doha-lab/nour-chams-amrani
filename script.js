// Menu mobile
document.getElementById('navToggle').addEventListener('click', function(){
  document.getElementById('navMenu').classList.toggle('open');
});

// Calculatrice de tarif : 1 kg = 1,50 €
const PRICE_PER_KG = 1.50;
const weightInput = document.getElementById('weight');
const resultEl = document.getElementById('calcResult');
function updateCalc(){
  const w = parseFloat(weightInput.value) || 0;
  const total = (w * PRICE_PER_KG).toFixed(2).replace('.', ',');
  resultEl.textContent = total + ' €';
}
weightInput.addEventListener('input', updateCalc);
updateCalc();

// Formulaire de réservation -> ouvre WhatsApp avec un message pré-rempli
const WHATSAPP_NUMBER = '212606548558';
document.getElementById('bookingForm').addEventListener('submit', function(e){
  e.preventDefault();
  const name = document.getElementById('fName').value;
  const phone = document.getElementById('fPhone').value;
  const dest = document.getElementById('fDest').value;
  const type = document.getElementById('fType').value;
  const weight = document.getElementById('fWeight').value;

  let msg = 'Bonjour Nour Chams Amrani, je souhaite réserver un envoi.%0A';
  msg += 'Nom : ' + encodeURIComponent(name) + '%0A';
  msg += 'Téléphone : ' + encodeURIComponent(phone) + '%0A';
  msg += 'Destination : ' + encodeURIComponent(dest) + '%0A';
  msg += 'Type de colis : ' + encodeURIComponent(type) + '%0A';
  if (weight) {
    msg += 'Poids approximatif : ' + encodeURIComponent(weight) + ' kg%0A';
  }
  msg += 'Merci de me confirmer le prochain jour de départ.';

  window.open('https://wa.me/' + WHATSAPP_NUMBER + '?text=' + msg, '_blank');
});

// Suivi de colis -> envoie le numéro de suivi sur WhatsApp
document.getElementById('trackBtn').addEventListener('click', function(){
  const trackingNumber = document.getElementById('trackingInput').value;
  let trackMsg = 'Bonjour, je souhaite suivre mon colis.%0A';
  if (trackingNumber) {
    trackMsg += 'Numéro de suivi : ' + encodeURIComponent(trackingNumber);
  } else {
    trackMsg += 'Pouvez-vous me donner l\'état de mon envoi ?';
  }
  window.open('https://wa.me/' + WHATSAPP_NUMBER + '?text=' + trackMsg, '_blank');
});
