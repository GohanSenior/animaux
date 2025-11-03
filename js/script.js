import { Animaux } from "./Animaux.js";

let nouvelAnimal;
let nameInput = document.getElementById("name");
let raceInput = document.getElementById("race");
let voleInput = document.getElementById("vole");
let submitButton = document.getElementById("btn-submit");
let divAffichage = document.getElementById("div-affichage");
let divError = document.getElementById("div-error");
let clearButton = document.getElementById("btn-clear");
let removeIdButton = document.getElementById("btn-removeId");
let removeIdInput = document.getElementById("removeIdNumber");
let id = 1;

submitButton.addEventListener("click", (event) => {
    event.preventDefault();

    try {
        let nom = nameInput.value;
        let race = raceInput.value;
        let vole;

        if (voleInput.checked) {
            vole = true;
        } else {
            vole = false;
        }

        nouvelAnimal = new Animaux(nom, race, vole, id);

        const ANIMALJSON = {
            nom: nouvelAnimal.getNom(),
            race: nouvelAnimal.getRace(),
            vole: nouvelAnimal.getVole(),
            id: nouvelAnimal.getId(),
        };

        localStorage.setItem(`ID-${id}`, JSON.stringify(ANIMALJSON));
        const animalStored = JSON.parse(localStorage.getItem(`ID-${id}`));

        let para = document.createElement("p");
        para.textContent = `ID-${animalStored.id} : Nom: ${animalStored.nom}, Race: ${animalStored.race}, Vole: ${animalStored.vole}`;
        divAffichage.appendChild(para);

        nameInput.value = "";
        raceInput.value = "";
        voleInput.checked = false;
        id++;
    } catch (error) {
        divError.innerText = error.message;
        divError.style.color = "red";
    }
});

clearButton.addEventListener("click", () => {
    localStorage.clear();
    divAffichage.querySelectorAll("p").forEach((p) => p.remove());
});

removeIdButton.addEventListener("click", () => {
    try {
        divError.innerText = "";
        let animalToRemove = JSON.parse(localStorage.getItem(`ID-${removeIdInput.value}`));
        if (animalToRemove.id === parseInt(removeIdInput.value)) {
            localStorage.removeItem(`ID-${removeIdInput.value}`);
        }
    } catch (error) {
        divError.innerText = "Entrez un ID valide";
        divError.style.color = "red";
    }
});
