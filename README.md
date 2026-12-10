# xPixio

Kod profilu [xpixio.github.io](https://xpixio.github.io/).

## Edycja

- `index.html` zawiera nazwę, linki, widżet Discorda i metadane podglądu.
- `css/profile.css` określa kolory, wygląd karty i panelu dźwięku oraz czas wejścia strony.
- `js/profile-effects.js` obsługuje animację nazwy podczas wejścia i film w tle.
- `js/profile-audio.js` obsługuje muzykę, narastanie głośności i zapamiętywanie suwaka w danej przeglądarce.
- `js/discord-presence.js` aktualizuje status widżetu przez WebSocket Lanyard. Używa identyfikatora z linku Discorda w `index.html`.
- `assets/` zawiera wideo, klatkę zastępczą, awatar, dekorację, kursor, ikonę strony i utwór.
- `assets/share-preview.jpg` to grafika widoczna przy udostępnianiu linku. Jej adres, rozmiar i alternatywny opis są w metadanych Open Graph w `index.html`.

Na mniejszych ekranach strona ładuje lżejsze wersje filmu i klatki zastępczej. Systemowe ograniczenie ruchu przełącza stronę na statyczne tło i awatar. Utwór narasta przez 1,2 s od rozpoczęcia odtwarzania i zachowuje ostatnią głośność wybraną w przeglądarce.

Status pojawia się po dołączeniu konta z widżetu do [serwera Lanyard](https://discord.gg/lanyard). [Dokumentacja Lanyard](https://github.com/Phineas/lanyard).

## Publikacja

GitHub Pages publikuje pliki z gałęzi `main`. Przy zmianie pliku z numerem `?v=` w `index.html` zwiększ ten numer, żeby przeglądarki pobrały nową wersję. W razie problemu można opublikować commit cofający zmianę przez `git revert <commit>`.

Przed zakończeniem wdrożenia sprawdź układ na komputerze i telefonie, kolejność klawisza Tab, start i pauzę muzyki, suwak oraz cele trzech odnośników. Otwórz też publiczny podgląd grafiki Open Graph i potwierdź, że ostatnie wdrożenie Pages odpowiada commitowi z poprawką.

Szablon [LittleLink](https://github.com/sethcottle/littlelink) autorstwa Setha Cottle'a jest dostępny na [licencji MIT](LICENSE.md).
