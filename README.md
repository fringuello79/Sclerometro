# Sclerometro

La mappa giocosa delle auto arrabbiate. Ogni automobilista collegato è un'automobilina vista dall'alto, sulle strade vere disegnate come in un videogioco. Scrivi o urla un vocale: più è forte e pieno di parolacce, più la tua auto trema e diventa rossa.

![Anteprima](anteprima.png)

☕ Ti piace? [Offrimi un caffè con PayPal](https://www.paypal.com/donate/?business=alessandrof79%40virgilio.it&currency_code=EUR&amount=2&item_name=Un+caff%C3%A8+per+lo+Sclerometro&no_recurring=1)

## Cosa c'è

- **Garage:** 6 modelli e qualsiasi colore.
- **Pseudonimo con password:** è un vero account, vale da qualsiasi telefono o computer e nessun altro può usarlo.
- **Posizione dal GPS**, solo dopo il permesso. Senza permesso entri in una città italiana a caso.
- **Messaggi scritti e vocali** (fino a 20 secondi) in una nuvoletta sopra l'auto. Tocca la nuvoletta per ascoltare il vocale. Su Chrome il vocale viene anche trascritto.
- **Rabbia:** contano i decibel, le parolacce, le MAIUSCOLE e i punti esclamativi. L'auto trema, diventa rossa e fuma.
- **Voti 👍 😂** su ogni sclero, e **🏆 Classifica** dei più votati con pseudonimo, data e città.
- **🔥 Mappa dell'ira:** le zone e le ore più arrabbiate degli ultimi 7 giorni.
- **👑 Sclerato del giorno:** chi ha sclerato di più oggi, con la corona sull'auto.
- **📯 Clacson:** tocca un'auto entro 3 km e suonale.
- **★ Preferiti:** salvati nel tuo account. Vedi chi è online, a che distanza e quanto è arrabbiato.
- **Messaggi privati:** tocca un'automobilina e scrivi. Li leggete solo voi due.
- **Mappa:** strade vere di OpenStreetMap in stile videogioco (OpenFreeMap), senza chiavi da configurare.
- **Auto di prova:** spente di serie, si accendono da 💬 → "Prova".

## Metterlo online con GitHub Pages

1. Su GitHub crea un repository nuovo, per esempio `sclerometro`, **pubblico**.
2. Nella pagina del repository: **Add file → Upload files**, trascina tutti i file di questa cartella, poi **Commit changes**.
3. Vai in **Settings → Pages**: in "Build and deployment" scegli **Deploy from a branch**, branch **main**, cartella **/ (root)**, poi **Save**.
4. Dopo un paio di minuti il sito è su `https://TUO-NOME.github.io/sclerometro/`.

## Il database (Firebase)

Progetto Firebase `sclerometro-c0052` (piano gratuito Spark), con Authentication (email/password) e Realtime Database in Belgio.

- `firebase-config.js`: i dati di collegamento. Non sono segreti.
- `database.rules.json`: le regole di sicurezza, già pubblicate nella console (Realtime Database → Rules). Se le cambi qui, incollale di nuovo lì.
- Lo pseudonimo diventa l'account `pseudonimo@sclerometro.app` su Firebase: lettere senza accenti, numeri, `-` e `_`, da 3 a 20 caratteri.
- Se il sito sta su un dominio diverso da `fringuello79.github.io`, aggiungilo in Authentication → Settings → Authorized domains.

Il piano gratuito regge 100 persone collegate insieme e 1 GB di dati. I vocali sono salvati nel database e vengono scaricati solo quando qualcuno li ascolta.
