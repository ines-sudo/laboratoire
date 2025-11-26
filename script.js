// Affiche l'année automatiquement
document.getElementById('year').textContent = new Date().getFullYear();

// Formulaire contact simulé
function submitForm(e){
  e.preventDefault();
  const form = e.target;
  const msg = document.getElementById('formMsg');
  msg.classList.remove('hidden');
  msg.textContent = "Merci ! Votre message a été reçu (simulation).";
  form.reset();
  setTimeout(()=> msg.classList.add('hidden'),4000);
  return false;
}
