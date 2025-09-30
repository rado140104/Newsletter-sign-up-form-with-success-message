const subscribebutton = document.querySelector('.subscribe-button');
const card = document.querySelector('.card');
const thankyoucard = document.querySelector('.thank-you-state');
const emailInput = document.querySelector('.input')
const errorMessage = document.querySelector('.error-message');
const dismissButton = document.querySelector ('.dismiss-button');

function submitEmail() {
  const emailValue = emailInput.value.trim();
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
 // platný email
  if(emailRegex.test(emailValue)) {
    card.style.display = 'none';
    thankyoucard.style.display = 'flex';
    errorMessage.style.display = 'none';
    emailInput.classList.remove('invalid');
  // neplatný email
  } else {
    errorMessage.style.display = 'block';
    emailInput.classList.add('invalid');
     // prenese cursor aby uzivatel mohl zacit znovu psat po chybe
     emailInput.focus();
  }
}
// kliknutí na tlačítko
subscribebutton.addEventListener('click', submitEmail);

// Enter v inputu
emailInput.addEventListener('keydown', (e) => {
  if (e.key === "Enter") {
    submitEmail();
  }

});
// kliknutí na dismiss → vrátí původní stránku
dismissButton.addEventListener('click', () => {
  thankyoucard.style.display ='none';
  card.style.display ='flex';
  emailInput.value = '';
  emailInput.classList.remove('invalid');
  errorMessage.style.display = 'none';
});

