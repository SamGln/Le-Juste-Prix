// Etape  - Sélectionner nos éléments & declarer variable
let input = document.querySelector("#prix");
let error = document.querySelector("small");
let formulaire = document.querySelector("#formulaire");
let coups = 0;
let nombreChoisi;

// Etape  - Cacher l'erreur
error.style.display = "none";

// Etape  - Générer un nombre aléatoire
let nombreAleatoire = Math.floor(Math.random() * 1001);

// Etape  - Créer la fonction vérifier
function verifier(nombre) {
  let instruction = document.createElement("div");
  if(nombre < nombreAleatoire) {
    instruction.textContent = "#" + coups + " (" + nombre + ") c'est plus !";
    instruction.className = "instruction plus";
  } else if (nombre > nombreAleatoire) {
    instruction.textContent = "#" + coups + " (" + nombre + ") c'est moins !";
    instruction.className = "instruction moins";
  } else {
    instruction.textContent = "#" + coups + " (" + nombre + ") Félicitations vous avez gagné !";
    instruction.className = "instruction fini";
    input.disabled = true;
  };

  document.querySelector("#instructions").prepend(instruction);
};

// Etape - Vérifier que l'utilisateur donne bien un nombre
input.addEventListener('keyup', () => {
  if(isNaN(input.value)) {
    // Afficher le message d'erreur
    error.style.display = "inline";
  } else {
    // Cacher le message d'erreur
    error.style.display = "none";
  }
});

// Etape - Agir à l'envoi du formulaire
formulaire.addEventListener('submit', (e) => {
    e.preventDefault();
    if(isNaN(input.value) || input.value == "") {
      // Mettre notre bordure de formulaire en rouge
      input.style.borderColor = "red";
    } else {
      // Mettre la bordure de formulaire en gris 
      coups++;
      input.style.borderColor = "silver";
      nombreChoisi = input.value;
      input.value = "";
      verifier(nombreChoisi);
    }
});

