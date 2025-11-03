export class Animaux {
    #nom;
    #race;
    #vole;
    #id;

    /**
     * Animaux constructor
     * @param {string} nom
     * @param {string} race
     * @param {boolean} vole
     */
    constructor(nom, race, vole, id) {
        this.setNom(nom);
        this.#setRace(race);
        this.#setVole(vole);
        this.#setId(id);
    }

    setNom(nom) {
        if (!nom || nom.length < 3) {
            throw new Error("Le nom doit contenir au moins 3 caractères.");
        }
        this.#nom = nom;
    }
    #setRace(race) {
        if (!race || race.length < 3) {
            throw new Error("La race doit contenir au moins 3 caractères.");
        }
        this.#race = race;
    }
    #setVole(vole) {
        if (typeof vole !== "boolean") {
            throw new Error("Erreur: Le vole doit être un booléen.");
        }
        this.#vole = vole;
    }
    #setId(id) {
        if (!id || isNaN(id)) {
            throw new Error("Erreur: ID non valide");
        }
        this.#id = id;
    }

    getNom() {
        return this.#nom;
    }
    getRace() {
        return this.#race;
    }
    getVole() {
        return this.#vole;
    }
    getId() {
        return this.#id;
    }
}
