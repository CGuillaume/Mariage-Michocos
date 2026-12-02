// 1) Lien du formulaire de réponse : collez l'adresse ici quand elle existera
//    (ex. le formulaire ODK Central). Vide = message "bientôt disponible".
const LIEN_FORMULAIRE = "";

// 2) Compte à rebours jusqu'au premier jour (jeudi 28 octobre 2027)
const DEBUT = new Date(2027, 9, 28); // les mois commencent à 0 : 9 = octobre

function majCompteARebours() {
  const el = document.getElementById("compte-a-rebours");
  const jours = Math.ceil((DEBUT - new Date()) / 86400000);
  if (jours > 1) el.textContent = "Rendez-vous dans " + jours + " jours";
  else if (jours === 1) el.textContent = "Rendez-vous demain !";
  else el.textContent = "";
}
majCompteARebours();

const bouton = document.getElementById("bouton-reponse");
if (LIEN_FORMULAIRE) {
  bouton.href = LIEN_FORMULAIRE;
} else {
  bouton.hidden = true;
  document.getElementById("reponse-info").hidden = false;
}
