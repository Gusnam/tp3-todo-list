// TP3 · Partie B : la liste de tâches

//  Sélection des éléments de la page 
const bienvenue = document.getElementById("bienvenue");
const formTache = document.getElementById("form-tache");
const champTache = document.getElementById("nouvelle-tache");
const message = document.getElementById("message");
const chargement = document.getElementById("chargement");
const liste = document.getElementById("liste");
const compteur = document.getElementById("compteur");
const boutonsFiltre = document.querySelectorAll(".filtre");

//  Étape 6 : accueillir l'utilisateur 

// On lit le nom d'utilisateur dans l'URL (?username=...)
const urlParams = new URLSearchParams(window.location.search);
const username = urlParams.get("username");

if (username) {
  // Il y a un nom : on affiche le message de bienvenue
  bienvenue.textContent = `Bienvenue, ${username} !`;
} else {
  // Pas de nom : retour à la page de connexion
  window.location.href = "login.html";
}

//  Variables de l'application 
let taches = [];            // le tableau des tâches
let filtreActuel = "toutes"; // le filtre choisi : toutes, afaire ou terminees

//  Étape 7 : charger les tâches avec fetch 

async function chargerTaches() {
  try {
    // On demande le fichier JSON
    const reponse = await fetch("data/taches.json");

    // fetch n'échoue pas pour une erreur 404 : on vérifie reponse.ok
    if (!reponse.ok) {
      throw new Error("Erreur HTTP " + reponse.status);
    }

    // On convertit la réponse en tableau d'objets, puis on affiche
    taches = await reponse.json();
    afficherTaches();
  } catch (erreur) {
    // Message d'erreur en rouge
    message.textContent = "Impossible de charger les tâches.";
    message.classList.add("erreur");
  } finally {
    // Dans tous les cas, on cache « Chargement des tâches… »
    chargement.hidden = true;
  }
}

//  Étape 8 : afficher les tâches 
// (avec le filtre de l'étape 12 et le compteur de l'étape 11)

function afficherTaches() {
  // On vide la liste
  liste.textContent = "";

  // Étape 12 : filter garde seulement les tâches à afficher
  const tachesAffichees = taches.filter(tache => {
    if (filtreActuel === "afaire") {
      return !tache.terminee;
    }
    if (filtreActuel === "terminees") {
      return tache.terminee;
    }
    return true; // "toutes"
  });

  // Pour chaque tâche, on crée un <li>
  tachesAffichees.forEach(tache => {
    const li = document.createElement("li");

    // La case à cocher
    const caseACocher = document.createElement("input");
    caseACocher.type = "checkbox";
    caseACocher.checked = tache.terminee;
    // On garde la position de la tâche dans le tableau d'origine
    caseACocher.setAttribute("data-index", taches.indexOf(tache));

    // Le texte de la tâche
    const span = document.createElement("span");
    span.textContent = tache.texte;

    // Si la tâche est terminée, on ajoute la classe "terminee"
    if (tache.terminee) {
      li.classList.add("terminee");
    }

    li.appendChild(caseACocher);
    li.appendChild(span);
    liste.appendChild(li);
  });

  // Étape 11 : on compte les tâches terminées avec reduce
  const nbTerminees = taches.reduce(
    (total, t) => (t.terminee ? total + 1 : total),
    0
  );
  compteur.textContent = `${nbTerminees} tâche(s) terminée(s) sur ${taches.length}`;
}

//  Étape 9 : ajouter une tâche 

formTache.addEventListener("submit", function (e) {
  // On bloque le rechargement de la page
  e.preventDefault();

  const texte = champTache.value.trim();

  // Champ vide : on ne fait rien
  if (texte === "") {
    return;
  }

  // On cherche si la tâche existe déjà (comparaison en majuscules)
  const existe = taches.find(
    t => t.texte.toUpperCase() === texte.toUpperCase()
  );

  if (existe) {
    // Doublon : message d'erreur
    message.textContent = "Cette tâche existe déjà.";
    message.classList.add("erreur");
  } else {
    // Nouvelle tâche : on l'ajoute, on vide le champ et on réaffiche
    taches.push({ texte: texte, terminee: false });
    champTache.value = "";
    afficherTaches();

    message.textContent = "Tâche ajoutée ✔";
    message.classList.remove("erreur");

    // On efface le message après 2 secondes
    setTimeout(() => {
      message.textContent = "";
    }, 2000);
  }
});

//  Étape 10 : cocher une tâche (délégation) 

// Un seul écouteur sur la liste pour toutes les cases
liste.addEventListener("change", function (e) {
  // On vérifie que l'élément visé est une case à cocher
  if (e.target.type === "checkbox") {
    const index = e.target.getAttribute("data-index");
    // On met à jour la tâche dans le tableau
    taches[index].terminee = e.target.checked;
    afficherTaches();
  }
});

//  Étape 12 : filtrer les tâches 

boutonsFiltre.forEach(bouton => {
  bouton.addEventListener("click", function () {
    // On mémorise le filtre choisi
    filtreActuel = bouton.getAttribute("data-filtre");

    // On déplace la classe "actif" sur le bouton cliqué
    boutonsFiltre.forEach(b => b.classList.remove("actif"));
    bouton.classList.add("actif");

    afficherTaches();
  });
});

//  Démarrage 
chargerTaches();
