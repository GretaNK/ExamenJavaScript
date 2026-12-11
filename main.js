import { jeux } from "./js/data/jeux.js";
import { calculerReduction } from "./js/fonctions/fonctions.js";
import { verifierPrix } from "./js/fonctions/fonctions.js";
import { Boutique } from "./js/classes/Boutique.js";
import Jeu from "./js/classes/Jeu.js";


let compteur = document.getElementById("compteur");

// jeux 

let mesJeux = new Boutique();

let jeu1 = new Jeu("Minecraft", 29.99, "Survie");
let jeu2 = new Jeu("League of Legends", 0, "RPG");
let jeu3 = new Jeu("Call of Duty", 79.99, "Action");
let jeu4 = new Jeu("Fifa", 79.99, "Sport");
let jeu5 = new Jeu("GTA", 59.99, "Action");

mesJeux.ajouterJeu(jeu1);
mesJeux.ajouterJeu(jeu2);
mesJeux.ajouterJeu(jeu3);
mesJeux.ajouterJeu(jeu4);
mesJeux.ajouterJeu(jeu5);

// affichage des jeux 

let listeJeux = document.getElementById("listeJeux");

function afficherJeux(){
    listeJeux.innerHTML = "";
    mesJeux.jeux.forEach((element, index)=> {
        listeJeux.innerHTML += `<article class="${verifierPrix(element.prix)}"> <h2>${element.nom}</h2> <p>Prix : ${element.prix} €</p> <p>Categorie : ${element.categorie}</p><button onclick="afficheFormModif(${index})" id="btnModif" >Modifier</button><button onclick="supprimerJeu(${index})" id="btnSupp">Supprimer</button> </article>`;
    });
    
    compteur.textContent = `Nombre de jeux : ${mesJeux.nombreJeux()}`
};

function supprimerJeu(index){
    mesJeux.supprimerJeu(index);
    afficherJeux();
    
}

afficherJeux();


// ajouter un jeu avec le formulaire 

let formAjout = document.getElementById("formAjout");

formAjout.addEventListener("submit", function(event) {
    event.preventDefault();

    // valeurs introduites 

    let nom = document.getElementById("nom").value;
    let prix = document.getElementById("prix").value;
    let categorie = document.getElementById("categorie").value;

    let doublon = mesJeux.jeux.find(element => element.nom == nom);
    if(doublon){
        listeJeux.innerHTML += `<p> Vous ne pouvez pas rajouter un jeu qui existe déjà.</p>`
    }
    if(!doublon){
        let jeu = new Jeu(nom, prix, categorie);
        mesJeux.ajouterJeu(jeu);
        afficherJeux();
        formAjout.reset();
    }
    compteur.textContent = `Nombre de jeux : ${mesJeux.nombreJeux()}`;
    formAjout.reset();

});

// afficher jeux chers

let jeuCherFiltre = document.getElementById("jeuCherFiltre");

jeuCherFiltre.addEventListener("click", function() {
    let jeuChers = mesJeux.jeux.filter(element => element.prix > 60);
    listeJeux.innerHTML = "";
    jeuChers.forEach(element => {
        let nouveauIndex = mesJeux.jeux.findIndex(jeu => jeu.nom == element.nom);
        listeJeux.innerHTML += `<article class="${verifierPrix(element.prix)}"> <h2>${element.nom}</h2> <p>Prix : ${element.prix} €</p> <p>Categorie : ${element.categorie}</p><button onclick="afficheFormModif(${nouveauIndex}) id="btnModif">Modifier</button><button onclick="supprimerJeu(${nouveauIndex})" id="btnSupp">Supprimer</button> </article>`;
    });
    compteur.textContent = `Nombre de jeux : ${jeuChers.length}`;
    jeuCherFiltre.reset();
});



// bonus

// recherche par categorie

let filtreCategorieForm = document.getElementById("filtreCategorieForm");

