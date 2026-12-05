# Converti Tutto

**Foto, audio e video nel formato che ti serve.** Tutto nel browser: i file non vengono caricati da nessuna parte. Gratis, senza limiti, senza filigrane e senza account.

👉 **Usalo subito:** https://freeshelf-it.github.io/converti-tutto/

Fa parte di [FreeShelf](https://freeshelf-it.github.io/), la raccolta di programmi gratuiti per tutti.

## Cosa fa

| Tipo | Apre | Crea |
| --- | --- | --- |
| Foto | HEIC/HEIF (iPhone), JPG, PNG, WebP, AVIF, GIF, BMP, SVG | JPG, PNG, WebP, con dimensioni ridotte e senza dati di posizione |
| Audio | MP3, M4A/AAC, WAV, OGG, OPUS (vocali di WhatsApp), FLAC | MP3, M4A, WAV, OGG |
| Video | MP4, MOV (iPhone), WebM, MKV | MP4, WebM, solo audio MP3; 1080p, 720p, 480p; versione più leggera |

Quattro "ricette" pronte: HEIC → JPG, video più leggero per WhatsApp ed email, vocale → MP3, audio estratto da un video. Più file insieme, con download singolo o in un unico ZIP.

## Privacy

La conversione avviene sul dispositivo: nessun server, nessun account, nessun cookie. Contiamo solo visite e utilizzi in forma anonima (senza dati personali) per sapere quante persone aiutiamo. Dopo la prima visita funziona anche senza connessione.

## Come funziona dentro

- **Foto:** decodifica e codifica con il browser (`createImageBitmap` e `canvas`); le foto HEIC si aprono con libheif (pacchetto [heic-to](https://github.com/hoppergee/heic-to)), caricato solo quando serve.
- **Audio e video:** [Mediabunny](https://mediabunny.dev/) legge e scrive i contenitori e usa i codec del browser (WebCodecs). L'MP3 si crea con [LAME](https://lame.sourceforge.io/); quando il browser non sa creare l'AAC (M4A, audio degli MP4) si usa l'encoder AAC di FFmpeg compilato in WebAssembly, senza componenti GPL.
- **ZIP:** [fflate](https://github.com/101arrowz/fflate).

Le librerie sono in `vendor/`, non modificate, con le loro licenze in `vendor/LICENZE.txt` (MPL 2.0, LGPL, MIT, SIL OFL 1.1). Si possono sostituire con altre versioni senza ricompilare nulla.

Quali formati si aprono e si creano dipende anche dal browser: Chrome ed Edge supportano quasi tutto; su Firefox e Safari alcuni video possono non aprirsi.

## Usarlo sul tuo sito

Copia la cartella su qualsiasi hosting statico. Non serve compilare niente.

## Licenza

Il codice di Converti Tutto è sotto licenza MIT. Le librerie in `vendor/` mantengono le loro licenze.
