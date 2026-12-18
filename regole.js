// Testi legali dello Sclerometro: regole d'uso, informativa privacy e contatti.
// Sono un modello generale: prima del lancio falli rivedere da un avvocato.
(() => {
const G = window.SCLERO_GESTORE || {nome: 'Il gestore dello Sclerometro', email: '', aggiornato: ''};
const mail = G.email ? `<a href="mailto:${G.email}">${G.email}</a>` : '(indirizzo da indicare)';
window.SCLERO_TERMS_V = 1; // cambia il numero quando cambi le regole: tutti dovranno riaccettarle
window.SCLERO_TESTI = {
regole: `
<h3>Regole d’uso dello Sclerometro</h3>
<p class="upd">Versione 1 · aggiornate il ${G.aggiornato}</p>
<div class="disc"><b>In breve:</b> lo Sclerometro serve a sfogare ridendo le frustrazioni del traffico. Qui gli insulti, anche esagerati e fatti apposta, sono un gioco: non devono mai diventare litigi veri. Se ti offendi facilmente, non entrare. Ognuno risponde da solo di quello che scrive e dice.</div>
<p>Lo gestisce ${G.nome} (il “Gestore”). Entrando accetti queste regole. Se non le accetti, non usare il servizio.</p>

<h4>1. Solo per maggiorenni</h4>
<p>Puoi usare lo Sclerometro solo se hai almeno 18 anni. Entrando dichiari di averli.</p>

<h4>2. È un gioco, e ognuno risponde di sé</h4>
<p>Quello che si dice qui va preso come uno scherzo e uno sfogo contro il traffico, non come un attacco personale. Entrando accetti di poter ricevere anche tu insulti scherzosi. Se un utente ti dà fastidio, toccalo e premi 🚫 Blocca. Il Gestore non fa da moderatore e non filtra i messaggi. <b>Sei tu l’unico responsabile, civilmente e penalmente, di tutto quello che pubblichi</b>: testi, messaggi vocali, messaggi privati, pseudonimo, voti e segnalazioni. Il Gestore non scrive questi contenuti, non li controlla prima che compaiano, non li approva e non li fa propri. Offre solo lo spazio tecnico in cui gli utenti li pubblicano. Per questo, secondo gli articoli 16 e 17 del D.Lgs. 70/2003 e l’articolo 6 del Regolamento UE 2022/2065 (Digital Services Act), il Gestore non risponde dei contenuti degli utenti e non ha l’obbligo di sorvegliarli. Si impegna però a toglierli appena viene a sapere che sono illeciti.</p>
<p>Ti impegni a <b>tenere indenne il Gestore</b> da ogni richiesta, danno, sanzione o spesa, comprese quelle legali, causata da contenuti che hai pubblicato o da tuoi comportamenti contrari a queste regole o alla legge.</p>

<p>Anche quando ti sfoghi restano valide le leggi: le eventuali sanzioni per quello che dici colpiscono te, non il Gestore.</p>

<h4>3. Il limite: dallo scherzo al reato</h4>
<p>Le frasi esagerate da sfogo fanno parte del gioco. Restano però vietati, e ne risponde solo chi li fa:</p>
<ul>
<li>minacce serie o insistenti, prendere di mira e perseguitare una persona;</li>
<li><b>targhe</b>, nomi veri, indirizzi, foto o altri dati personali di altre persone;</li>
<li>odio o discriminazione per origine, religione, genere, orientamento sessuale, disabilità o altro;</li>
<li>contenuti sessuali, osceni o che coinvolgono minori;</li>
<li>incitare alla guida pericolosa, spam, truffe, farsi passare per un altro;</li>
<li>aggirare blocchi o sospensioni, anche con altri account.</li>
</ul>

<h4>4. Sicurezza alla guida</h4>
<p>Non usare il telefono mentre guidi. Usalo da fermo, da passeggero o in modalità mani libere solo dove la legge lo consente e senza distrarti. Quando l’app capisce che sei in movimento blocca la tastiera. Sei comunque tu responsabile di come e quando la usi. Il Gestore non risponde di incidenti, sanzioni o danni legati all’uso durante la guida.</p>

<h4>5. Nessuna moderazione preventiva</h4>
<p>Il Gestore non legge, non controlla e non approva i messaggi e non ha l’obbligo di farlo. Ci sono solo strumenti che gli utenti usano da soli:</p>
<ul>
<li>con il pulsante 🚩 Segnala gli utenti segnalano i contenuti illeciti. Un contenuto segnalato da più persone sparisce da solo;</li>
<li>con il pulsante 🚫 Blocca ognuno smette di vedere un utente, che non può più scrivergli;</li>
<li>il Gestore può rimuovere contenuti e sospendere account quando riceve una segnalazione circostanziata o un ordine dell’autorità.</li>
</ul>
<p>Questi strumenti non trasformano il Gestore in controllore dei contenuti. Se il tuo account viene sospeso ne vedi il motivo e puoi contestarlo scrivendo a ${mail}. Il Gestore collabora con l’autorità giudiziaria: su sua richiesta può conservare e consegnare i dati utili a identificare chi ha commesso un illecito.</p>

<h4>6. Segnalazioni</h4>
<p>Puoi segnalare un contenuto illecito con il pulsante 🚩 su ogni messaggio e su ogni auto, oppure scrivendo a ${mail}. Indica cosa segnali e perché. Le segnalazioni false o fatte per dispetto sono vietate.</p>

<h4>7. Servizio senza garanzie</h4>
<p>Il servizio è gratuito e offerto “così com’è”. Può avere errori, interrompersi o cambiare in qualsiasi momento. La posizione, il volume in decibel e il livello di rabbia sono indicativi e servono solo per gioco. Nei limiti consentiti dalla legge, il Gestore non risponde di danni indiretti o derivanti dall’uso del servizio. Restano salvi i casi di dolo o colpa grave.</p>

<h4>8. Account</h4>
<p>Lo pseudonimo è personale. Custodisci la password. Puoi cancellare il tuo account in ogni momento dal profilo 👤. Il Gestore può sospendere o chiudere gli account che violano queste regole.</p>

<h4>9. Modifiche e legge applicabile</h4>
<p>Le regole possono cambiare. Quando succede, l’app ti chiede di accettarle di nuovo. Si applica la legge italiana. Se sei un consumatore resta fermo il foro del tuo luogo di residenza.</p>
`,
privacy: `
<h3>Informativa privacy</h3>
<p class="upd">Articoli 13 e 14 del Regolamento UE 2016/679 (GDPR) · aggiornata il ${G.aggiornato}</p>

<h4>Chi tratta i tuoi dati</h4>
<p>Il titolare del trattamento è ${G.nome}. Lo contatti a ${mail}.</p>

<h4>Quali dati</h4>
<ul>
<li><b>Account</b>: pseudonimo, password cifrata (gestita da Google Firebase, il Gestore non la vede), sesso e auto scelti. Se entri con Google: indirizzo email e identificativo Google.</li>
<li><b>Posizione</b>, solo se dai il permesso. Viene arrotondata a circa 10 metri e serve a mostrare la tua auto sulla mappa agli altri utenti collegati. La tua città viene ricavata dalla posizione arrotondata.</li>
<li><b>Messaggi</b> pubblici e privati, <b>messaggi vocali</b> con il volume in decibel e la trascrizione, voti, preferiti, utenti bloccati e segnalazioni.</li>
<li><b>Dati tecnici</b>: indirizzo IP e dati del browser, trattati dai fornitori qui sotto per far funzionare il servizio. Il microfono si accende solo quando premi “Urla” o attivi le mani libere.</li>
</ul>

<h4>Perché e su che base</h4>
<ul>
<li>Far funzionare il gioco: esecuzione del servizio che chiedi (art. 6.1.b GDPR).</li>
<li>Posizione e microfono: il tuo <b>consenso</b> (art. 6.1.a). Puoi revocarlo quando vuoi dalle impostazioni del browser o entrando “senza GPS”.</li>
<li>Moderazione, sicurezza, prevenzione degli abusi e difesa in giudizio: legittimo interesse del Gestore (art. 6.1.f).</li>
<li>Richieste dell’autorità giudiziaria: obbligo di legge (art. 6.1.c).</li>
</ul>
<p>Non c’è pubblicità, profilazione o vendita di dati. Non si usano cookie di profilazione. Nel browser restano solo dati tecnici (il tuo accesso e le tue preferenze).</p>

<h4>Chi vede i tuoi dati</h4>
<p>Gli altri utenti vedono il tuo pseudonimo, l’auto, la posizione mentre sei collegato e i messaggi pubblici. I messaggi privati li vedete solo tu e il destinatario. Il destinatario può inoltrarli al Gestore con una segnalazione. I fornitori che trattano i dati per conto del Gestore sono:</p>
<ul>
<li>Google Firebase (Google Ireland Ltd.): database in Belgio e accesso agli account;</li>
<li>OpenFreeMap e OpenStreetMap (Nominatim) per la mappa e il nome della città;</li>
<li>unpkg e gstatic per i file dell’app;</li>
<li>GitHub Pages per ospitare il sito;</li>
<li>PayPal, solo se scegli di offrire un caffè.</li>
</ul>
<p>Alcuni di loro possono trasferire dati fuori dall’UE. In quel caso usano le garanzie previste dal GDPR: decisione di adeguatezza UE-USA o clausole contrattuali standard.</p>

<h4>Per quanto tempo</h4>
<ul>
<li>La posizione sulla mappa sparisce quando chiudi l’app. Se resta appesa, chiunque può cancellarla dopo un’ora.</li>
<li>Messaggi pubblici, vocali, voti e messaggi privati vengono <b>cancellati automaticamente dopo 30 giorni</b>.</li>
<li>Le segnalazioni restano fino alla loro gestione e comunque non oltre 12 mesi. I dati legati a una sospensione restano il tempo necessario a difendere un diritto o a rispondere all’autorità.</li>
<li>L’account resta finché non lo cancelli.</li>
</ul>

<h4>I tuoi diritti</h4>
<p>Puoi chiedere accesso, rettifica, cancellazione, limitazione, portabilità e opporti al trattamento (articoli 15-22 GDPR) scrivendo a ${mail}. Puoi cancellare subito account e messaggi dal profilo 👤 → “Cancella il mio account”. Puoi revocare il consenso quando vuoi. Puoi fare reclamo al Garante per la protezione dei dati personali (<a href="https://www.garanteprivacy.it" target="_blank" rel="noopener">garanteprivacy.it</a>).</p>

<h4>Minori</h4>
<p>Il servizio è vietato ai minori di 18 anni. Se scopriamo l’account di un minore, lo cancelliamo.</p>
`,
contatti: `
<h3>Contatti e segnalazioni</h3>
<p><b>Gestore</b>: ${G.nome}</p>
<p><b>Email per segnalazioni, privacy e richieste delle autorità</b>: ${mail}. È il punto di contatto unico previsto dagli articoli 11 e 12 del Digital Services Act. Si risponde in italiano o in inglese.</p>
<p><b>Per segnalare un contenuto</b>:</p>
<ul>
<li>tocca 🚩 accanto al messaggio, oppure tocca l’auto e poi 🚩 Segnala;</li>
<li>oppure scrivi all’email qui sopra. Indica lo pseudonimo, il testo, il giorno e l’ora, e spiega perché il contenuto è illecito.</li>
</ul>
<p>Un contenuto segnalato da più persone sparisce da solo. Le segnalazioni via email circostanziate o gli ordini dell’autorità vengono esaminati e, se il contenuto è illecito, viene rimosso.</p>
<p><b>Se sei in pericolo o hai ricevuto una minaccia seria</b>, rivolgiti subito alle forze dell’ordine (112) e conserva una schermata. Il Gestore conserva i dati utili e li consegna all’autorità che li richiede.</p>
`
};
})();
