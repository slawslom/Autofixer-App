# Autofixer — spokojna głowa przed trasą

## Problem Statement

Kierowca chce pamiętać o obsłudze swojego auta i szybko wiedzieć, czym zająć się w pierwszej kolejności. Sklep z częściami może pomóc zrozumieć potrzebę, zanim pokaże katalog produktów.

## Solution

Jeden dopracowany ekran mobilny: auto, najbliższa czynność, pozostałe rzeczy do ogarnięcia i „Moment dla auta” w drawerze. Dwa przykładowe auta przełączane gestem poziomym na karcie lub dotknięciem wskaźnika. Android emulator jest głównym środowiskiem demonstracji.

## User Stories

1. Jako kierowca chcę zobaczyć swoje auto i przebieg, żeby od razu rozpoznać kontekst.
2. Jako kierowca chcę zmienić auto przesunięciem karty, żeby szybko przejrzeć drugi samochód.
3. Jako kierowca chcę móc dotknąć wskaźnika auta, żeby gest nie był jedyną metodą wyboru.
4. Jako kierowca chcę zobaczyć najpilniejszą czynność, żeby wiedzieć, od czego zacząć.
5. Jako kierowca chcę widzieć terminy wynikające z danych, żeby rozumieć priorytet.
6. Jako kierowca chcę oznaczyć czynność jako wykonaną, żeby lista i podsumowanie się zaktualizowały.
7. Jako kierowca chcę cofnąć oznaczenie, żeby naprawić pomyłkę.
8. Jako kierowca chcę zachować osobny stan każdego auta podczas przełączania.
9. Jako kierowca chcę zobaczyć stan „Wszystko ogarnięte”, kiedy wykonam wszystkie czynności.
10. Jako kierowca chcę otworzyć „Moment dla auta”, żeby dostać praktyczną wskazówkę.
11. Jako kierowca chcę inną poradę przy kolejnym otwarciu, bez dwóch identycznych pod rząd.
12. Jako kierowca chcę obejrzeć lokalną ilustrację i wykres przebiegu wybranego auta bez sieci.
13. Jako kierowca chcę zamknąć drawer gestem, tłem, przyciskiem lub systemowym Wstecz.
14. Jako kierowca chcę czuć delikatne potwierdzenia najważniejszych interakcji.

## Implementation Decisions

- Expo 58, TypeScript strict, Expo Router; dane wejściowe w lokalnym JSON. Bez backendu i logowania.
- Dwa auta demonstracyjne. Bez edytora aut, przebiegu i historii. Stan wykonania czynności tylko w pamięci, reset przy ponownym uruchomieniu.
- Lokalna data odniesienia w danych demonstracyjnych zapewnia powtarzalność prezentacji. Priorytet: zaległe, zbliżające się, późniejsze; potem kolejność z danych. Terminy mogą wynikać z daty lub przebiegu.
- Po wykonaniu priorytetu kolejna niewykonana czynność zajmuje jego miejsce. Wykonane pozycje zostają dostępne do cofnięcia. Brak czynności oznacza spokojny pusty stan.
- Stan rozdzielony według identyfikatora auta i czynności. Widok wyprowadza licznik i priorytet z tego samego stanu.
- Kolory oparte na pl.autofixer.com: pomarańcz #EA580C i grafit #1B2431, ciepłe jasne tło. Przyciski z białym tekstem używają ciemniejszego pomarańczu #C2410C dla czytelności. Manrope z lokalnych plików fontu. Wszystkie liczby dynamiczne mają cyfry tabelaryczne.
- Hierarchia: znak marki, wyraźny status z liczbą pozostałych czynności, karta auta, wskaźnik wyboru, priorytet z dużym terminem, lista i wejście do drawera. Wszystkie pola dotyku co najmniej 48 × 48 punktów; SafeArea na każdej krawędzi. Treść przewijana, bez atrap zakładek i sklepu.
- Poziomy gest tylko na karcie auta; obie karty na wspólnym przesuwanym pasie, więc sąsiad jest widoczny podczas przeciągania. Zmiana wybranego auta i haptyka po zakończeniu przyciągania do pozycji. Filtr kierunku zapobiega konfliktowi z przewijaniem pionowym; brak zapętlania, opór na krańcach i powrót nieudanego gestu.
- Drawer od dołu z przyciemnionym tłem; sprężyna o umiarkowanym odbiciu. Zamknięcie po przekroczeniu dystansu albo prędkości, w przeciwnym razie powrót. Zabezpieczenie wielokrotnego otwierania/zamykania.
- Zawartość drawera: losowa porada, autorska lokalna ilustracja PNG, słupkowy wykres miesięcznych przyrostów przebiegu w SVG. Rzeczywiste znaczenie danych demonstracyjnych, bez fikcyjnego wskaźnika bezpieczeństwa.
- Wybór porady z listy pomijającej poprzednią. Obsługa jednego i zera wpisów bez zawieszenia.
- Reanimated i Gesture Handler do ruchu i gestów. Tłumiona sprężyna bez przekraczania pozycji docelowej. Jedna sekwencja pojawiania się zawartości i wzrost słupków wykresu od podstawy przy każdym otwarciu; cofnięty gest nie restartuje zawartości. Ograniczony ruch respektowany. Osobne fazy otwierania, otwarcia, przeciągania, powrotu po anulowaniu i zamykania; powtarzane kliknięcia i anulowanie gestu nie uruchamiają nakładających się zamknięć.
- Haptyka: jeden wybór przy faktycznej zmianie auta i cofnięciu, jedno otwarcie drawera, jeden delikatny sygnał po przekroczeniu progu gestu w ramach danego przeciągnięcia. Zamknięcie po tym progu nie dodaje drugiego impulsu; zamknięcie przyciskiem, tłem, Wstecz lub szybkim ruchem bez przekroczenia dystansu ma jeden impuls. Potwierdzenie wykonania czynności. Na Androidzie natywne efekty expo-haptics. Brak sprzętowej haptyki nie blokuje UI.
- Komponenty prezentacyjne, logika priorytetów i lokalny stan oddzielone; bez dodatkowego frameworka stanu i biblioteki bottom sheet.

## Testing Decisions

- Główna granica weryfikacji: zachowanie całego ekranu na Androidzie. Scenariusze: oba auta, gest i wskaźnik wyboru, wykonanie/cofnięcie, izolacja stanu, wszystko wykonane, kolejne otwarcia drawera, zamykanie wszystkimi metodami.
- Obowiązkowo lint, TypeScript i bundlowanie Androida. Brak istniejącego zestawu testów; dla tego małego prototypu bez dokładania infrastruktury testów komponentów.
- Emulator pokazuje animacje i gesty; fizyczne odczucie haptyki wymaga telefonu. Wynik weryfikacji nie może sugerować testu fizycznej haptyki na emulatorze.

## Out of Scope

Backend, konta, koszyk, katalog, zakup, edycja aut, zapis między sesjami, powiadomienia, integracje OBD, prawdziwa diagnostyka, rozbudowana nawigacja, build sklepowy.

## Further Notes

Kierunek i zakres potwierdzone w rozmowie. Po obejrzeniu działającego ekranu możliwa iteracja wizualna. Brak skonfigurowanego trackera — specyfikacja lokalna. Decyzje są łatwo odwracalne, więc nie wymagają osobnych ADR.
