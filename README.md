# Sclerometro

La mappa giocosa delle auto arrabbiate. Ogni automobilista collegato è un'automobilina vista dall'alto, sulle strade vere disegnate come in un videogioco. Scrivi o urla un vocale: più è forte e pieno di parolacce, più la tua auto trema e diventa rossa.

![Anteprima](anteprima.png)

☕ Ti piace? [Offrimi un caffè con PayPal](https://www.paypal.com/donate/?business=alessandrof79%40virgilio.it&currency_code=EUR&amount=2&item_name=Un+caff%C3%A8+per+lo+Sclerometro&no_recurring=1)

## Metterlo online con GitHub Pages

1. Su GitHub crea un repository nuovo, per esempio `sclerometro`, **pubblico**.
2. Nella pagina del repository: **Add file → Upload files**, trascina `index.html`, `README.md` e `anteprima.png`, poi **Commit changes**.
3. Vai in **Settings → Pages**. In "Build and deployment" scegli **Deploy from a branch**, branch **main**, cartella **/ (root)**, poi **Save**.
4. Dopo un minuto o due il sito è su `https://TUO-NOME.github.io/sclerometro/`.

Il GPS e il microfono funzionano perché GitHub Pages usa HTTPS. La prima volta il browser chiede il permesso.

## Cosa c'è

- Garage: 6 modelli (citycar, berlina, SUV, sportiva, furgone, cabrio) e qualsiasi colore.
- Pseudonimo con password: chi arriva dopo non può usare lo stesso nome dalla pagina.
- Posizione dal GPS, solo dopo il permesso. Senza permesso entri in una città italiana a caso.
- Messaggi scritti e vocali (fino a 20 secondi) in una nuvoletta sopra l'auto. Tocca la nuvoletta per ascoltare il vocale. Su Chrome il vocale viene anche trascritto.
- Rabbia: decibel del vocale, parolacce, MAIUSCOLE e punti esclamativi. L'auto trema, diventa rossa e fuma, poi si calma in circa un minuto.
- Preferiti (★): vedi chi è online, a che distanza e quanto è arrabbiato.
- Messaggi privati: tocca un'automobilina e scrivi.
- Auto di prova intorno a te, per vederlo pieno anche da solo ("Prova: no" le spegne).
- Mappa "gioco" (OpenStreetMap con tile OpenFreeMap) o "classica" (CARTO).

## Come si parlano le auto (e i limiti)

GitHub Pages ospita solo pagine, non un server. Per questo le auto si scambiano posizioni e messaggi attraverso un **broker MQTT pubblico e gratuito** (`broker.hivemq.com`), senza account.

Va bene per provarlo con amici, ma sappi che:
- il broker è pubblico: chi conosce il sistema può leggere posizioni e messaggi, **anche quelli privati**;
- la protezione dello pseudonimo vale dentro la pagina, ma un esperto potrebbe aggirarla;
- i preferiti restano salvati solo nel browser che usi;
- chi entra vede i messaggi da quel momento in poi, non quelli vecchi;
- il broker gratuito può avere limiti o pause, senza garanzie.

Per un lancio vero serve un servizio con account (ad esempio un broker MQTT privato o Firebase). Si può usare un altro broker aprendo `index.html?broker=wss://indirizzo:porta/mqtt`.
