
function ucitajStranicu(naziv) {
    const xhr = new XMLHttpRequest();

    xhr.open('GET', naziv, true);

    xhr.onload = function () {
        if (xhr.status === 200) {
            document.getElementById('sadrzaj').innerHTML = xhr.responseText;
        } else {
            document.getElementById('sadrzaj').innerHTML =
                '<p>Greška prilikom učitavanja stranice.</p>';
        }
    };

    xhr.onerror = function () {
        document.getElementById('sadrzaj').innerHTML =
            '<p>Greška u komunikaciji sa serverom.</p>';
    };

    xhr.send();
}

function ucitajResurse() {
    const dugme = document.getElementById('osvjezi');

    const prikaz1 = document.getElementById('resurs1');
    const prikaz2 = document.getElementById('resurs2');

    const status1 = document.getElementById('status1');
    const status2 = document.getElementById('status2');

    dugme.disabled = true;

    prikaz1.textContent = 'Učitavanje...';
    prikaz2.textContent = 'Učitavanje...';

    status1.textContent = 'Zahtjev je u toku.';
    status2.textContent = 'Zahtjev je u toku.';

    let zavrseniZahtjevi = 0;

    function zavrsiZahtjev() {
        zavrseniZahtjevi++;

        if (zavrseniZahtjevi === 2) {
            dugme.disabled = false;
        }
    }

    function posaljiZahtjev(url, prikaz, status) {
        const xhr = new XMLHttpRequest();

        xhr.open('GET', url, true);

        xhr.onload = function () {
            if (xhr.status === 200) {
                try {
                    const podaci = JSON.parse(xhr.responseText);

                    prikaz.innerHTML =
                        '<p>Naziv: ' + podaci.naziv + '</p>' +
                        '<p>Vrijednost: ' + podaci.vrijednost + '</p>';

                    status.textContent = 'Podaci uspješno učitani.';
                } catch (e) {
                    prikaz.textContent = 'Neispravan odgovor servera.';
                    status.textContent = 'Greška.';
                }
            } else {
                prikaz.textContent = 'Nije moguće učitati podatke.';
                status.textContent = 'HTTP greška: ' + xhr.status;
            }

            zavrsiZahtjev();
        };

        xhr.onerror = function () {
            prikaz.textContent = 'Greška u komunikaciji sa serverom.';
            status.textContent = 'Zahtjev nije uspio.';

            zavrsiZahtjev();
        };

        xhr.send();
    }

    posaljiZahtjev('/resurs1', prikaz1, status1);
    posaljiZahtjev('/resurs2', prikaz2, status2);
}
