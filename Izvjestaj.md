# Izvještaj -- Laboratorijska vježba LV5

**Repozitorij:** `wt26-19162`\
**Grana:** `lv5`\
**Tehnologija:** JavaScript

## 1. Uvod

U okviru laboratorijske vježbe LV5 izrađena su tri odvojena JavaScript
zadatka. Rješenja su organizovana u zasebne datoteke kako bi se svaki
zadatak mogao samostalno pregledati i pokrenuti.

## 2. Struktura projekta

Datoteke se nalaze u direktoriju `lv5/`:

-   `zadatak1.js`
-   `zadatak2.js`
-   `zadatak3.js`

## 3. Opis realizovanih zadataka

### Zadatak 1 -- Funkcije i zatvaranje (closure)

Implementirana je funkcija `dodajDva(param)`, koja vraća proslijeđenu
vrijednost uvećanu za 2.

Također je implementirana funkcija `jednom(callback)`. Ona osigurava da
se proslijeđeni callback izvrši samo prvi put. Rezultat prvog
izvršavanja se sačuva i vraća pri svakom narednom pozivu, bez ponovnog
izvršavanja callback funkcije.

### Zadatak 2 -- Referentni tipovi i plitka kopija objekta

U zadatku je razmatrano ponašanje objekata koji se prenose po referenci.
Prikazano je kako izmjena objekta može uticati na originalni objekat
kada se koristi ista referenca.

Zatim je implementirano vraćanje novog objekta -- plitke kopije -- koji
sadrži svojstvo `naziv` i jedno primitivno svojstvo (`aktivan`). Na taj
način se vraća novi objekat sa odabranim podacima, umjesto direktnog
izlaganja originalnog objekta.

### Zadatak 3 -- Privatno stanje i nezavisne instance

Implementirana je funkcija `napraviResurs`, koja kreira resurs sa
privatno pohranjenom količinom.

-   Početna količina mora biti konačan broj koji nije negativan.
-   Metoda `potrosi` odbija negativne količine i potrošnju veću od
    trenutno raspoloživog stanja.
-   Metoda vraća informaciju o uspjehu ili neuspjehu potrošnje.
-   Metoda `preostalo()` omogućava uvid u trenutno raspoloživu količinu.

Prikazano je kreiranje dvije nezavisne instance: prve sa početnom
količinom 100 i druge sa početnom količinom 50. Nakon demonstrirane
potrošnje, stanje prve instance iznosi 70, a druge 30. Promjena jedne
instance ne utiče na stanje druge.

## 4. Pokretanje

Svaki zadatak može se pokrenuti zasebno pomoću Node.js okruženja iz
direktorija `lv5`:

``` bash
node zadatak1.js
node zadatak2.js
node zadatak3.js
```

## 5. Zaključak

U laboratorijskoj vježbi LV5 obrađeni su rad sa funkcijama i callback
funkcijama, korištenje closure mehanizma, razlika između referenci i
kopija objekata, te enkapsulacija privatnog stanja. Kroz treći zadatak
demonstrirano je i kreiranje više nezavisnih instanci koje samostalno
upravljaju svojim podacima.
