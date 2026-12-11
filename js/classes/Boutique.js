
export class Boutique {
    constructor(){
        this.jeux = [];
    }

    ajouterJeu(jeu){
        this.jeux.push(jeu);
    }

    supprimerJeu(id){
        this.jeux.splice(id, 1);
    }

    afficherJeux(){
        return this.jeux;
    }

    nombreJeux(){
        return this.jeux.length;
    }
}