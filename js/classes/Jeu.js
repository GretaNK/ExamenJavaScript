export default class Jeu {
    constructor(nom, prix, categorie){
        this.nom = nom,
        this.prix = prix,
        this.categorie = categorie
    }
    afficher(){
        return `${this.nom} - ${this.prix}€ - ${this.categorie}`;
    }
}