# AI Orchestrator 1.3.3 per Windows x64

Avvia **AIOrchestrator.exe** da questa cartella. Modelli, librerie, SoundFont e impostazioni si trovano nella stessa directory. Per il collegamento alla DAW resta attivo il protocollo di AI Orchestrator Link. Usa una sola versione alla volta con il plugin perché le due applicazioni pubblicano la take sullo stesso canale.

## Confronto A/B

Apri con Ctrl+O uno dei dieci progetti in Compare131 e premi Play. La take A contiene la versione 1.3.0 e la B la 1.3.1. Ogni coppia usa lo stesso seed, tempo, forma e accordi. Sono esempi nuovi di 32 battute. Le differenze si sentono soprattutto dalla nona battuta. F7 passa da A a B mantenendo la posizione. F5 seleziona A, F6 seleziona B, F8 ripristina la modalità di riproduzione normale. Il menu Compare A/B permette di assegnare qualsiasi coppia di take pronte. Gli slot puntano alle take correnti e non sono copie congelate. Le assegnazioni valgono per la sessione. Le note lunghe che attraversano il cambio ripartono con un nuovo attacco. Il confronto riguarda il player standalone, mentre Link resta sincronizzato al trasporto della DAW.

Usa Salva con nome per conservare le tue varianti. Rigenerando anche la take A si userà il motore della versione in uso.

## Tempo del brano

Sotto GENERATE, a sinistra di Speed, il campo BPM mostra il tempo di base. Il genere e il sottogenere suggeriscono il valore iniziale. Trascina il numero verso l'alto o a destra per accelerare, verso il basso o a sinistra per rallentare. Digita da 60 a 180 e premi Invio oppure usa le frecce a destra per salire o scendere di 1 BPM. Tieni premuto per ripetere. Esc annulla la modifica. Il nuovo tempo si applica alle take senza riscrivere le note. Speed resta un moltiplicatore separato. Quando Link segue la DAW, il campo mostra il tempo della DAW e i comandi manuali sono disabilitati.

## Melodic Density

In tutti i generi usa la manopola in alto a sinistra. Trascinala in verticale per regolare la densità da 0 a 100%. La rotellina cambia il valore di cinque punti, oppure di un punto con Maiusc. Ctrl+clic ripristina Auto. Fuori da Electronic / House, Auto mantiene l'arrangiamento originale. Abbassa il valore per ridurre le figure melodiche generate, preservando basso, batteria, melodia importata e parti bloccate.

Per Electronic / House, Auto usa la densità del sottogenere e lascia spazio alla melodia importata. La regolazione manuale è continua da 0 a 100%. I valori sono impostazioni musicali, non percentuali esatte di note. Zero esclude il tema synth e gli arpeggi generati. Basso, batteria, accordi e parti bloccate rimangono. Cambia il valore prima di Generate o Regenerate. Il progetto memorizza la scelta. I file precedenti si aprono con Auto.

Nella generazione elettronica i cori e le risposte aggiuntive di chitarra automatici sono disattivati. Alcune parti abilitate restano in silenzio quando il profilo lo prevede. Per UK Garage parti da Auto e prova il 25% per avere qualche risposta in più. Il Deep House usa un piano elettrico FM al posto dello Square Lead.

## Anteprima MIDI

Seleziona la parte e usa Preview o doppio clic per ascoltarla dal primo evento. Stop ferma l'anteprima, Import conferma la scelta e Cancel torna al mix iniziale. La stessa finestra è disponibile per le parti guida.

## Progetti

| Menu Project | Comando |
| --- | --- |
| Open project | Ctrl+O |
| Save project | Ctrl+S |
| Save project as | Ctrl+Maiusc+S |

Il file .aio conserva le take disponibili, la take attiva, note, controller, strumenti, blocchi, marcatori, accordi, mix, impostazioni musicali e di esportazione, melodia importata, progressione personalizzata applicata e parametri per rigenerare le tracce. Il formato è specifico della 1.3. Per trasferire le parti in una DAW usa Export MIDI.

Chiudi Edit Chords dopo aver applicato gli accordi e attendi la fine della generazione o annullala prima di salvare. Alla riapertura il trasporto è fermo. La cronologia Undo, i modelli e il SoundFont restano esterni al progetto. Il suono dipende dal SoundFont selezionato nell'applicazione.

Per conservare più versioni, usa Save project as prima di rigenerare. GENERATE sostituisce le take precedenti appena la prima nuova take è pronta. Annullando prima di quel momento conservi la sessione precedente. Non è previsto il salvataggio automatico.

## MIDI

Import Melody e la sostituzione di una parte guida permettono di scegliere la traccia e il canale quando sono presenti più parti melodiche. La selezione iniziale indica la proposta automatica. Il limite è di 128 battute in 4/4. Le note ancora attive vengono chiuse al limite.

Options consente di esportare tutte le tracce, quelle udibili secondo Mute e Solo o solo le parti in Solo. Le opzioni per i marker e per la traccia accordi sono separate. La traccia accordi contiene note udibili. Disattivala se non vuoi un accompagnamento di riferimento nella DAW. Le opzioni di filtro si applicano al file completo salvato o trascinato, mentre Link continua a ricevere tutte le parti strumentali.

## Ricompilazione locale

Usa build.cmd per compilare il motore e l'app con Visual Studio 2019 Build Tools x64. Il comando build.cmd app ricompila solo l'app. Per ripetere i test dopo la compilazione esegui python fixtures.py e poi verify.cmd. I risultati si trovano in build\results.txt. La verifica crea progetti di prova nella sottocartella build. Non conservare lì i progetti personali.
