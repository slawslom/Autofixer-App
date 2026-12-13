# Autofixer

Mobilny prototyp „spokojna głowa przed trasą”. Zamiast katalogu części: własne auto, najbliższa czynność i kilka rzeczy do ogarnięcia.

## Uruchomienie

Node.js i npm, Android Emulator lub telefon z Expo Go zgodnym z Expo SDK 58.

```sh
npm ci
npx expo start
```

W terminalu Expo naciśnij `a`, aby otworzyć Androida. Jeżeli emulator nie łączy się z serwerem, uruchom `adb reverse tcp:8081 tcp:8081` i `npx expo start --localhost`.

## Krótki scenariusz prezentacji

1. Zobacz Astrę i wymianę oleju za 800 km.
2. Przesuń kartę auta w lewo: Golf ma inną historię i zaległe wycieraczki. Auto można wybrać także kropkami pod kartą.
3. Oznacz czynność jako zrobioną. Następna czynność zajmuje miejsce priorytetu, licznik maleje, a wykonanie można cofnąć na liście.
4. Wróć do Astry. Każde auto zachowuje osobny stan w bieżącej sesji.
5. Otwórz „Moment dla auta”: porada, lokalna ilustracja PNG i wykres SVG. Zamknij za nagłówek gestem w dół, krzyżykiem, tłem lub systemowym Wstecz.
6. Otwórz ponownie: porada nie powtórzy się dwa razy z rzędu.
7. Wykonaj wszystkie czynności, aby zobaczyć „Wszystko ogarnięte”.

Haptyka korzysta z expo-haptics. Fizyczne odczucie wymaga prawdziwego urządzenia; emulator wystarcza do prezentacji gestów i animacji.

## Dane i zakres

Wszystkie dane demonstracyjne są w `src/data/garage.json`. Data odniesienia jest stała, żeby demo zachowywało te same terminy niezależnie od dnia prezentacji. PNG są w `assets/`, fonty są bundlowane z zainstalowanego pakietu — aplikacja nie pobiera treści ani obrazów z sieci.

Oznaczenia wykonania są przechowywane tylko w pamięci. Ponowne uruchomienie aplikacji przywraca stan początkowy. Brak backendu, kont, zapisu, edytora aut i koszyka.

## Struktura

- `src/app`: routing i główny layout Expo Router.
- `src/features/garage`: logika priorytetów, stan garażu i niewielkie komponenty ekranu.
- `src/ui`: kolory, typografia, ikony, przyciski i haptyka.
- `docs/spec.md`: uzgodniony zakres i decyzje.
- `GLOSSARY.md`: pojęcia produktu.

## Weryfikacja

```sh
npx expo lint
npx tsc --noEmit
npx expo export --platform android
```

Autorskie ilustracje można odtworzyć skryptem `scripts/create-illustrations.ps1` w Windows PowerShell z System.Drawing. Gotowe PNG są dołączone; uruchamianie skryptu nie jest potrzebne do korzystania z aplikacji.
