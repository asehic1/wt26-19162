
const http = require('http');
const fs = require('fs');
const path = require('path');
const url = require('url');

const PORT = 3000;

// Funkcija za XML odgovor
function xmlResponse(res, status, content) {
    res.writeHead(status, {
        'Content-Type': 'application/xml; charset=utf-8'
    });
    res.end(content);
}

// Funkcija za zaštitu XML teksta
function escapeXml(value) {
    return String(value)
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&apos;');
}

const server = http.createServer((req, res) => {

    // ZADATAK 2 - GET /sazetak
    if (req.method === 'GET' && req.url.startsWith('/sazetak')) {

        const parsedUrl = url.parse(req.url, true);
        const format = parsedUrl.query.format || 'json';

        if (format !== 'json' && format !== 'xml') {
            res.writeHead(400, {
                'Content-Type': 'text/plain; charset=utf-8'
            });
            return res.end('Greska: Nepodrzan format. Koristite json ili xml.');
        }

        const filePath = path.join(__dirname, 'podaci.csv');

        fs.readFile(filePath, 'utf8', (err, data) => {

            if (err) {
                res.writeHead(500, {
                    'Content-Type': 'text/plain; charset=utf-8'
                });
                return res.end('Greska pri citanju datoteke podaci.csv');
            }

            const lines = data.trim().split(/\r?\n/);
            const records = lines.slice(1);

            let ukupnoSati = 0;
            let ukupnoZavrseno = 0;

            records.forEach(line => {
                const kolone = line.split(',');

                ukupnoSati += Number(kolone[1]);
                ukupnoZavrseno += Number(kolone[2]);
            });

            const sazetak = {
                brojZapisa: records.length,
                ukupnoSati: ukupnoSati,
                ukupnoZavrseno: ukupnoZavrseno
            };

            if (format === 'json') {
                res.writeHead(200, {
                    'Content-Type': 'application/json; charset=utf-8'
                });
                res.end(JSON.stringify(sazetak, null, 2));
            } else {
                const xml = `
                    <sazetak>
                        <brojZapisa>${sazetak.brojZapisa}</brojZapisa>
                        <ukupnoSati>${sazetak.ukupnoSati}</ukupnoSati>
                        <ukupnoZavrseno>${sazetak.ukupnoZavrseno}</ukupnoZavrseno>
                    </sazetak>
                `;

                res.writeHead(200, {
                    'Content-Type': 'application/xml; charset=utf-8'
                });
                res.end(xml);
            }
        });

        return;
    }

    // ZADATAK 3 - POST /provjera
    if (req.method === 'POST' && req.url === '/provjera') {

        let body = '';

        req.on('data', chunk => {
            body += chunk.toString();
        });

        req.on('end', () => {

            const params = new URLSearchParams(body);

            const sifra = params.get('sifra');
            const kolicinaTekst = params.get('kolicina');

            const kolicina = Number(kolicinaTekst);

            if (
                kolicinaTekst === null ||
                !/^[1-9]\d*$/.test(kolicinaTekst)
            ) {
                return xmlResponse(res, 400,
                    '<greska>Kol icina mora biti pozitivna cijela brojka.</greska>'
                    .replace('Kol icina', 'Kolicina'));
            }

            if (sifra === null || sifra.trim() === '') {
                return xmlResponse(res, 400,
                    '<greska>Nedostaje sifra artikla.</greska>');
            }

            const filePath = path.join(__dirname, 'katalog.csv');

            fs.readFile(filePath, 'utf8', (err, data) => {

                if (err) {
                    return xmlResponse(res, 500,
                        '<greska>Greska pri citanju kataloga.</greska>');
                }

                const lines = data.trim().split(/\r?\n/);
                const artikli = lines.slice(1);

                const artikal = artikli
                    .map(line => line.split(','))
                    .find(kolone => kolone[0] === sifra);

                if (!artikal) {
                    return xmlResponse(res, 404,
                        `<greska>Nepoznata sifra: ${escapeXml(sifra)}</greska>`);
                }

                const dostupno = Number(artikal[2]);

                const xml = `
                    <provjera>
                        <sifra>${escapeXml(sifra)}</sifra>
                        <kolicina>${kolicina}</kolicina>
                        <dostupno>${dostupno}</dostupno>
                        <mozeSeIzdati>${kolicina <= dostupno}</mozeSeIzdati>
                    </provjera>
                `;

                xmlResponse(res, 200, xml);
            });
        });

        return;
    }

    // Ako ruta ne postoji
    res.writeHead(404, {
        'Content-Type': 'text/plain; charset=utf-8'
    });
    res.end('404 - Ruta nije pronadjena.');
});

server.listen(PORT, () => {
    console.log(`Server pokrenut na http://localhost:${PORT}`);
});
