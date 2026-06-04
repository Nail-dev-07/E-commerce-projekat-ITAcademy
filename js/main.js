const PRODUCT1_NAME = "Blazer";
const PRODUCT1_PRICE = 1200;
let PRODUCT1_QTY = 10;
const PRODUCT2_NAME = "Jacket";
const PRODUCT2_PRICE = 2000;
let PRODUCT2_QTY = 5;
const VAT_RATE = 0.2;
const CURRENCY = "EUR";
const USD_PER_EUR = 1.16;
const VALID_COUPONS = ["SAVE10", "SAVE15", "FREESHIP"];
console.log(VALID_COUPONS)

// Lager
const allProducts = [
    { naziv: "Maica", cijena: 133, količina: 11 },
    { naziv: "Trenerka", cijena: 100, količina: 12 },
    { naziv: "Farmerke", cijena: 75, količina: 3 },
    { naziv: "Jakna", cijena: 124, količina: 14 },
    { naziv: "Patike", cijena: 179, količina: 5 },
    { naziv: "Cipele", cijena: 250, količina: 16 },
    { naziv: "Mantil", cijena: 110, količina: 7 },
]

// Funkcija koja izračunava ukupnu vrijendost lagera
function vrijednostLagera() {
    let totalValue = 0;
    // Prolazi kroz svaki element asocijativnog niza
    for (let broj of allProducts) {
        let cijenaProizvoda = broj.cijena;
        let količinaProzivoda = broj.količina;
        totalValue += cijenaProizvoda * količinaProzivoda;
    }
    return totalValue;
}

// Globalno određeni totalValue sadrži vrijednost koju vraća funkcija vrijednostLagera
let totalValue = vrijednostLagera();
console.log(`Ukupna vrijednost lagera: ${totalValue} USD!`)


// Sadrži samo proizvode kojih ima manje od 10 na lageru
const lowStock = [];
for (let u of allProducts) {
    if (u.količina < 10) {
        lowStock.push(u);
    }
}

console.log(lowStock);

function findProductByName(list, searchName) {
    let imeProizvoda = "";
    // Prolazi kroz unesenu listu
    for (let i in list) {
        imeProizvoda = list[i].naziv;
        // Vrši provjeru unesenog naziva proizvoda i provjerava da li postoji proizvod tog naziva
        if (imeProizvoda.toUpperCase().trim() === searchName.toUpperCase().trim()) {
            return list[i];
        }
    }
    // Ako ne nađe imenovani proizvod funkcija vraća vrijednost null
    return null;
}
console.log(findProductByName(allProducts, "farmerke"))
console.log(findProductByName(allProducts, "mantil"))
let iznos = 0; // u $

console.log(typeof (PRODUCT1_NAME))
console.log(typeof (PRODUCT1_PRICE))
console.log(typeof (PRODUCT1_QTY))
console.log(typeof (VAT_RATE))
console.log(typeof (VALID_COUPONS))

function normalizeCoupon(code) {
    // Funkcija uzima kod, uklanja razmake i prebacuje mala slova u velika
    let modifikovaniKupon = code.trim().toUpperCase();
    return modifikovaniKupon;
}

console.log(normalizeCoupon("  save10  "))

// Provjerava da li unijeti kupon zapravo postoji
function isValidCoupon(code) {
    for (let kupon of VALID_COUPONS) {
        if (kupon === code) {
            return true;
        }
    }
    return false;
}

function validateAndNotify() {
    // Dohvata vrijednost iz input elementa
    let promoInput = document.getElementById("promo-input").value;
    console.log(promoInput)
    // Uklanja razmake i pretvara mala slova u velika
    let promoCode = normalizeCoupon(promoInput);
    console.log(promoCode)

    // Ispisuje prvu poruku
    if (isValidCoupon(promoCode)) {
        alert("Unijeti kod je validan!")
    } else {
        alert("Unijeti kod nije validan!")
    }

    // Ukoliko je kupon ispravan ispisuje njegovu vrijednost korisniku
    if (promoCode === "SAVE10") {
        alert("Vaš kupon donosi 10% popusta!")
    } else if (promoCode === "SAVE15") {
        alert("Vaš kupon donosi 15% popusta!")
    } else if (promoCode === "FREESHIP") {
        alert("Vaš kupon donosi besplatnu dostavu!")
    }
    return promoCode;
}

function login() {
    // Dohvata vrijednost iz email inputa
    let userEmail = document.getElementById("email").value;
    console.log(userEmail);
    // Dohvata vrijednost iz password inputa
    let userPassword = document.getElementById("password").value;
    console.log(userPassword);
    // Uklanja razmake sa email-a
    let trimmedMail = userEmail.trim();
    console.log(trimmedMail);
    // Uklanja razmake sa password-a
    let trimmedPassword = userPassword.trim();
    console.log(trimmedPassword)

    // Provjerava ispravnost email-a i password-a i vraća povratnu informaciju korisniku
    if (trimmedMail === "admin" && trimmedPassword === "admin") {
        alert("Uspješna prijava!")
        return true;
    } else {
        alert("Unešeni podaci su neispravni!")
        return false;
    }
}

function dodajNaIznos(cijena) {
    let productPrice = parseFloat(cijena);
    // Dodaje cijenu proizvoda na ukupni iznos
    iznos = iznos + productPrice;
    return iznos;
}

console.log(`Ukupno: ${dodajNaIznos(52.24)}`);
console.log(`Ukupno: ${dodajNaIznos(55.48)}`);
console.log(`Ukupno: ${dodajNaIznos(62.31)}`);

function prikazUkupnogIznosa() {
    // Prikazuje alert o tome koliko iznosi ukupni iznos
    alert(`Trenutni iznos je: ${iznos}$`)
}



// Nije dio projekta nego samostalna vježba
function findMostExpensiveProduct(niz) {
    let najskuplji = niz[0];
    for (let proizvod of niz) {
        if (proizvod.cijena > najskuplji.cijena) {
            najskuplji = proizvod;
        }
    }
    return najskuplji;
}

function getAveragePrice(niz) {
    let ukupnaCijenaProizvoda = 0;
    let brojProizvoda = niz.length;
    for (let proizvod of niz) {
        ukupnaCijenaProizvoda += proizvod.cijena;
    }
    return ukupnaCijenaProizvoda / brojProizvoda;
}

function countLowStock(niz) {
    let priIstekuZaliha = 0;
    for (let proizvod of niz) {
        if (proizvod.količina < 10) {
            priIstekuZaliha++;
        }
    }
    return priIstekuZaliha;
}

function sellProduct(niz, productName) {
    for (let proizvod of niz) {
        if (proizvod.naziv === productName) {
            proizvod.količina--;
            return true;
        }
    }
    return false;
}



