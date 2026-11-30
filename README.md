# Gianni Castaldini — Versione natalizia

Sito vetrina di Gianni Castaldini, dedicato alla moda e alle collezioni uomo e donna. Questa repository contiene la **versione natalizia del sito**, riconoscibile anche dall'animazione dei fiocchi di neve.

## Pagine

- `index.html` — homepage, rassegna stampa, collezioni e anteprima dei brand
- `storia.html` — storia e valori
- `donna.html` — collezione donna
- `uomo.html` — collezione uomo
- `brands.html` — elenco dei brand
- `contatti.html` — indirizzo, mappa e modulo di contatto

## Tecnologie

Il sito è realizzato con HTML, CSS e JavaScript, senza framework o passaggi di compilazione. Gli stili si trovano in `css/style.css`, gli script condivisi in `js/main.js` e le immagini in `images/`.

## Visualizzazione in locale

Apri `index.html` nel browser oppure avvia un server locale dalla cartella del progetto:

```sh
python3 -m http.server 8000
```

Poi visita [http://localhost:8000](http://localhost:8000).

> Il modulo contatti usa Formspree: per abilitare l'invio dei messaggi, sostituisci `YOUR_FORM_ID` nell'URL presente in `js/main.js` con l'ID del modulo corretto.
