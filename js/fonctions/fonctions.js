

export function calculerReduction(prix) {
    if(prix > 60){
        return prix*0.9;
    }
    return prix;
}

export function verifierPrix(prix) {
    if(prix > 70){
        return "jeuCher";
    }
    return "jeuCorrect";
}
