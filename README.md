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
6. Otwórz ponownie: porada nie powtórzy się dwa razy z rzędu. Wykres pokazuje wartości miesięczne, a przy dużym tekście również czytelną listę danych.
7. Wykonaj wszystkie czynności, aby zobaczyć „Wszystko ogarnięte”.

## Dopracowanie interakcji

Kolory nawiązują do [strony Autofixer](https://pl.autofixer.com/): pomarańcz `#EA580C` i grafit `#1B2431`. Nagłówek korzysta z oficjalnego poziomego logo sklepu, dołączonego lokalnie. Przyciski z białym tekstem mają ciemniejszy pomarańcz dla czytelności. Status jest widoczny nad autem, a główny termin ma mocniejszą hierarchię. Liczby korzystają z `tabular-nums`, pola dotyku mają minimum 48 punktów, a układ uwzględnia SafeArea.

Pozostałe czynności i wykonane pozycje mają osobne sekcje z licznikami; niewykonana czynność ma pusty checkbox. Tekst pomocniczy ma większy rozmiar i mocniejszy kontrast. Na małym ekranie (wysokość poniżej 760 punktów) lub przy skali tekstu powyżej 130% wejście „Moment dla auta” znajduje się po liście w przewijanej treści. Na większym ekranie jest dostępne w zwartym pasku u dołu. Układ przy dużym tekście przechodzi do kolumn, bez ograniczania systemowego powiększenia.

Karuzela pokazuje sąsiednie auto już podczas przeciągania. Zmiana danych i haptyka następują po zakończeniu przyciągania do wybranej karty. Nieudany gest lub przeciągnięcie za koniec nie zmienia wyboru.

Drawer i wykres mają wspólny postęp animacji wejścia. Słupki rosną od podstawy, a cofnięcie gestu nie restartuje ich ani treści. Próg gestu jest liczony od ruchu palca, również przy przejęciu panelu w trakcie otwierania. Jeden impuls na próg; brak dodatkowego impulsu przy zamknięciu tego samego gestu, także gdy zostanie przerwany przez Wstecz.

Na emulatorze sprawdzono szybkie wielokrotne otwieranie/zamykanie, krótki gest, przekroczenie progu z cofnięciem palca, Wstecz podczas przeciągania oraz wybór i krańce karuzeli. Tymczasowe zliczanie wywołań haptyki potwierdziło brak dublowania; logowanie zostało usunięte z gotowej wersji.

Haptyka korzysta z expo-haptics. Fizyczne odczucie wymaga prawdziwego urządzenia; emulator wystarcza do prezentacji gestów i animacji.

## Dane i zakres

Wszystkie dane demonstracyjne są w `src/features/garage/data/garage.json`. Data odniesienia jest stała, żeby demo zachowywało te same terminy niezależnie od dnia prezentacji. PNG są w `assets/`, fonty są bundlowane z zainstalowanego pakietu — aplikacja nie pobiera treści ani obrazów z sieci.

Oznaczenia wykonania są przechowywane tylko w pamięci. Ponowne uruchomienie aplikacji przywraca stan początkowy. Brak backendu, kont, zapisu, edytora aut i koszyka.

## Struktura

```text
src/
  app/                      # Punkty wejścia tras Expo Router
  navigation/               # Główny layout, fonty i providery
  features/garage/
    screens/                # Ekran składający widoki i stan
    components/
      vehicle/              # Karta auta, ilustracja i gest karuzeli
      tasks/                # Priorytet i wiersz czynności
      moment/               # Drawer, wykres i ich animacje
    hooks/                  # Stan garażu w bieżącej sesji
    domain/                 # Typy, terminy, priorytety i wybór porady
    data/                   # Dane demonstracyjne i mapowanie ilustracji
  ui/
    components/             # Wspólne przyciski, ikony i logo
    iconNames.ts            # Dozwolone nazwy ikon i ich walidacja
    theme.ts                # Kolory, typografia i ustawienia sprężyny
    feedback.ts             # Haptyka
```

Widok `Nazwa.tsx` ma sąsiadujący plik `Nazwa.styles.ts` z nazwanymi stylami `StyleSheet`. Warianty wyglądu i funkcje wyliczające style zależne od SafeArea lub wymiarów również są w pliku stylów. TSX wybiera gotowy styl; animacje i gesty sterowane na wątku UI są w lokalnych hookach `use*.ts`. Geometria SVG pozostaje przy wykresie.

Nie używamy dodatkowego pakietu do stylowania. Wbudowany `StyleSheet` zapewnia typowanie, a osobne pliki pozwalają oddzielić wygląd od widoku. ESLint pilnuje braku obiektów stylów inline i wywołań `StyleSheet.create` w TSX. Nowe elementy garażu trafiają do jego katalogu; `src/ui/components` jest przeznaczony dla elementów wspólnych, bez zależności od garażu. Pliki pomocnicze pozostają poza `src/app`, żeby Router nie traktował ich jako tras.

`docs/spec.md` opisuje uzgodniony zakres i decyzje, a `GLOSSARY.md` — pojęcia produktu.

## Weryfikacja

```sh
npx expo lint
npx tsc --noEmit
npx expo export --platform android
```

Aktualne ilustracje Astry i Golfa są lokalnymi PNG wygenerowanymi przez imagegen; źródła i prompty opisuje `assets/README.md`. Skrypt `scripts/create-illustrations.ps1` odtwarza wcześniejsze, ogólne sylwetki (`car-blue.png` i `car-sand.png`), zachowane jako materiały źródłowe. Gotowe zasoby są dołączone; uruchamianie skryptu nie jest potrzebne do korzystania z aplikacji.