filtreCategorieForm.addEventListener("submit", function(event){
    event.preventDefault();
    let categorie = document.getElementById("filtreCategorie").value;
    let categorieRecherchee = mesJeux.jeux.filter(element => element.categorie == categorie)

    listeJeux.innerHTML = "";

    categorieRecherchee.forEach(element => {
        let nouveauIndex = mesJeux.jeux.findIndex(jeu => jeu.nom == element.nom);
        listeJeux.innerHTML += `<article class="${verifierPrix(element.prix)}"> <h2>${element.nom}</h2> <p>Prix : ${element.prix} €</p> <p>Categorie : ${element.categorie}</p><button onclick="afficheFormModif(${nouveauIndex}) id="btnModif" >Modifier</button><button onclick="supprimerJeu(${nouveauIndex})" id="btnSupp">Supprimer</button> </article>`;
    });
    compteur.textContent = `Nombre de jeux : ${categorieRecherchee.length}`;
    filtreCategorieForm.reset();

})

// recherche par nom

let inputRecherche = document.getElementById("rechercheNom");
let formRecherche = document.getElementById("rechercheForm");

formRecherche.addEventListener("submit", function(event){
    event.preventDefault();
    listeJeux.innerHTML = "";
    let jeuDeRecherche = mesJeux.jeux.filter(element => element.nom.toLowerCase().includes(inputRecherche.value.toLowerCase()));
    jeuDeRecherche.forEach(element => {
        let nouveauIndex = mesJeux.jeux.findIndex(jeu => jeu.nom == element.nom);
        listeJeux.innerHTML += `<article class="${verifierPrix(element.prix)}"> <h2>${element.nom}</h2> <p>Prix : ${element.prix} €</p> <p>Categorie : ${element.categorie}</p><buttononclick="afficheFormModif(${nouveauIndex}) id="btnModif">Modifier</button><button onclick="supprimerJeu(${nouveauIndex})" id="btnSupp">Supprimer</button> </article>`;
    })
    compteur.textContent = `Nombre de jeux : ${jeuDeRecherche.length}`;
    formRecherche.reset();
})


// trier par prix

let btnTriPrix = document.getElementById("triPrixBtn");

btnTriPrix.addEventListener("click", function(event) {
    event.preventDefault();
    let jeuxTriPrix = mesJeux.jeux.sort((a, b) => a.prix - b.prix);

    listeJeux.innerHTML = "";
    jeuxTriPrix.forEach(element => {
        let nouveauIndex = mesJeux.jeux.findIndex(jeu => jeu.nom == element.nom);
        listeJeux.innerHTML += `<article class="${verifierPrix(element.prix)}"> <h2>${element.nom}</h2> <p>Prix : ${element.prix} €</p> <p>Categorie : ${element.categorie}</p><button onclick="afficheFormModif(${nouveauIndex}) id="btnModif" >Modifier</buttononclick=><button onclick="supprimerJeu(${nouveauIndex})" id="btnSupp">Supprimer</button> </article>`;
    })
    compteur.textContent = `Nombre de jeux : ${jeuxTriPrix.length}`;
})

// modifier un jeu

let modifJeuForm = document.getElementById("modifJeuForm");
modifJeuForm.style.display = "none";

let nouveauNom = document.getElementById("nouveauNom");
let nouveauPrix = document.getElementById("nouveauPrix");
let nouvelleCat = document.getElementById("nouvelleCat");

let ancienNom = document.getElementById("ancienNom");
let ancienPrix = document.getElementById("ancienPrix");
let ancienneCat = document.getElementById("ancienneCat");


function afficheFormModif(index){
    modifJeuForm.style.display = "block";

    ancienNom.textContent = `Nom : ${mesJeux.jeux[index].nom}`;
    ancienPrix.textContent = `Prix : ${mesJeux.jeux[index].prix} €`;
    ancienneCat.textContent = `Categorie : ${mesJeux.jeux[index].categorie}`;
    
    modifJeuForm.addEventListener("submit", function(event){
        event.preventDefault();

        mesJeux.jeux[index].nom = nouveauNom.value;
        mesJeux.jeux[index].prix = nouveauPrix.value;
        mesJeux.jeux[index].categorie = nouvelleCat.value;
        afficherJeux();
        modifJeuForm.reset();
        modifJeuForm.style.display = "none";
    })
}







window.supprimerJeu = supprimerJeu;
window.afficheFormModif = afficheFormModif;

