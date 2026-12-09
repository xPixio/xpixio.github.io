# xPixio

Kod profilu [xpixio.github.io](https://xpixio.github.io/).

## Edycja

- `index.html` zawiera nazwę, linki, widżet Discorda i metadane podglądu.
- `css/profile.css` określa kolory, wygląd karty i panelu dźwięku oraz czas wejścia strony.
- `js/profile-effects.js` obsługuje animację nazwy, tytuł karty i film w tle.
- `js/profile-audio.js` obsługuje muzykę, narastanie głośności i zapamiętywanie suwaka w danej przeglądarce.
- `assets/` zawiera wideo, klatkę zastępczą, awatar, dekorację, kursor, ikonę strony i utwór.
- `assets/share-preview.jpg` to grafika widoczna przy udostępnianiu linku. Jej adres, rozmiar i alternatywny opis są w metadanych Open Graph w `index.html`.

Na mniejszych ekranach strona ładuje lżejsze wersje filmu i klatki zastępczej. Przycisk „Ogranicz ruch” zatrzymuje animacje, pokazuje statyczne tło i zapamiętuje wybór w przeglądarce. Strona uwzględnia też ustawienie systemowe ograniczenia ruchu.

## Publikacja

GitHub Pages publikuje pliki z gałęzi `main`. Po zmianie CSS lub JavaScriptu z numerem `?v=` w `index.html` zwiększ ten numer, żeby przeglądarki pobrały nową wersję zasobu. Po wdrożeniu sprawdź stronę na komputerze i telefonie, play/pauzę, suwak oraz trzy odnośniki.

Szablon [LittleLink](https://github.com/sethcottle/littlelink) autorstwa Setha Cottle'a jest dostępny na [licencji MIT](LICENSE.md).
