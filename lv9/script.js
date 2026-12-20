
const biljeske = document.getElementById("biljeske");
const nacin = document.getElementById("nacin");
const maskiraj = document.getElementById("maskiraj");
const rezultat = document.getElementById("rezultat");

// RegEx izrazi iz Zadatka 1
const prviRegex = /^\d+_.{2,}$/;
const datumRegex = /^\d{2}-\d{2}-\d{4}$/;

// RegEx za oznake: [ABC-1234]
const oznakaRegex = /(\[[A-Z]{3}-)(\d{2})(\d{2})(\])/g;

maskiraj.addEventListener("click", function () {
    const tekst = biljeske.value;

    let maskiraniTekst;

    if (nacin.value === "sve") {
        // Maskiranje sve četiri cifre
        maskiraniTekst = tekst.replace(
            oznakaRegex,
            "$1****$4"
        );
    } else {
        // Maskiranje prve dvije cifre
        // Posljednje dvije cifre ostaju vidljive
        maskiraniTekst = tekst.replace(
            oznakaRegex,
            "$1**$3$4"
        );
    }

    rezultat.textContent = maskiraniTekst;
});
