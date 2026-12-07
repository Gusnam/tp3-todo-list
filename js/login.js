// TP3 · Partie A : la page de connexion

//  Étape 1 : préparer le script 

// On sélectionne les éléments de la page avec leur id
const formulaire = document.getElementById("formulaire");
const champUsername = document.getElementById("username");
const champPassword = document.getElementById("password");
const erreurPassword = document.getElementById("erreur-password");
const bouton = document.getElementById("bouton");
const message = document.getElementById("message");

// Le mot de passe attendu (constante : sa valeur ne change pas)
const MOT_DE_PASSE = "GTA6_2026";

// Fonction fléchée : renvoie true si le mot de passe a au moins 8 caractères
const longueurValide = password => password.length >= 8;

//  Étape 2 : valider le mot de passe en direct 

// L'événement "input" se déclenche à chaque frappe
champPassword.addEventListener("input", function () {
  if (longueurValide(champPassword.value)) {
    // Mot de passe assez long : on vide le message
    erreurPassword.textContent = "";
  } else {
    // Trop court : on affiche l'erreur
    erreurPassword.textContent =
      "Le mot de passe doit contenir au moins 8 caractères.";
  }
});

//  Étape 3 : vérifier la saisie avec throw 

// Lance une erreur si la saisie est invalide, sinon ne fait rien
function verifierSaisie(username, password) {
  if (username.trim() === "" || password.trim() === "") {
    throw new Error("Veuillez remplir tous les champs.");
  }
  if (!longueurValide(password)) {
    throw new Error("Le mot de passe doit contenir au moins 8 caractères.");
  }
}

//  Étape 4 : simuler le serveur avec une Promise 

// Renvoie une Promise qui répond après 1,5 seconde
function verifierConnexion(username, password) {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (password === MOT_DE_PASSE) {
        // Connexion réussie
        resolve("Connexion réussie");
      } else {
        // Connexion refusée
        reject(new Error("Nom d'utilisateur ou mot de passe incorrect."));
      }
    }, 1500);
  });
}

//  Étape 5 : se connecter avec async / await 

// Fonction async appelée à l'envoi du formulaire
async function seConnecter(e) {
  // On bloque le rechargement de la page
  e.preventDefault();

  const username = champUsername.value;
  const password = champPassword.value;

  try {
    // 1. Vérification de la saisie (lance une erreur si invalide)
    verifierSaisie(username, password);

    // 2. On désactive le bouton pendant l'attente
    bouton.disabled = true;
    bouton.textContent = "Connexion…";
    message.textContent = "";

    // 3. On attend la réponse du faux serveur
    await verifierConnexion(username, password);

    // 4. Succès : on va vers la page des tâches (gabarit de chaîne)
    window.location.href = `todo.html?username=${username.trim()}`;
  } catch (erreur) {
    // En cas d'erreur, on affiche son message
    message.textContent = erreur.message;
  } finally {
    // Dans tous les cas, on réactive le bouton
    bouton.disabled = false;
    bouton.textContent = "Se connecter";
  }
}

// On branche la fonction sur l'envoi du formulaire
formulaire.addEventListener("submit", seConnecter);
