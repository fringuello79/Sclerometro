# Sclerometro

La mappa giocosa delle auto arrabbiate. Ogni automobilista collegato è un'automobilina vista dall'alto, sulle strade vere disegnate come in un videogioco. Scrivi o urla un vocale: più è forte e pieno di parolacce, più la tua auto trema e diventa rossa.

![Anteprima](anteprima.png)

☕ Ti piace? [Offrimi un caffè con PayPal](https://www.paypal.com/donate/?business=alessandrof79%40virgilio.it&currency_code=EUR&amount=2&item_name=Un+caff%C3%A8+per+lo+Sclerometro&no_recurring=1)

## Cosa c'è

- **Garage:** 6 modelli, qualsiasi colore e la scelta maschio o femmina (i testi si adattano: "arrabbiata", "Sclerata del giorno", "Bentornata").
- **Accesso:** "Entra con Google" (consigliato, niente password da ricordare) oppure pseudonimo e password. Ogni pseudonimo è di una sola persona, anche cambiando maiuscole e minuscole: mentre lo scrivi ti dice se è libero. Un account guida una sola auto alla volta: se entri da un altro telefono o scheda, il primo si ferma.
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
- **🎯 Torna alla mia auto:** la mappa segue la tua auto finché non la sposti tu. Se la trascini o fai zoom per guardare altrove resta ferma, e compare il pulsante giallo per tornare alla tua auto.
- **📤 Condivisione:** ogni sclero diventa una cartolina da mandare su WhatsApp, Telegram o X, con il link che apre lo Sclerometro proprio lì.
- **🤝 Inviti:** chi entra dal tuo link conta per te.
- **Livelli, medaglie, sfida del giorno e serie di giorni consecutivi** nel tuo profilo 👤.
- **🏆 Classifiche della settimana:** sclero, autisti e città.
- **🎙️ Mani libere:** quando guidi la tastiera si blocca; con le mani libere basta urlare e il vocale parte da solo.
- **Auto di prova:** spente di serie, si accendono da 💬 → "Prova".

## Tutele legali e moderazione
- **Regole d'uso, Privacy e Contatti** (file `regole.js`): si accettano all'ingresso con la casella "Ho 18 anni o più… rispondo io di ciò che scrivo e dico". L'accettazione viene salvata sul database con data e ora. Se cambi le regole, alza `SCLERO_TERMS_V` e tutti dovranno riaccettarle.
- **Dati del gestore** (file `gestore.js`): nome del titolare ed email per segnalazioni e privacy. **Metti il tuo nome e cognome completi.**
- **Sfogo giocoso**: lo Sclerometro serve a sfogare ridendo le frustrazioni del traffico; gli insulti sono un gioco e chi se la prende non deve entrare. Nessun filtro sul testo e nessuna moderazione preventiva: ognuno risponde da solo di quello che dice.
- **🚩 Segnala** su ogni messaggio e su ogni auto. Con 3 segnalazioni un messaggio si nasconde a tutti, in attesa di verifica.
- **🚫 Blocca**: non vedi più quell'utente e lui non può più scriverti né suonarti il clacson. Lo blocca anche il database.
- **🛡️ Moderazione**: compare solo all'account `fringuello`. Non serve usarla: le segnalazioni fanno sparire da sole i contenuti. Resta lì se un giorno ti arriva un ordine dell'autorità o una segnalazione via email: da lì cancelli, sospendi (ban) e riattivi. Un utente sospeso vede il motivo e come contestare. Il database gli impedisce di scrivere.
- **Privacy**: posizione arrotondata a circa 10 m. Messaggi, vocali e messaggi privati si cancellano da soli dopo 30 giorni. Dal profilo 👤 si cancella l'account con tutti i dati.
- Questi testi sono un modello generale: prima del lancio falli rivedere da un avvocato.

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
- Accesso con Google attivo in Authentication → Sign-in method.
- Se il sito sta su un dominio diverso da `fringuello79.github.io`, aggiungilo in Authentication → Settings → Authorized domains.

Il piano gratuito regge 100 persone collegate insieme e 1 GB di dati. I vocali sono salvati nel database e vengono scaricati solo quando qualcuno li ascolta.
