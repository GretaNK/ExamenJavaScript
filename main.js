import { jeux } from "./js/data/jeux.js";
import { calculerReduction } from "./js/fonctions/fonctions.js";
import { verifierPrix } from "./js/fonctions/fonctions.js";
import { Boutique } from "./js/classes/Boutique.js";
import Jeu from "./js/classes/Jeu.js";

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
    mesJeux.jeux.forEach((element, index) => {
        listeJeux.innerHTML += `<article> <h2>${element.nom}</h2> <p>Prix : ${element.prix} €</p> <p>Categorie : ${element.categorie}</p> <p>${verifierPrix(element.prix)}</p> <button onclick="supprimerJeu(${index})">Supprimer</button> </article>`
    });
};

afficherJeux();