# Calle del Sol

Gra do nauki hiszpańskiego przez słuchanie i wybieranie obrazków. Odwiedź sześć miejsc w Sewilli, Madrycie i Máladze. Zbierz sześć pieczątek i poznaj 108 słów.

## Jak zagrać

Otwórz `index.html` w Chrome lub Edge. Gra zapisuje postęp w przeglądarce. Gra zawiera cztery hiszpańskie głosy wygenerowane przez AI. Dłuższe zamówienia składa z krótkich nagrań MP3. Głos systemowy służy jako rezerwa. Dźwięk i poziom trudności zmienisz przyciskiem „?”.

## GitHub Pages

W ustawieniach repozytorium wybierz **Settings → Pages → Deploy from a branch**, gałąź **main**, katalog **/(root)** i **Save**. Publikacja nie wymaga kompilacji.

## Praca lokalna

Do uruchomienia gry wystarczy przeglądarka. Opcjonalne testy i tworzenie pojedynczego pliku HTML wymagają Node.js.

```sh
node progress.test.cjs
node speech.test.cjs
node bundle.cjs
```
