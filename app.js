// === USTAWIENIA: wklej dane ze Supabase (Project Settings -> API) ===
const SUPABASE_URL = 'https://xbotwmirenikikfzmilh.supabase.co';
const SUPABASE_KEY = 'sb_publishable_CZMSuI07O1k4k9J6CUQJVQ_da1rHXlY';
// Konto, na które loguje PIN (utwórz je w Supabase: Authentication -> Users; hasło tego konta = Twój PIN)
const SUPABASE_EMAIL = 'filipgluch1305@gmail.com';
// ====================================================================
// ---------- Wersja aplikacji: v1.XX.XX (XX pierwsze = funkcje, XX drugie = poprawki) ----------
const APP_VERSION = 'v1.10.07';
const CHANGELOG = [
  {v: 'v1.10.07', d: '2026-12-15', items: [
    'Nadrabianie NB i NP: przy każdym dodawaniu NB (nieobecny na sprawdzianie) i NP (nieprzygotowanie), czyli w oknie „Dodaj”, w profilu ucznia, w pasku oznaczeń oraz przy seryjnym wstawianiu ocen z przyciskami +NB / +NP, program pyta: „Czy uczeń musi to nadrobić?” (Tak / Nie) i pozwala wpisać termin nadrobienia. Przy wielu uczniach naraz pyta jeden raz dla całej grupy.',
    'Odpowiedź jest zapamiętywana. NB z odpowiedzią „nie musi” nie trafia na listę „NB do uzupełnienia”. NP z odpowiedzią „musi” jest liczone jako „NP do nadrobienia” (licznik w profilu i pasku oznaczeń, lista z terminem, przeterminowane na czerwono) do czasu kliknięcia „Nadrobione”. W „Edytuj” możesz zmienić odpowiedź i termin; w historii widać stan nadrobienia.',
    'Baza danych: schema_update_v18.sql (trzy kolumny w tabeli marks). Bez niego NB/NP nadal się zapisują, ale bez informacji o nadrobieniu (program o tym powiadomi). Nic z poprzednich funkcji nie zostało usunięte.']},
  {v: 'v1.10.06', d: '2026-12-14', items: [
    'Naprawa systemu poprawiania ocen. Dotąd średnia liczyła ocenę poprawianą i poprawę razem, więc np. „1” poprawione na „4” dalej ciągnęło średnią w dół. Teraz domyślnie poprawa ZASTĘPUJE ocenę poprawianą w średniej (stara ocena zostaje w dzienniku jako „poprawiona”). W Danych i ustawieniach możesz wybrać inny sposób: „obie oceny liczą się razem” (jak dotąd) albo „liczy się wyższa z dwóch”. Unieważniona poprawa (np. po odwołaniu) przywraca ocenę poprawianą do średniej. Średnia liczona jest tak samo w statystykach, profilu ucznia i w tabeli ocen.',
    'Poprawianie oceny sprawdza teraz wpisaną ocenę (np. 2, 3+, 4-) i nie pozwala poprawić oceny unieważnionej. Opis okna pokazuje, jak poprawa wpłynie na średnią.',
    'Nowy przycisk „Poprawy seryjne” (zakładka Oceny): wybierasz pracę (np. sprawdzian), wpisujesz nowe oceny tylko uczniom, którzy poprawiali, i zapisujesz wszystkie naraz.',
    'Tabela średnich w zakładce Oceny pomija teraz oceny unieważnione (tak jak statystyki). Wybrany sposób liczenia poprawy zapisuje się w bazie (schema_update_v17.sql) albo, gdy kolumny jeszcze nie ma, na tym urządzeniu. Nic z poprzednich funkcji nie zostało usunięte.']},
  {v: 'v1.10.05', d: '2026-12-13', items: [
    'Asystent prawa przeszukuje WSZYSTKIE dokumenty: oprócz wpisanej treści czyta teksty z plików Word (.docx), OpenDocument (.odt), PDF (czytnik pdf.js pobierany przy pierwszym PDF-ie), TXT/MD/CSV, HTML i RTF. Odczytane teksty są zapamiętywane w przeglądarce, więc pliki nie są pobierane za każdym razem. Pasek „Przeszukiwane” pokazuje, które dokumenty objęto i dlaczego któryś pominięto (np. skan bez tekstu).',
    'Nowe filtry: zakres (aktualne / stan na dzień / wszystkie wersje), rodzaj aktu, konkretny dokument, sortowanie wg rangi aktu albo trafności. Gdy w aktualnych przepisach nic nie ma, asystent podpowiada trafienia w starszych wersjach.',
    'Schludniejszy wygląd wyników: podsumowanie z liczbą trafień i dokumentów (kliknięcie dokumentu zawęża wyniki), karty „Najtrafniejszy przepis” i „Z aktu najwyższej rangi”, karty dokumentów z odznakami rangi i stanu, adres § ust. pkt lit. jako wyraźna etykieta, podświetlone słowa, przycisk „Pokaż kolejne”, „Kopiuj wszystkie adresy”, historia wyszukiwań i przykłady, tryb powiększony panelu (⤢), skrót Esc.',
    'Nic z poprzednich funkcji nie zostało usunięte. Baza danych bez zmian.']},
  {v: 'v1.10.04', d: '2026-12-13', items: [
    'Mini AI w „Prawo szkoły” naprawione i ulepszone. Poprzedni model znał tylko słowa występujące w dokumentach co najmniej dwa razy i prawie nic nie znajdował. Nowy ma budowę jak fastText: słowo to suma wektorów n-gramów liter (do 194 tys. parametrów), więc rozumie odmianę, literówki i słowa, których nie ma w słowniku.',
    'Mini AI rozszerza zapytanie o synonimy (26 wbudowanych grup pojęć szkolnych, np. smartfon ≈ telefon, wagary ≈ nieobecność, bójka ≈ przemoc) oraz o słowa bliskie wg modelu, a dodatkowo liczy podobieństwo znaczeniowe całych zdań. Wynik z AI pokazuje procent dopasowania i powód („smartfon ≈ telefonu”). Pojęcia bliskie znaczeniowo są podpowiadane jako przyciski.',
    'Trening dopasowuje liczbę epok do ilości tekstu, zapamiętuje model lokalnie i uczy się od nowa po zmianie dokumentów. Nic z poprzednich funkcji nie zostało usunięte. Baza danych bez zmian.']},
  {v: 'v1.10.03', d: '2026-12-12', items: [
    'Seryjne wstawianie ocen: przy każdym uczniu przyciski „+NB” i „+NP” (w trybie „ta sama ocena” i „osobno”). Zaznaczony uczeń dostaje NB (nieobecny na pracy) albo NP (nieprzygotowanie) zamiast oceny, reszta dostaje oceny. Przycisk „NB dla nieobecnych dziś” zaznacza NB wszystkim nieobecnym jednym kliknięciem. NB i NP trafiają do Aktywności i oznaczeń (nie są ocenami, nie wchodzą do średniej).',
    'Naprawa „Prawo szkoły” (Alt+P): wyszukiwarka znów bierze ostatnią wersję dokumentu, gdy żadna nie jest jeszcze „obowiązująca” (nowa wersja szukała tylko obowiązujących, więc często nic nie znajdowała). Teksty z plików Word (.docx) dołączonych do wersji są odczytywane i przeszukiwane (także przez mini AI). Panel pokazuje, ile dokumentów i akapitów przeszukano oraz które nie mają tekstu (np. PDF), a błędy wyszukiwania są pokazywane zamiast ciszy.',
    'Nic z poprzednich funkcji nie zostało usunięte. Baza danych bez zmian.']},
  {v: 'v1.10.02', d: '2026-12-11', items: [
    'Asystent prawa działa jak dotąd (słowa, fraza, adres § ust. pkt lit.), a dodatkowo ma „mini AI”: mały model neuronowy (do 192 000 parametrów) napisany w kodzie aplikacji. Trenuje się w przeglądarce na Twoich dokumentach i zapamiętuje wagi lokalnie. Znajduje przepisy po znaczeniu (np. „komórka” ≈ „telefon”), oznacza je znaczkiem AI i podpowiada pojęcia bliskie znaczeniowo. Można je wyłączyć w panelu; nic nie jest wysyłane w internet.',
    'Podgląd plików Word (.docx) przy wersjach dokumentów: przycisk „Podgląd Word” pokazuje tekst z numeracją (1., a), tabelami i pogrubieniami oraz pozwala skopiować tekst. Starszy format .doc: otwórz plik lub zapisz jako .docx.',
    'Nic z poprzednich funkcji nie zostało usunięte. Baza danych bez zmian.']},
  {v: 'v1.10.01', d: '2026-12-10', items: [
    'Naprawa wielkości interfejsu na komputerze: wyłączone automatyczne powiększanie (zoom) na dużych monitorach i rosnąca czcionka. Wygląd na komputerze jest taki jak przed v1.06 (czcionka 15 px). Dopasowanie do telefonu i tabletu (układ, dotykowe przyciski, wcięcia ekranu) zostaje bez zmian.']},
  {v: 'v1.10.00', d: '2026-12-10', items: [
    'Układ wszystkich dokumentów: paragraf (§), ustęp (1.), punkt (1)), podpunkt / litera (a)). Tekst jest wcięty według poziomów, a każdy akapit ma adres, np. „§ 12 ust. 2 pkt 3 lit. a” (przełącznik „Pokaż adresy”).',
    'Nowy rodzaj aktu: „rozporządzenie dyrektora szkoły” (niższe niż statut). Hierarchia: 1 statut, 2 rozporządzenie dyrektora, 3 regulaminy i uchwały, 4 procedury i inne. Rodzaj „zarządzenie dyrektora” zostaje dla starszych dokumentów.',
    'Limit plików dokumentów zwiększony z 3 MB do 4 MB.',
    'Asystent prawa szkoły (Alt+P): stały panel na każdym ekranie, także nad oknami rozpraw w Sądzie Szkolnym. Lokalna wyszukiwarka (bez sztucznej inteligencji, bez wysyłania danych): słowa z odmianą, fraza w cudzysłowie, adres „§ 12 ust. 2”. Pokazuje, w których dokumentach fraza występuje, z adresem i kontekstem, oraz wstawia podstawę prawną do aktywnego pola. Zakresy: obowiązujące, stan na wybrany dzień, wszystkie wersje.',
    'Podpowiedzi podstawy prawnej przy karach zawierają teraz adresy z ustępami, punktami i literami. Opis hierarchii i działania nowelizacji w zakładce Dokumenty.',
    'Baza danych: bez zmian (nie trzeba uruchamiać nowego SQL). Nic z poprzednich funkcji nie zostało usunięte.']},
  {v: 'v1.09.00', d: '2026-12-09', items: [
    'Nowy moduł „Dokumenty”: statut szkoły, regulaminy, zarządzenia dyrektora i inne prawo wewnętrzne. Treść jako pełny tekst (z nagłówkami „§”, „Art.”, „Rozdział”, spisem treści i wyszukiwaniem) oraz jako dołączony plik (PDF, Word itp., do 3 MB). Drukowanie, pobieranie tekstu i plików.',
    'Nowelizacje jako pełne wersje tekstu: Tekst pierwotny, Nowelizacja nr 1, 2 itd. Przy nowelizacji system kopiuje poprzedni tekst do edycji i pokazuje podgląd zmian. Wersje mają status (projekt, przyjęta, uchylona), datę przyjęcia i datę wejścia w życie, a system sam wylicza stan: obowiązuje, zapowiedziana, historyczna.',
    'Porównanie dowolnych dwóch wersji: dodane, usunięte i zmienione akapity (zmiany słowo po słowie), z liczbą zmian. Przyciski „Wprowadź w życie” i „Uchyl dokument”, usuwanie z możliwością przywrócenia tekstu z Historii i kosza.',
    'Opcjonalna podstawa prawna przy karach administracyjnych i wpisach dyscyplinarnych: podpowiedzi paragrafów z obowiązujących dokumentów (nie jest wymagana).',
    'Wymaga uruchomienia schema_update_v16.sql. Nic z poprzednich funkcji nie zostało usunięte.',
  ]},
  {v: 'v1.08.00', d: '2026-12-09', items: [
    'Kary administracyjne: 14 nowych rodzajów (łącznie 39, od 1 najłagodniejszej do 39 najsurowszej): m.in. upomnienie ustne wychowawcy, przeprosiny ustne, kontrakt behawioralny, warsztaty profilaktyczne, rozmowa z wychowawcą i rodzicem, dyżur na przerwach, praca w bibliotece lub świetlicy, zakaz sali gier / boiska / świetlicy, zakaz zajęć dodatkowych, zakaz zabawy szkolnej, obecność rodzica na lekcjach, własnoręczna naprawa lub odkupienie mienia, wniosek o obniżenie oceny z zachowania i areszt weekendowy / wielodniowy (też usprawiedliwia nieobecności jak zwykły areszt).',
    'Nowy moduł „Nagrody i motywacja”: 15 nagród od najmniejszej do największej, kupony z przyciskiem „Wykorzystano”, punkty z plusów i z nagród, automatyczne odznaki (pełna frekwencja w miesiącu, seria 10 dni, brak uwag), podpowiedzi nagród po osiągnięciu progu plusów, sekcja w profilu ucznia i na osi czasu, szybkie dodawanie. Wymaga uruchomienia schema_update_v15.sql.',
    'Ostrzeżenie o nieobecności obejmuje też nagrody.',
    'Poprawki: masowe usprawiedliwianie nie obejmuje już uczniów ukrytych filtrem klasy, a pasek „nieobecny dziś” nie pokazuje się przy wiadomościach (które nie są blokowane).',
    'Nic z poprzednich funkcji nie zostało usunięte.',
  ]},
  {v: 'v1.07.00', d: '2026-12-09', items: [
    'Masowe usprawiedliwianie nieobecności (np. choroba): przycisk „Usprawiedliw masowo” w zakładce Frekwencja i w szybkim dodawaniu. Wybierasz uczniów (jednego, kilku albo całe klasy), zakres dat i powód (choroba, wizyta u lekarza, sprawa rodzinna, wydarzenie losowe, inny). Przed zapisem widać, ile nieobecności zostanie usprawiedliwionych.',
    'Zmieniane są tylko wpisy „nieobecny”, a dotychczasowe uwagi zostają (dopisuje się powód). Każda zmiana trafia do historii.',
    'Nic z poprzednich funkcji nie zostało usunięte.',
  ]},
  {v: 'v1.06.00', d: '2026-12-08', items: [
    'Kary administracyjne: lista rodzajów jest posortowana od 1 (najłagodniejsza: rozmowa z wychowawcą) do 25 (najsurowsza: areszt). Pozycja „inna kara” została usunięta z listy wyboru (stare wpisy z tą karą nadal się wyświetlają i można je edytować).',
    'Sąd Szkolny: przy złagodzeniu kary administracyjnej najwyższą możliwą karą jest ta sama kara w pomniejszonym wymiarze (mniejsza kwota, mniej godzin albo krótszy okres). Nie da się wybrać kary surowszej niż zaskarżona, a lista pokazuje tylko kary równe lub łagodniejsze.',
    'Ostrzeżenie o nieobecności: przy dodawaniu kary, dyscypliny, oceny, uwagi, pochwały, plusa, minusa, NP, poprawy oceny i wymiany plusów na ocenę system pokazuje czerwony pasek w formularzu, oznacza ucznia „NIEOBECNY DZIŚ” na listach, pyta o potwierdzenie przed zapisem i wyświetla powiadomienie po zapisie.',
    'Nowy przycisk „Usprawiedliw” przy nieobecnościach (tabela Frekwencja, widok dnia i profil ucznia). Zmiana jest zapisywana w historii.',
    'Automatyczne skalowanie ekranu do urządzenia (telefon, tablet, laptop, komputer, duży monitor): płynne rozmiary, obsługa wcięć ekranu (notch), dotykowe przyciski, modale dopasowane do wysokości ekranu i skalowanie na bardzo dużych monitorach.',
    'Nic z poprzednich funkcji nie zostało usunięte.',
  ]},
  {v: 'v1.05.00', d: '2026-12-08', items: [
    'Ocenianie: plusy (+) i minusy (-) za aktywność z DOBROWOLNĄ wymianą: 3 plusy na ocenę 5, 5 plusów na ocenę 6, 3 minusy na ocenę 1. Nic nie wymienia się automatycznie. Plusy i minusy liczą się osobno i nie kompensują się.',
    'Wymiana jest atomowa (jedna transakcja w bazie): oznaczenia zostają zużyte i ocena trafia do dziennika (z oznaczeniem „z aktywności”, datą i źródłem), albo nic się nie zmienia. Cofnięcie wymiany przywraca oznaczenia i usuwa ocenę, a historia zostaje.',
    'NB (nieobecny na sprawdzianie) z możliwością uzupełnienia oceny po napisaniu zaległej pracy (NB zostaje w historii) oraz NP (nieprzygotowanie). Ani NB, ani NP, plusy i minusy nie są ocenami i nie wchodzą do średniej.',
    'Nowa zakładka „Aktywność i oznaczenia”: szybkie + i −, wymiana, NB, NP, historie. Pasek oznaczeń w Ocenach, sekcja w profilu ucznia, statystyki, karta ucznia i oś czasu.',
    'Cofanie, edycja i usuwanie oznaczeń z pełną historią. Wymagana aktualizacja bazy: schema_update_v14.sql.'
  ]},
  {v: 'v1.04.00', d: '2026-12-08', items: [
    'Frekwencja: trzy nowe statusy: „zwolniony” (cała lekcja lub dzień), „zwolniony z części lekcji” i „wycieczka”. Dotychczasowe statusy działają bez zmian.',
    'Zwolnienie z części lekcji: wskazanie lekcji, godzin trwania lekcji (z planu lub dzwonków), godzin zwolnienia, automatyczne liczenie czasu zwolnienia i czasu obecności, powód. Zwolnienie z początku, środka lub końca lekcji. Uczeń nie jest wtedy nieobecny.',
    'Statystyki: zwolnienia i wycieczki nie są nieobecnością i nie obniżają frekwencji, zwolnienie częściowe liczy się proporcjonalnie (tylko czas obecności). Osobno czas zwolnień i czas obecności.',
    'Nowe statusy w seryjnym wstawianiu (z zakresem lekcji i godzinami), w nowym widoku dnia, w historii frekwencji, statystykach, karcie i profilu ucznia, na osi czasu i na wydruku.',
    'Wymagana aktualizacja bazy: schema_update_v13.sql.'
  ]},
  {v: 'v1.03.00', d: '2026-12-08', items: [
    'Plan lekcji: nauczyciel oraz godziny rozpoczęcia i zakończenia przy każdej lekcji, plus „Dzwonki” (domyślne godziny według numeru lekcji, podpowiadane w formularzach).',
    'Zajęcia jednorazowe i wydarzenia specjalne (np. wigilia klasowa): własna nazwa, data, godziny, nauczyciel/opiekun, sala/miejsce i notatka. Widoczne tylko w wybranym dniu, bez tworzenia stałego przedmiotu.',
    'Jednorazowe zajęcia mogą wejść zamiast zwykłej lekcji (jednej lub kilku) albo dodatkowo. Plan stały i kolejne tygodnie pozostają nietknięte: zwykła lekcja tylko w ten dzień jest oznaczona jako zastąpiona.',
    'Nowy widok „Dzień” w planie (przeglądanie dowolnej daty), czytelne kolory: lekcje regularne, zajęcia jednorazowe, wydarzenia specjalne, legenda. Zajęcia jednorazowe są też na pulpicie i w kalendarzu.',
    'Osobna zakładka „Zajęcia jednorazowe”: edycja i usuwanie niezależnie od planu stałego. Zmiana planu stałego nie usuwa zajęć jednorazowych i odwrotnie.',
    'Wymagana aktualizacja bazy: schema_update_v12.sql.'
  ]},
  {v: 'v1.02.00', d: '2026-12-07', items: [
    'Sąd Szkolny: jedno pismo odwoławcze może zawierać wiele pozycji (oceny 1 i 1+, uwagi, kary dyscyplinarne, kary administracyjne). Każda pozycja ma własne uzasadnienie, argumenty, dowody, świadków i OSOBNY wyrok.',
    'Odwołania od ocen 1 i 1+: tylko wtedy, gdy nie ma już możliwości poprawy. Po poprawie (nadal 1 lub 1+) odwołanie nie przysługuje. Uwzględnione odwołanie unieważnia ocenę (nie liczy się do średniej), opcjonalnie wpisuje nową.',
    'Świadkowie: zgłaszający się sam (obowiązek mówienia prawdy, kara zawieszenia do 3 dni za świadome kłamstwo) i wskazany przez sąd (może odmówić, bez konsekwencji). Pytania, odpowiedzi, zeznania, wyjaśnienia ucznia, stanowisko osoby, której decyzję zaskarżono.',
    'Dowody dodawane osobno do każdej pozycji (dokumenty, zdjęcia, wiadomości, linki, pliki do 1,5 MB), tłumacz z zachowaniem oryginału obok tłumaczenia.',
    'Wyrok w każdej pozycji jest OSTATECZNY: nie można go cofnąć, edytować ani ponownie zaskarżyć (dodatkowo blokada w bazie danych). Wydruk pisma i wyroków (PDF).',
    'Stare odwołania z v1.01.00 działają bez zmian. Wymagana aktualizacja bazy: schema_update_v11.sql.'
  ]},
  {v: 'v1.01.00', d: '2026-12-07', items: [
    'Nowy moduł Sąd Szkolny: odwołania od kar administracyjnych, uwag, upomnień i nagan (wychowawcy i dyrektora), zawieszeń i wyrzuceń. Odwołanie wnosisz w imieniu ucznia, a jako sędzia umarzasz, łagodzisz albo nic nie zmieniasz. Wyrok można wydrukować i cofnąć.',
    'Plan lekcji: widok tygodniowy, w którym każdy tydzień może być inny (własny plan tygodnia, kopiowanie planu na kolejne tygodnie, tygodnie A/B). Plan domyślny jest wzorcem.',
    'Zastępstwa i odwołania: szybkie odwoływanie lekcji i zastępstwa na cały okres (np. przerwa świąteczna lub wielkanocna), z możliwością anulowania.',
    'Tematy lekcji: grupowanie klasa → przedmiot, numer kolejny tematu, filtr przedmiotu i brakujących tematów, wpisywanie tematów z planu dnia.',
    'Szybsze wprowadzanie danych: przycisk „Dodaj” (skrót Alt+N), „Dodaj i następny”, „Kopiuj” wpis, zapamiętywanie ostatniej klasy i przedmiotu, zwijanie grup w tabelach.',
    'Numer wersji aplikacji widoczny w menu, na ekranie PIN i w ustawieniach.'
  ]}
];
let sb = null, sbErr = '';
try { sb = supabase.createClient(SUPABASE_URL, SUPABASE_KEY); } catch (e) { sbErr = 'Nie można połączyć z Supabase: ' + e.message + '. Sprawdź SUPABASE_URL i SUPABASE_KEY oraz połączenie z internetem.'; }
// ---------- Ikony, opisy zakładek, plakietki statusów ----------
const ICONS = {
 start:'M3 11l9-8 9 8M5 10v10h14V10', calendar:'M3 5h18v16H3zM3 10h18M8 3v4M16 3v4', stats:'M4 20V10M10 20V4M16 20v-7M22 20H2',
 grades:'M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z', attendance:'M5 12l4 4 10-10M3 20h18',
 lessons:'M4 19V5a2 2 0 012-2h13v16H6a2 2 0 00-2 2zM8 7h7M8 11h7', changes:'M7 7h12l-3-3M17 17H5l3 3',
 timetable:'M12 21a9 9 0 100-18 9 9 0 000 18zM12 7v5l3 2', notes:'M5 3h14v18H5zM9 8h6M9 12h6M9 16h4',
 discipline:'M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6zM9 12l2 2 4-4', penalties:'M12 21a9 9 0 100-18 9 9 0 000 18zM9 12h6M12 8v8',
 events:'M5 4h14v17l-7-4-7 4zM9 9h6', students:'M16 19v-1a4 4 0 00-4-4H8a4 4 0 00-4 4v1M10 11a3 3 0 100-6 3 3 0 000 6zM20 19v-1a3 3 0 00-2-2.8M16 5.2a3 3 0 010 5.6',
 classes:'M3 10l9-5 9 5-9 5zM7 12.5V17c0 1 2.5 2 5 2s5-1 5-2v-4.5', subjects:'M4 19V5a2 2 0 012-2h13v16H6a2 2 0 00-2 2z', templates:'M4 5h16v11H9l-5 4z',
 grade_categories:'M3 12V4h8l10 10-8 8zM7.5 8h.01', history:'M3 12a9 9 0 109-9 9 9 0 00-6.5 2.8L3 8M3 3v5h5M12 7v5l3 2', settings:'M4 7h10M18 7h2M4 17h2M10 17h10M14 5v4M6 15v4',
 search:'M11 19a8 8 0 100-16 8 8 0 000 16zM21 21l-4.3-4.3', moon:'M21 13A9 9 0 1111 3a7 7 0 0010 10z', lock:'M6 11h12v10H6zM8 11V8a4 4 0 018 0v3',
 key:'M14 10a4 4 0 10-3.9 4L14 18h3v3h3v-3l-5-5M7 10h.01', menu:'M4 6h16M4 12h16M4 18h16', x:'M6 6l12 12M18 6L6 18', plus:'M12 5v14M5 12h14',
 book:'M4 19V5a2 2 0 012-2h13v16H6a2 2 0 00-2 2zM8 7h7M8 11h7',
 alert:'M12 9v4M12 17h.01M10.3 3.9L2.4 18a2 2 0 001.7 3h15.8a2 2 0 001.7-3L13.7 3.9a2 2 0 00-3.4 0z',
  court:'M12 3v18M6 21h12M5 7h14M5 7l-3 7a3 3 0 006 0zM19 7l-3 7a3 3 0 006 0z', copy:'M8 8h12v12H8zM4 16V4h12', info:'M12 21a9 9 0 100-18 9 9 0 000 18zM12 11v6M12 7.5h.01', bolt:'M13 2L4 14h7l-1 8 9-12h-7z'
};
const ic = (n, s = 18) => `<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="${ICONS[n] || ''}"/></svg>`;
const GROUPS = [['Przegląd',['start','calendar','stats']],['Dziennik',['grades','attendance','lessons','changes','timetable','notes']],['Dyscyplina i kary',['discipline','penalties']],['Nagrody i motywacja',['rewards']],['Sąd Szkolny',['court']],['Organizacja',['events','students','classes','subjects','templates']],['System',['grade_categories','history','settings']]];
const PT = {
 start:['Pulpit','Najważniejsze sprawy na dziś i najbliższe dni'], calendar:['Kalendarz','Lekcje, wydarzenia i terminy kar w widoku miesiąca'], stats:['Statystyki','Średnie, frekwencja, dyscyplina i karty uczniów'],
 grades:['Oceny','Oceny cząstkowe, semestralne i końcowe z wagami i poprawami'], attendance:['Frekwencja','Obecności, nieobecności i spóźnienia. Można wpisać całą klasę naraz'], lessons:['Tematy lekcji','Tematy pogrupowane według klas i przedmiotów, z numerem tematu. Tematy można wpisać też z planu dnia'],
 changes:['Zastępstwa i odwołania','Lekcje odwołane i prowadzone w zastępstwie. Przycisk „Odwołania / zastępstwa na okres” załatwia np. całą przerwę świąteczną'], timetable:['Plan lekcji','Widok tygodniowy (każdy tydzień może mieć inny plan) oraz plan domyślny. Kliknij komórkę, aby dodać, edytować, odwołać lub usunąć lekcję'], notes:['Uwagi i wiadomości','Uwagi, pochwały i wiadomości dotyczące uczniów'],
 discipline:['Dyscyplina','Upomnienia, nagany, zawieszenia i automatyczne przeliczniki'], penalties:['Kary administracyjne','Grzywny, kary finansowe, prace, areszt i terminy wykonania'],
 events:['Terminarz','Odpowiedzi ustne, sprawdziany, prace klasowe, egzaminy, wycieczki i wydarzenia'], students:['Uczniowie','Lista uczniów w klasach'], classes:['Klasy','Zarządzanie klasami'], subjects:['Przedmioty','Zarządzanie przedmiotami'],
 templates:['Szablony uwag','Gotowe teksty uwag i pochwał'], grade_categories:['Kategorie ocen','Kategorie ocen i przypisane im wagi'], history:['Historia i kosz','Przywracaj usunięte wpisy i cofaj zmiany'], settings:['Ustawienia','Rok szkolny, limity, kopia zapasowa i bezpieczeństwo'],
 court:['Sąd Szkolny','Odwołania od kar, uwag, upomnień, nagan, zawieszeń i wyrzuceń. Ty jesteś sędzią']
};
const BDM = {'obecny':'ok','wykonana':'ok','odbyta':'ok','pochwała':'ok','nieobecny':'er','odwołana':'er','wyrzucony':'er','wyrzucenie ze szkoły':'er','bezterminowo':'er','spóźniony':'wa','w trakcie':'wa','nałożona':'wa','aktywne':'wa','uwaga':'wa','zastępstwo':'wa','zawieszenie':'wa','usprawiedliwiony':'in','wiadomość':'in','umorzona':'mu','zakończone':'mu','odpowiedź ustna':'in','kartkówka':'in','sprawdzian':'wa','praca klasowa':'wa','egzamin semestralny':'er','egzamin końcowy':'er','wycieczka':'ok','zebranie':'mu','wydarzenie':'mu','umorzone':'mu','złożone':'wa','w rozpatrywaniu':'in','rozpatrzone':'ok','wycofane':'mu','umorzono':'ok','złagodzono':'in','utrzymano w mocy':'mu','odwołanie w toku':'wa','odwołanie wycofane':'mu'};
function fmt(v) {
  const s = String(v ?? ''), k = BDM[s] || (/po terminie/.test(s) ? 'er' : /^wykonana/.test(s) ? 'ok' : /^przeliczone/.test(s) ? 'mu' : /^trwa do/.test(s) ? 'wa' : /^wpis z/.test(s) ? 'in' : /^po odwołaniu: umorzono/.test(s) ? 'ok' : /^po odwołaniu: złagodzono/.test(s) ? 'in' : /^po odwołaniu: utrzymano/.test(s) ? 'mu' : '');
  return k ? `<span class="bd ${k}">${esc(s)}</span>` : esc(s);
}
const STAT = ['obecny','nieobecny','spóźniony','usprawiedliwiony','zwolniony','zwolniony z części lekcji','wycieczka'];
const DAYS = ['1|Poniedziałek','2|Wtorek','3|Środa','4|Czwartek','5|Piątek'];
const LS = ['odbyta','odwołana','zastępstwo'];
const GK = ['cząstkowa','semestralna','końcowa'];
const EK = ['odpowiedź ustna','sprawdzian','kartkówka','praca klasowa','egzamin semestralny','egzamin końcowy','wycieczka','zebranie','wydarzenie'];
const ASSESS = ['odpowiedź ustna','sprawdzian','kartkówka','praca klasowa','egzamin semestralny','egzamin końcowy'];
const NOCOUNT = ['zawieszenie','wyrzucenie ze szkoły'];
const NK = ['uwaga','pochwała','wiadomość'];
const DK = ['upomnienie wychowawcy','nagana wychowawcy','upomnienie dyrektora','nagana dyrektora','zawieszenie','wyrzucenie ze szkoły'];
// kary administracyjne
const PK = [   // od 1 (najłagodniejsza) do 39 (najsurowsza: areszt weekendowy / wielodniowy)
  'upomnienie ustne wychowawcy','rozmowa z wychowawcą','przeprosiny ustne wobec poszkodowanego','pisemne przeprosiny','rozmowa z pedagogiem','pisemne wyjaśnienie','rozmowa z dyrektorem',
  'kontrakt behawioralny','obowiązkowe warsztaty / zajęcia profilaktyczne','list do rodziców','rozmowa z wychowawcą i rodzicem','wezwanie rodziców',
  'zmiana miejsca w klasie','dyżur na przerwach','odebranie telefonu na czas lekcji','zakaz korzystania z telefonu','zakaz korzystania z sali gier / boiska / świetlicy',
  'dodatkowa praca domowa','dodatkowe zadanie / referat','zajęcia wyrównawcze (obowiązkowe)','szlaban (zakaz wyjść na przerwach)',
  'praca porządkowa (sprzątanie)','praca w bibliotece lub świetlicy','praca na rzecz szkoły','praca społeczna',
  'zakaz zajęć dodatkowych','zakaz reprezentowania szkoły','zakaz udziału w zabawie szkolnej (dyskoteka lub bal)','zakaz udziału w wydarzeniu','obecność rodzica na lekcjach (okres próbny)','zakaz udziału w wycieczce',
  'opłata za zgubiony sprzęt lub podręcznik','własnoręczna naprawa lub odkupienie zniszczonego mienia','odszkodowanie za zniszczone mienie','kara finansowa','grzywna',
  'wniosek o obniżenie oceny z zachowania','areszt','areszt weekendowy / wielodniowy'];
// dawna pozycja „inna kara” nie jest już oferowana, ale stare wpisy z nią nadal się poprawnie wyświetlają
const PK_LEGACY = ['inna kara'];
if (PK.some(k => k.includes(','))) console.error('Rodzaje kar nie mogą zawierać przecinków (lista rozwijana).');
const pkRank = k => PK.indexOf(k);   // -1 = rodzaj spoza listy (dawna „inna kara”)
const pkLabel = k => pkRank(k) >= 0 ? (pkRank(k) + 1) + '. ' + k + (pkRank(k) === 0 ? ' (najłagodniejsza)' : pkRank(k) === PK.length - 1 ? ' (najsurowsza)' : '') : k + ' (dawna, nieoferowana)';
// kary dostępne po złagodzeniu: ta sama kara (w pomniejszonym wymiarze) i wszystkie łagodniejsze, nigdy surowsza
const pkMitOpts = k => pkRank(k) >= 0 ? PK.slice(0, pkRank(k) + 1) : [k, ...PK];
const pkOpts = (sel, list) => (list || PK).map(k => `<option value="${esc(k)}"${k === sel ? ' selected' : ''}>${esc(pkLabel(k))}</option>`).join('');
/* ---------- Nagrody (od 1 najmniejszej do największej) ---------- */
const RK = [
  'pochwała ustna wychowawcy','pochwała na forum klasy','odznaka: pomocny kolega','odznaka: poprawa oceny o 2 stopnie','list pochwalny do rodziców','dyplom uznania',
  'dzień bez pracy domowej (kupon)','wybór miejsca w klasie na tydzień (kupon)','wybór muzyki lub gry na lekcji wychowawczej (kupon)',
  'nagroda rzeczowa (książka lub przybory)','wyróżnienie na apelu','uczeń tygodnia (tablica szkolna)','wniosek o podwyższenie oceny z zachowania','nagroda dyrektora','stypendium za wyniki lub zachowanie'];
const RK_COUPON = ['dzień bez pracy domowej (kupon)','wybór miejsca w klasie na tydzień (kupon)','wybór muzyki lub gry na lekcji wychowawczej (kupon)'];
const RS = ['przyznana','wykorzystana','anulowana'];
// progi: po ilu zdobytych plusach system podpowiada nagrodę (można zmienić liczby i nazwy z listy RK)
const RW_STEPS = [[10,'pochwała ustna wychowawcy'],[20,'dyplom uznania'],[30,'dzień bez pracy domowej (kupon)'],[50,'nagroda rzeczowa (książka lub przybory)']];
const rkRank = k => RK.indexOf(k);
const rkLabel = k => rkRank(k) >= 0 ? (rkRank(k) + 1) + '. ' + k + (rkRank(k) === 0 ? ' (najmniejsza)' : rkRank(k) === RK.length - 1 ? ' (największa)' : '') : k;
Object.assign(BDM, {'przyznana': 'ok', 'wykorzystana': 'in', 'anulowana': 'mu'});
ICONS.rewards = 'M12 2l3 7 7 .6-5.3 4.8 1.7 7.1L12 17.8 5.6 21.5l1.7-7.1L2 9.6 9 9z';
Object.assign(PT, {rewards: ['Nagrody i motywacja', 'Nagrody od najmniejszej do największej, kupony, punkty z plusów, odznaki i podpowiedzi progów. Wymaga schema_update_v15.sql']});
if (RK.some(k => k.includes(','))) console.error('Nazwy nagród nie mogą zawierać przecinków (lista rozwijana).');
const MONEY = ['grzywna','kara finansowa','odszkodowanie za zniszczone mienie','opłata za zgubiony sprzęt lub podręcznik'];
// kary z czasem w godzinach oraz kary z okresem obowiązywania (od–do)
const HOURS_K = ['areszt','praca na rzecz szkoły','praca porządkowa (sprzątanie)','praca społeczna','zajęcia wyrównawcze (obowiązkowe)'];
const PERIOD_K = ['areszt','zakaz udziału w wydarzeniu','zakaz udziału w wycieczce','zakaz reprezentowania szkoły','zakaz korzystania z telefonu','odebranie telefonu na czas lekcji','szlaban (zakaz wyjść na przerwach)','zmiana miejsca w klasie'];
const ARREST_K = ['areszt', 'areszt weekendowy / wielodniowy'];
HOURS_K.push('areszt weekendowy / wielodniowy', 'dyżur na przerwach', 'praca w bibliotece lub świetlicy', 'obowiązkowe warsztaty / zajęcia profilaktyczne');
PERIOD_K.push('areszt weekendowy / wielodniowy', 'kontrakt behawioralny', 'dyżur na przerwach', 'zakaz korzystania z sali gier / boiska / świetlicy', 'zakaz zajęć dodatkowych', 'zakaz udziału w zabawie szkolnej (dyskoteka lub bal)', 'obecność rodzica na lekcjach (okres próbny)');
const PS = ['nałożona','w trakcie','wykonana','umorzona'];
// Sąd Szkolny
const ASTAT = ['złożone','w rozpatrywaniu','rozpatrzone','wycofane'];
const ADEC = ['umorzono','złagodzono','utrzymano w mocy'];
const FILER = ['uczeń','rodzic / opiekun prawny','wychowawca','inna osoba'];
const REQK = ['umorzenie','złagodzenie'];
// o jaki stopień można złagodzić dany wpis dyscyplinarny
const LIGHTER = {'wyrzucenie ze szkoły':['zawieszenie','nagana dyrektora','upomnienie dyrektora'],'zawieszenie':['skrócenie','nagana dyrektora','upomnienie dyrektora'],'nagana dyrektora':['upomnienie dyrektora','nagana wychowawcy','upomnienie wychowawcy'],'upomnienie dyrektora':['nagana wychowawcy','upomnienie wychowawcy'],'nagana wychowawcy':['upomnienie wychowawcy'],'upomnienie wychowawcy':[]};
// przeliczniki dyscyplinarne: [rodzaj źródłowy, ile sztuk, rodzaj docelowy]
const RULES = [['upomnienie wychowawcy',3,'nagana wychowawcy'],['nagana wychowawcy',2,'upomnienie dyrektora'],['upomnienie dyrektora',2,'nagana dyrektora']];
const DABB = {'upomnienie wychowawcy':'up. wych.','nagana wychowawcy':'nag. wych.','upomnienie dyrektora':'up. dyr.','nagana dyrektora':'nag. dyr.'};
const MN = ['Styczeń','Luty','Marzec','Kwiecień','Maj','Czerwiec','Lipiec','Sierpień','Wrzesień','Październik','Listopad','Grudzień'];
// pola: [kolumna, etykieta, typ, domyślnie]; typ: text|number|fnum (liczba dziesiętna, opcjonalna)|date|odate (data opcjonalna)|check|ref:tabela|oref:tabela (opcjonalna)|sel:a,b,c ; x = kolumny tylko do podglądu
const poprawa = r => {
  if (r.correction_of) { const o = D.grades.find(x => x.id === r.correction_of); return 'poprawa oceny ' + (o ? o.value : '?'); }
  const c = D.grades.find(x => x.correction_of === r.id);
  if (c) return 'poprawiona (' + c.value + ')' + (c.annulled ? ', poprawa unieważniona' : {replace: ', nie liczy się do średniej', both: '', best: ', liczy się wyższa'}[corrMode()]);
  return r.can_correct ? 'można poprawić' : '';
};
const discSt = r => {
  if (r.annulled) return 'umorzone';
  if (!r.active) { const t = D.discipline.find(x => x.id === r.converted_into); return 'przeliczone' + (t ? ' → ' + t.kind : ''); }
  if (r.kind === 'zawieszenie') return r.indefinite ? 'bezterminowo' : !r.until ? 'bez daty' : r.until >= today() ? 'trwa do ' + r.until : 'zakończone';
  if (r.kind === 'wyrzucenie ze szkoły') return 'wyrzucony';
  return 'aktywne';
};
// kary administracyjne: pomocnicze
const zl = v => (+v || 0).toFixed(2).replace('.', ',') + ' zł';
const isMoney = r => MONEY.includes(r.kind);
const pOpen = r => r.status === 'nałożona' || r.status === 'w trakcie';
const pDue = r => isMoney(r) ? Math.max(0, (+r.amount || 0) - (+r.paid || 0)) : 0;
const pSt = r => {
  if (r.status === 'wykonana') return 'wykonana' + (r.done_date ? ' (' + r.done_date + ')' : '');
  if (r.status === 'umorzona') return 'umorzona';
  return r.due && r.due < today() ? r.status + ' – po terminie' : r.status;
};
const OPT = ['note','room','description','topic','reason','details','substitute','place','given_by'];   // opcjonalne pola tekstowe
const AREQ = ['content','text'];                                                            // wymagane duże pola tekstowe
// pola wypełniane naraz dla wielu klas lub uczniów (przy dodawaniu nowego wpisu)
const MULTI = {lessons:'class_id', changes:'class_id', events:'class_id', timetable:'class_id', notes:'student_id', discipline:'student_id', penalties:'student_id', rewards:'student_id'};
const T = {
 lessons:{l:'Tematy lekcji',s:['date','lesson_no'],f:[['date','Data','date'],['lesson_no','Nr lekcji','number'],['class_id','Klasa','ref:classes'],['subject_id','Przedmiot','ref:subjects'],['topic','Temat lekcji','area'],['status','Status','sel:'+LS,'odbyta'],['substitute','Nauczyciel zastępujący','text',undefined,g=>g('status')==='zastępstwo'],['note','Notatka / powód odwołania','area']],x:[['Nr tematu',r=>r.status==='odbyta'?lessonSeq(r):'']]},
 changes:{l:'Zastępstwa i odwołania',t:'lessons',fl:r=>r.status!=='odbyta',s:['date','lesson_no'],f:[['date','Data','date'],['lesson_no','Nr lekcji','number'],['class_id','Klasa','ref:classes'],['subject_id','Przedmiot','ref:subjects'],['status','Status','sel:odwołana,zastępstwo','odwołana'],['substitute','Nauczyciel zastępujący','text',undefined,g=>g('status')==='zastępstwo'],['note','Powód / notatka','area']]},
 events:{l:'Terminarz',asc:1,s:['date'],f:[['kind','Rodzaj','sel:'+EK,'sprawdzian'],['date','Data','date'],['title','Tytuł','text'],['class_id','Klasa','oref:classes'],['subject_id','Przedmiot','oref:subjects',undefined,g=>ASSESS.includes(g('kind'))],['student_id','Uczeń (odpowiedź ustna)','oref:students',undefined,g=>g('kind')==='odpowiedź ustna'],['place','Miejsce','text',undefined,g=>['wycieczka','zebranie','wydarzenie'].includes(g('kind'))],['note','Opis / zakres materiału','area']]},
 grades:{l:'Oceny',s:['date'],f:[['student_id','Uczeń','ref:students'],['subject_id','Przedmiot','ref:subjects'],['kind','Rodzaj','sel:'+GK,'cząstkowa'],['category_id','Kategoria (waga)','ref:grade_categories',undefined,g=>g('kind')==='cząstkowa'],['value','Ocena','text'],['description','Za co','text'],['date','Data','date'],['can_correct','Można poprawić','check',undefined,g=>g('kind')==='cząstkowa']],x:[['Waga',r=>r.weight],['Poprawa',poprawa]]},
 discipline:{l:'Dyscyplina',s:['date','at'],f:[['student_id','Uczeń','ref:students'],['kind','Rodzaj','sel:'+DK,'upomnienie wychowawcy'],['date','Data','date'],['indefinite','Zawieszenie bezterminowe','check',undefined,g=>g('kind')==='zawieszenie'],['until','Zawieszony do','odate',undefined,g=>g('kind')==='zawieszenie'&&!g('indefinite')],['reason','Powód / opis zdarzenia','area'],['skip_rules','Nie wliczaj do automatycznych przeliczeń','check',undefined,g=>!NOCOUNT.includes(g('kind'))]],x:[['Status',discSt],['Źródło',r=>r.auto?'automatycznie':'ręcznie'],['Odwołanie',r=>apStr('discipline',r.id)]]},
 penalties:{l:'Kary administracyjne',s:['date'],f:[['student_id','Uczeń','ref:students'],['kind','Rodzaj kary','sel:'+PK,'grzywna'],['date','Data nałożenia','date'],['due','Termin wykonania / zapłaty','odate'],['amount','Kwota (zł)','fnum',undefined,g=>MONEY.includes(g('kind'))],['paid','Wpłacono (zł)','fnum',0,g=>MONEY.includes(g('kind'))],['arrest_from','Od (data) – areszt / okres obowiązywania','odate',undefined,g=>PERIOD_K.includes(g('kind'))],['arrest_to','Do (data, opcjonalnie)','odate',undefined,g=>PERIOD_K.includes(g('kind'))],['hours','Czas (godz.)','fnum',undefined,g=>HOURS_K.includes(g('kind'))],['status','Status','sel:'+PS,'nałożona'],['done_date','Data wykonania','odate',undefined,g=>g('status')==='wykonana'],['reason','Powód','area'],['details','Opis kary / zadanie (np. treść pracy domowej)','area']],x:[['Do zapłaty',r=>isMoney(r)?zl(pDue(r)):''],['Stan',pSt],['Wpis',r=>{const n=caseN(r);return n>1?'wpis z '+n+' kar':''}],['Odwołanie',r=>apStr('penalties',r.id)]]},
 rewards:{l:'Nagrody i motywacja',s:['date'],f:[['student_id','Uczeń','ref:students'],['kind','Nagroda','sel:'+RK,'pochwała ustna wychowawcy'],['date','Data przyznania','date'],['points','Punkty motywacyjne (opcjonalnie)','onum'],['status','Status','sel:'+RS,'przyznana'],['used_date','Data wykorzystania / odbioru','odate',undefined,g=>g('status')==='wykorzystana'],['given_by','Przyznał(a)','text'],['reason','Za co / uwagi','area']]},
 attendance:{l:'Frekwencja',s:['date','lesson_no'],f:[['student_id','Uczeń','ref:students'],['date','Data','date'],['lesson_no','Nr lekcji','number'],['status','Status','sel:'+STAT,'nieobecny'],['note','Uwaga / powód nieobecności','area',undefined,g=>g('status')!=='obecny']]},
 timetable:{l:'Plan lekcji',asc:1,s:['weekday','lesson_no'],fl:r=>ttScope(r),f:[['weekday','Dzień','sel:'+DAYS],['lesson_no','Nr lekcji','number'],['class_id','Klasa','ref:classes'],['subject_id','Przedmiot','ref:subjects'],['room','Sala','text'],['week_start','Dotyczy tygodnia (data poniedziałku; puste = plan domyślny)','odate']]},
 notes:{l:'Uwagi i wiadomości',s:['date'],f:[['student_id','Uczeń','ref:students'],['kind','Rodzaj','sel:'+NK],['date','Data','date'],['content','Treść','area']],x:[['Stan',r=>r.annulled?'umorzona':''],['Odwołanie',r=>r.kind==='uwaga'?apStr('notes',r.id):'']]},
 templates:{l:'Szablony uwag i pochwał',asc:1,s:['kind','text'],f:[['kind','Rodzaj','sel:'+NK],['text','Treść szablonu','area']]},
 students:{l:'Uczniowie',asc:1,s:['last_name'],f:[['class_id','Klasa','ref:classes'],['last_name','Nazwisko','text'],['first_name','Imię','text']]},
 classes:{l:'Klasy',asc:1,s:['name'],f:[['name','Nazwa klasy','text']]},
 subjects:{l:'Przedmioty',asc:1,s:['name'],f:[['name','Nazwa przedmiotu','text']]},
 grade_categories:{l:'Kategorie ocen',asc:1,s:['name'],f:[['name','Nazwa kategorii','text'],['weight','Waga','number',1]]},
 appeals:{l:'Sąd Szkolny: odwołania',s:['filed_date'],f:[['case_no','Nr sprawy','text'],['student_id','Uczeń','ref:students'],['target_kind','Dotyczy (rodzaj decyzji)','text'],['target_label','Zaskarżona decyzja','area'],['filed_by','Wnoszący','sel:'+FILER],['filed_date','Data złożenia','date'],['request','Żądanie','sel:'+REQK],['reason','Uzasadnienie odwołania','area'],['hearing_date','Data rozprawy','odate'],['status','Status','sel:'+ASTAT,'złożone']],x:[['Wyrok',r=>r.decision||''],['Data wyroku',r=>r.decision_date||''],['Zmiany',r=>r.changes||''],['Uzasadnienie wyroku',r=>r.justification||'']]}
};
const TABLES = ['classes','subjects','students','timetable','lessons','grade_categories','grades','attendance','notes','discipline','penalties','rewards','events','appeals','templates','history','settings'];
const BK = ['classes','subjects','students','grade_categories','timetable','lessons','grades','attendance','notes','discipline','penalties','appeals','events','templates','rewards'];
// zależności używane do przywracania usuniętych wpisów razem z powiązanymi danymi
const DEP = {classes:[['students','class_id'],['timetable','class_id'],['lessons','class_id']],students:[['grades','student_id'],['attendance','student_id'],['notes','student_id'],['discipline','student_id'],['penalties','student_id'],['rewards','student_id'],['appeals','student_id']],subjects:[['grades','subject_id'],['timetable','subject_id'],['lessons','subject_id']],grades:[['grades','correction_of']]};
let D = {}, PROF = '', tab = 'start', Fl = {q:'',c:''}, month = new Date(), SC = '', SS = '', LE = [], SEM = '', unlocked = false, idle = null, lastAct = 0;
let COLL = new Set(), CF = {st: '', q: '', c: ''}, TW = {mode: 'week', mon: ''};
const $ = s => document.querySelector(s);
const esc = s => String(s ?? '').replace(/[&<>"]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const ymd = d => d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
const today = () => ymd(new Date());
const ls = (k, v) => { try { if (v === undefined) return localStorage.getItem(k); localStorage.setItem(k, v); } catch (e) {} return null; };
const MAXW = () => (D.settings && D.settings[0] && D.settings[0].max_weight) || 6;
const dirLimit = () => (D.settings && D.settings[0] && D.settings[0].dir_limit) || 2;
const lbl = (t, id) => { const r = (D[t]||[]).find(x => x.id === id); return r ? (t === 'students' ? r.last_name+' '+r.first_name : t === 'grade_categories' ? r.name+' (waga '+r.weight+')' : t === 'documents' ? r.title : r.name) : '—'; };
// tb: tabela podglądowa; acts[i] = [klucz_tabeli, id] dodaje przyciski Edytuj/Usuń do wiersza
const tb = (h, r, acts) => r.length ? `<div class="w"><table><tr>${h.map(x=>`<th>${x}</th>`).join('')}${acts?'<th class="np"></th>':''}</tr>${r.map((x,i)=>`<tr>${x.map(c=>`<td>${fmt(c)}</td>`).join('')}${acts&&acts[i]?`<td class="np ra">${acts[i][2]||''}<button class="e" data-ea="${acts[i][0]}|${acts[i][1]}">Edytuj</button><button class="d" data-da="${acts[i][0]}|${acts[i][1]}">Usuń</button></td>`:''}</tr>`).join('')}</table></div>` : '<div class="w em">Brak danych.</div>';
const mean = a => a.length ? a.reduce((x,y)=>x+y,0)/a.length : null;
const f2 = v => v === null ? '—' : v.toFixed(2);
const clean = r => { const x = {...r}; delete x.owner; return x; };
const dl = (name, text, type) => { const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([text], {type})); a.download = name; a.click(); };

/* ---------- Dyscyplina i kary: podsumowania ---------- */
const dirNag = sid => D.discipline.filter(r => r.student_id === sid && r.kind === 'nagana dyrektora' && r.active && !r.skip_rules);
function discSum(sid) {
  const a = D.discipline.filter(r => r.student_id === sid && r.active), p = [];
  Object.entries(DABB).forEach(([k, ab]) => { const n = a.filter(r => r.kind === k).length; if (n) p.push(n + ' ' + ab); });
  if (a.some(r => r.kind === 'wyrzucenie ze szkoły')) p.push('WYRZUCONY');
  else if (a.some(r => r.kind === 'zawieszenie' && (r.indefinite || !r.until || r.until >= today()))) p.push('zawieszony');
  return p.join(', ') || '—';
}
// uczniowie, którzy osiągnęli limit nagan dyrektora i czekają na decyzję
const needDec = () => D.students.filter(s => dirNag(s.id).length >= dirLimit() && !D.discipline.some(r => r.student_id === s.id && r.active && r.kind === 'wyrzucenie ze szkoły'));
// otwarte kary administracyjne ucznia: liczba i kwota do zapłaty
function penSum(sid) {
  const o = D.penalties.filter(r => r.student_id === sid && pOpen(r));
  return o.length ? o.length + ' (' + zl(o.reduce((s, r) => s + pDue(r), 0)) + ')' : '—';
}

/* ---------- Areszt: automatyczne usprawiedliwianie nieobecności ---------- */
const ARR_NOTE = 'Usprawiedliwione: pobyt w areszcie';
// czy uczeń w danym dniu odbywa areszt (kara nieumorzona, data mieści się w przedziale od–do)
const inArrest = (sid, d) => D.penalties.some(p => p.student_id === sid && ARREST_K.includes(p.kind) && p.status !== 'umorzona' && p.arrest_from && p.arrest_from <= d && d <= (p.arrest_to || p.arrest_from));
// zamienia istniejące nieobecności ucznia z dni aresztu na usprawiedliwione; zwraca liczbę zmienionych wpisów
async function excuseArrest(sid) {
  const ps = D.penalties.filter(p => p.student_id === sid && ARREST_K.includes(p.kind) && p.status !== 'umorzona' && p.arrest_from);
  const ids = D.attendance.filter(a => a.student_id === sid && a.status === 'nieobecny' && ps.some(p => p.arrest_from <= a.date && a.date <= (p.arrest_to || p.arrest_from))).map(a => a.id);
  if (!ids.length) return 0;
  const { error } = await sb.from('attendance').update({status: 'usprawiedliwiony', note: ARR_NOTE}).in('id', ids);
  if (error) { msg('Nie udało się usprawiedliwić nieobecności z dni aresztu: ' + error.message); return 0; }
  return ids.length;
}

/* ---------- Nieobecność dziś: ostrzeżenie przed wpisaniem oceny, uwagi, pochwały, kary, dyscypliny, plusa itd. ---------- */
const ABS_ST = ['nieobecny', 'usprawiedliwiony'];
const ABS_KEYS = ['grades', 'notes', 'discipline', 'penalties', 'rewards'];
const absRows = sid => D.attendance.filter(r => r.student_id === sid && r.date === today() && ABS_ST.includes(r.status));
const isAbsent = sid => !!sid && absRows(sid).length > 0;
const absWhen = rs => rs.some(r => !r.lesson_no) ? 'cały dzień' : 'lekcje: ' + [...new Set(rs.map(r => r.lesson_no))].sort((a, b) => a - b).join(', ');
const absList = sids => [...new Set((sids || []).filter(Boolean))].filter(isAbsent).map(sid => { const rs = absRows(sid); return lbl('students', sid) + ' (' + absWhen(rs) + (rs.every(r => r.status === 'usprawiedliwiony') ? ', usprawiedliwiony' : '') + ')'; });
const absTag = sid => isAbsent(sid) ? ' — NIEOBECNY DZIŚ' : '';
const absSubmit = f => { f._absOk = true; if (f.requestSubmit) f.requestSubmit(); else (f.querySelector('button.p') || f).click(); };
// pyta o potwierdzenie, jeśli któryś z uczniów jest dziś nieobecny; po wykonaniu pokazuje powiadomienie
function absGuard(sids, what, go) {
  const ab = absList(sids);
  if (!ab.length) return go();
  ask('UWAGA: ' + (ab.length > 1 ? 'uczniowie są dziś nieobecni' : 'uczeń jest dziś nieobecny') + ': ' + ab.join('; ') + '. Czy na pewno dodać ' + what + '? Sprawdź, czy to nie pomyłka.',
    async () => { await go(); toast('Dodano ' + what + ' uczniowi nieobecnemu dziś: ' + ab.join('; ') + '.', 'wa'); }, 'Tak, dodaj mimo to');
}
// czerwony pasek w formularzu, aktualizowany na bieżąco po wyborze ucznia
function absLive(o, f) {
  if (!o || !f) return;
  let b = f.querySelector('.abwarn');
  if (!b) { b = document.createElement('div'); b.className = 'abwarn full'; b.setAttribute('role', 'alert'); b.hidden = true; f.insertBefore(b, f.firstChild); }
  const ids = () => {
    const a = [];
    ['student_id', 's'].forEach(n => { const el = f.elements[n]; if (el && el.value) a.push(el.value); });
    f.querySelectorAll('input[name=mc]:checked').forEach(x => a.push(x.value));
    f.querySelectorAll('tr[data-s]').forEach(tr => { const c = tr.querySelector('.ic'); if (c && c.checked) a.push(tr.dataset.s); });
    return a;
  };
  const upd = () => { const ab = f.elements.kind && f.elements.kind.value === 'wiadomość' ? [] : absList(ids()); b.hidden = !ab.length; b.textContent = ab.length ? '⚠ Dziś nieobecny: ' + ab.join('; ') + '. Upewnij się, że wpis trafia do właściwego ucznia.' : ''; };
  f.addEventListener('change', upd); f.addEventListener('input', upd); upd();
}
/* ---------- Usprawiedliw: zmiana nieobecności na usprawiedliwioną jednym przyciskiem ---------- */
function excuseAbs(id, after) {
  const r = D.attendance.find(x => x.id === id);
  if (!r) return msg('Nie znaleziono wpisu frekwencji.');
  if (r.status !== 'nieobecny') return msg('Ten wpis nie wymaga usprawiedliwienia (status: ' + r.status + ').');
  const o = modal('Usprawiedliw nieobecność', `<form id="exf" class="mf"><p class="mtxt full"><b>${esc(lbl('students', r.student_id))}</b>, ${esc(dmy(r.date))} (${esc(attLessonStr(r))}). Status zmieni się na „usprawiedliwiony”.</p>
    <label class="full">Powód / kto usprawiedliwił (opcjonalnie)<input name="why" value="${esc(r.note || '')}" placeholder="np. zwolnienie lekarskie od rodzica"></label>
    <div class="ma"><button type="button" class="g" id="cx">Anuluj</button><button class="p">Usprawiedliw</button></div></form>`);
  o.querySelector('#cx').onclick = () => closeM(o);
  o.querySelector('#exf').onsubmit = async e => {
    e.preventDefault();
    const why = e.target.elements.why.value.trim();
    await logH('attendance', 'edycja', id, r);
    const { error } = await sb.from('attendance').update({status: 'usprawiedliwiony', note: why || r.note || null}).eq('id', id);
    if (error) return msg('Nie udało się usprawiedliwić: ' + error.message);
    closeM(o);
    await Promise.all([load('attendance'), load('history')]); view();
    toast('Nieobecność usprawiedliwiona: ' + lbl('students', r.student_id) + ', ' + dmy(r.date) + '.');
    if (after) after();
  };
}
/* ---------- Masowe usprawiedliwianie nieobecności (np. choroba, wiele dni, wielu uczniów) ---------- */
const EXC_REASONS = ['choroba', 'wizyta u lekarza', 'sprawa rodzinna', 'ważne wydarzenie losowe', 'inny powód (wpisz w uwadze)'];
function massExcuse(pre) {
  if (!D.classes.length || !D.students.length) return msg('Najpierw dodaj klasę i uczniów.');
  pre = pre || {};
  const classes = D.classes.slice().sort((a, b) => a.name.localeCompare(b.name, 'pl'));
  const o = modal('Usprawiedliw masowo', `<form id="mx" class="mf">
    <p class="mtxt full">Wybierz uczniów, zakres dat i powód. Wszystkie nieobecności w tym zakresie zmienią status na „usprawiedliwiony” (inne statusy, np. obecny, spóźniony, wycieczka, nie są ruszane).</p>
    <label>Od dnia<input name="from" type="date" value="${esc(pre.from || today())}" required></label>
    <label>Do dnia<input name="to" type="date" value="${esc(pre.to || today())}" required></label>
    <label>Powód<select name="why">${EXC_REASONS.map(x => `<option>${esc(x)}</option>`).join('')}</select></label>
    <label>Pokaż klasę<select name="cf"><option value="">Wszystkie klasy</option>${classes.map(c => `<option value="${c.id}"${pre.class_id === c.id ? ' selected' : ''}>${esc(c.name)}</option>`).join('')}</select></label>
    <label class="full">Uwaga (opcjonalnie; wymagana przy „inny powód”)<input name="extra" placeholder="np. zwolnienie lekarskie nr 123, zgłoszone przez rodzica"></label>
    <fieldset class="chk full"><legend>Uczniowie (zaznacz jednego lub wielu)</legend>
      <div class="ma" style="justify-content:flex-start;margin:0 0 6px"><button type="button" class="g sm" id="mxa">Zaznacz widocznych</button><button type="button" class="g sm" id="mxn">Odznacz wszystkich</button><button type="button" class="g sm" id="mxd">Tylko z nieobecnościami w zakresie</button></div>
      <div id="mxl">${classes.map(c => {
        const st = D.students.filter(s => s.class_id === c.id).sort((a, b) => a.last_name.localeCompare(b.last_name, 'pl'));
        return st.length ? `<div class="cg" data-cg="${c.id}"><label class="ck"><input type="checkbox" data-cls="${c.id}"><b>${esc(c.name)}</b> <span class="mu">(cała klasa)</span></label><div class="cs">${st.map(s => `<label class="ck"><input type="checkbox" name="mc" value="${s.id}" data-c="${c.id}"${(pre.student_ids || []).includes(s.id) ? ' checked' : ''}>${esc(s.last_name + ' ' + s.first_name)} <span class="bd er" data-n="${s.id}" hidden></span></label>`).join('')}</div></div>` : '';
      }).join('')}</div></fieldset>
    <div class="em full hint" id="mxp"></div>
    <div class="ma"><button type="button" class="g" id="cx">Anuluj</button><button class="p" id="mxs">Usprawiedliw</button></div></form>`);
  const f = o.querySelector('#mx');
  const boxes = () => [...f.querySelectorAll('input[name=mc]')];
  const picked = () => new Set(boxes().filter(x => x.checked && !x.closest('[data-cg]').hidden).map(x => x.value));
  const rowsIn = (sids, fr, to) => D.attendance.filter(r => sids.has(r.student_id) && r.status === 'nieobecny' && r.date >= fr && r.date <= to);
  const upd = () => {
    const fr = f.elements.from.value, to = f.elements.to.value;
    // widoczność klas (najpierw, bo liczą się tylko uczniowie widocznych klas) + liczniki nieobecności przy uczniach
    f.querySelectorAll('[data-cg]').forEach(g => { g.hidden = !!f.elements.cf.value && g.dataset.cg !== f.elements.cf.value; });
    const sel = picked();
    const all = new Set(D.students.map(s => s.id));
    const cnt = {};
    if (fr && to && fr <= to) rowsIn(all, fr, to).forEach(r => { cnt[r.student_id] = (cnt[r.student_id] || 0) + 1; });
    f.querySelectorAll('[data-n]').forEach(b => { const n = cnt[b.dataset.n] || 0; b.hidden = !n; b.textContent = n ? n + ' nieob.' : ''; });
    f.querySelectorAll('[data-cls]').forEach(c => { const cs = boxes().filter(x => x.dataset.c === c.dataset.cls); c.checked = cs.length > 0 && cs.every(x => x.checked); });
    const p = o.querySelector('#mxp'), btn = o.querySelector('#mxs');
    if (!fr || !to) { p.textContent = 'Podaj zakres dat.'; btn.disabled = true; return; }
    if (fr > to) { p.textContent = 'Data „Od” nie może być późniejsza niż „Do”.'; btn.disabled = true; return; }
    if (!sel.size) { p.textContent = 'Zaznacz co najmniej jednego ucznia.'; btn.disabled = true; return; }
    const rs = rowsIn(sel, fr, to), st = new Set(rs.map(r => r.student_id));
    p.textContent = rs.length ? `Do usprawiedliwienia: ${rs.length} ${rs.length === 1 ? 'nieobecność' : 'nieobecności'} (uczniów: ${st.size}) w okresie ${dmy(fr)} – ${dmy(to)}.` : `Zaznaczeni uczniowie (${sel.size}) nie mają nieobecności w okresie ${dmy(fr)} – ${dmy(to)}.`;
    btn.disabled = !rs.length; btn.textContent = rs.length ? `Usprawiedliw (${rs.length})` : 'Usprawiedliw';
  };
  f.addEventListener('change', e => {
    if (e.target.dataset && e.target.dataset.cls) boxes().filter(x => x.dataset.c === e.target.dataset.cls).forEach(x => { x.checked = e.target.checked; });
    upd();
  });
  f.addEventListener('input', upd);
  o.querySelector('#mxa').onclick = () => { boxes().filter(x => !x.closest('[data-cg]').hidden).forEach(x => { x.checked = true; }); upd(); };
  o.querySelector('#mxn').onclick = () => { boxes().forEach(x => { x.checked = false; }); upd(); };
  o.querySelector('#mxd').onclick = () => {
    const fr = f.elements.from.value, to = f.elements.to.value;
    const has = new Set(rowsIn(new Set(D.students.map(s => s.id)), fr, to).map(r => r.student_id));
    boxes().forEach(x => { x.checked = has.has(x.value) && !x.closest('[data-cg]').hidden; }); upd();
  };
  o.querySelector('#cx').onclick = () => closeM(o);
  upd();
  f.onsubmit = async e => {
    e.preventDefault();
    const fr = f.elements.from.value, to = f.elements.to.value, extra = f.elements.extra.value.trim(), why = f.elements.why.value;
    if (!fr || !to || fr > to) return msg('Sprawdź zakres dat.');
    if (why === EXC_REASONS[EXC_REASONS.length - 1] && !extra) return msg('Przy „inny powód” wpisz uwagę z powodem usprawiedliwienia.');
    const rs = rowsIn(picked(), fr, to);
    if (!rs.length) return msg('Brak nieobecności do usprawiedliwienia.');
    const reason = 'Usprawiedliwione: ' + (why === EXC_REASONS[EXC_REASONS.length - 1] ? '' : why) + (extra ? (why === EXC_REASONS[EXC_REASONS.length - 1] ? '' : ' – ') + extra : '');
    ask(`Usprawiedliwić ${rs.length} ${rs.length === 1 ? 'nieobecność' : 'nieobecności'} (uczniów: ${new Set(rs.map(r => r.student_id)).size}), okres ${dmy(fr)} – ${dmy(to)}, powód: ${why}? Zmiany trafią do historii.`, async () => {
      // historia (żeby dało się cofnąć), po 20 wpisów naraz
      for (let i = 0; i < rs.length; i += 20) await Promise.all(rs.slice(i, i + 20).map(r => logH('attendance', 'edycja', r.id, r)));
      // zachowujemy dotychczasowe uwagi: grupujemy wpisy według starej uwagi
      const groups = {};
      rs.forEach(r => { (groups[r.note || ''] = groups[r.note || ''] || []).push(r.id); });
      for (const [oldNote, ids] of Object.entries(groups)) {
        const note = oldNote ? oldNote + ' – ' + reason : reason;
        for (let i = 0; i < ids.length; i += 100) {
          const { error } = await sb.from('attendance').update({status: 'usprawiedliwiony', note}).in('id', ids.slice(i, i + 100));
          if (error) return msg('Nie udało się usprawiedliwić wszystkich wpisów: ' + error.message);
        }
      }
      closeM(o);
      await Promise.all([load('attendance'), load('history')]); view();
      toast(`Usprawiedliwiono ${rs.length} ${rs.length === 1 ? 'nieobecność' : 'nieobecności'} (powód: ${why}).`);
    }, 'Tak, usprawiedliw');
  };
}
/* ---------- Nagrody i motywacja (v1.08.00) ---------- */
const rewardsOf = sid => (D.rewards || []).filter(r => r.student_id === sid).sort((a, b) => (b.date || '').localeCompare(a.date || '') || (b.created_at || '').localeCompare(a.created_at || ''));
const plusCount = sid => (D.marks || []).filter(m => m.student_id === sid && m.kind === 'plus' && m.status !== 'cofnięty').length;
const rewardPts = sid => rewardsOf(sid).filter(r => r.status !== 'anulowana').reduce((t, r) => t + (+r.points || 0), 0);
const motivPts = sid => plusCount(sid) + rewardPts(sid);
// odznaki liczone automatycznie z frekwencji i uwag (w wybranym okresie: semestr albo cały rok)
function autoBadges(sid) {
  const out = [], bad = ['nieobecny', 'usprawiedliwiony', 'spóźniony'], at = D.attendance.filter(r => r.student_id === sid && okSem(r));
  const byM = {};
  at.forEach(r => { const m = (byM[r.date.slice(0, 7)] ||= {days: new Set(), bad: false}); m.days.add(r.date); if (bad.includes(r.status)) m.bad = true; });
  Object.keys(byM).sort().forEach(k => { if (!byM[k].bad && byM[k].days.size >= 8) out.push('Pełna frekwencja: ' + k.slice(5) + '.' + k.slice(0, 4)); });
  const byD = {}; at.forEach(r => { (byD[r.date] ||= []).push(r.status); });
  let run = 0, best = 0;
  Object.keys(byD).sort().forEach(d => { if (byD[d].every(s => !bad.includes(s))) { run++; best = Math.max(best, run); } else run = 0; });
  if (best >= 10) out.push('Seria ' + best + ' dni bez spóźnień i nieobecności');
  const hasData = at.length || D.grades.some(g => g.student_id === sid && okSem(g));
  if (hasData && !D.notes.some(n => n.student_id === sid && n.kind === 'uwaga' && !n.annulled && okSem(n))) out.push('Bez uwag w wybranym okresie');
  return out;
}
const rwUseBtn = r => r.status === 'przyznana' && RK_COUPON.includes(r.kind) ? `<button class="p sm" data-ru="${r.id}" title="Oznacz kupon jako wykorzystany">Wykorzystano</button>` : '';
function motivHtml(sid) {
  const pc = plusCount(sid), rp = rewardPts(sid), have = new Set(rewardsOf(sid).filter(r => r.status !== 'anulowana').map(r => r.kind));
  const next = RW_STEPS.find(([n]) => pc < n), reached = RW_STEPS.filter(([n, k]) => pc >= n && !have.has(k));
  const coupons = rewardsOf(sid).filter(r => RK_COUPON.includes(r.kind) && r.status === 'przyznana'), bd = autoBadges(sid);
  return `<div class="f np"><span>Plusy: <b>${pc}</b> · punkty z nagród: <b>${rp}</b> · razem punktów: <b>${pc + rp}</b>${next ? ' · do nagrody „' + esc(next[1]) + '” brakuje plusów: <b>' + (next[0] - pc) + '</b>' : ''}</span></div>`
    + (reached.length ? `<div class="f alert np"><span>Uczeń osiągnął próg nagrody: ${reached.map(([n, k]) => '<b>' + esc(k) + '</b> (' + n + ' plusów)').join(', ')}.</span>${reached.map(([, k]) => `<button class="p sm" data-rw="${esc(k)}|${sid}">Przyznaj: ${esc(k)}</button>`).join(' ')}</div>` : '')
    + (coupons.length ? `<div class="f np"><span>Kupony do wykorzystania: ${coupons.map(c => esc(c.kind)).join('; ')}</span></div>` : '')
    + (bd.length ? `<div class="pf-b" style="margin:8px 0">${bd.map(b => `<span class="bd ok">🏅 ${esc(b)}</span>`).join(' ')}</div>` : '<p class="mu">Odznaki automatyczne: na razie brak (pełna frekwencja w miesiącu, seria 10 dni, brak uwag).</p>');
}
// zakładka „Nagrody i motywacja”: skala nagród, podpowiedzi progów, kupony
function rewardsTabEx() {
  const hint = [];
  D.students.forEach(s => {
    const pc = plusCount(s.id); if (!pc) return;
    const have = new Set(rewardsOf(s.id).filter(r => r.status !== 'anulowana').map(r => r.kind));
    RW_STEPS.forEach(([n, k]) => { if (pc >= n && !have.has(k)) hint.push([s, pc, n, k]); });
  });
  const cl = c => (D.classes.find(x => x.id === c) || {}).name || '';
  const act = (D.rewards || []).filter(r => RK_COUPON.includes(r.kind) && r.status === 'przyznana');
  return '<h2>Skala nagród (od 1 najmniejszej do największej)</h2><div class="w"><table><tr><th>#</th><th>Nagroda</th><th>Rodzaj</th></tr>' + RK.map((k, i) => `<tr><td>${i + 1}</td><td>${esc(k)}</td><td>${RK_COUPON.includes(k) ? 'kupon (do wykorzystania)' : ''}</td></tr>`).join('') + '</table></div>'
    + '<h2>Podpowiedzi: uczniowie, którzy osiągnęli próg nagrody (liczba plusów)</h2>'
    + (hint.length ? tb(['Uczeń', 'Klasa', 'Plusy', 'Próg', 'Proponowana nagroda'], hint.map(([s, pc, n, k]) => [s.last_name + ' ' + s.first_name, cl(s.class_id), pc, n, k])) + '<div class="f np">' + hint.slice(0, 12).map(([s, , , k]) => `<button class="p sm" data-rw="${esc(k)}|${s.id}">Przyznaj: ${esc(s.last_name)}, ${esc(k)}</button>`).join(' ') + '</div>' : '<div class="w em">Brak uczniów, którzy osiągnęli próg. Progi: ' + esc(RW_STEPS.map(([n, k]) => n + ' plusów: ' + k).join('; ')) + '.</div>')
    + (act.length ? '<h2>Kupony do wykorzystania</h2>' + tb(['Uczeń', 'Kupon', 'Data'], act.map(r => [lbl('students', r.student_id), r.kind, r.date]), act.map(r => ['rewards', r.id, rwUseBtn(r)])) : '');
}
async function useReward(id) {
  const r = (D.rewards || []).find(x => x.id === id);
  if (!r) return msg('Nie znaleziono nagrody.');
  await logH('rewards', 'edycja', id, r);
  const { error } = await sb.from('rewards').update({status: 'wykorzystana', used_date: today()}).eq('id', id);
  if (error) return msg('Nie udało się zapisać: ' + error.message);
  await Promise.all([load('rewards'), load('history')]); view();
  toast('Kupon wykorzystany: ' + lbl('students', r.student_id) + ', ' + r.kind + '.');
}
/* ---------- Kary administracyjne: wiele kar w jednym wpisie ---------- */
const uid = () => (window.crypto && crypto.randomUUID) ? crypto.randomUUID() : 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, c => { const r = Math.random() * 16 | 0; return (c === 'x' ? r : (r & 3 | 8)).toString(16); });
// ile kar należy do tego samego wpisu (case_id)
const caseN = r => r.case_id ? D.penalties.filter(x => x.case_id === r.case_id).length : 1;

/* ---------- Semestry i rok szkolny (daty ustawiasz sam w zakładce „Ustawienia”) ---------- */
function semR() {
  const s = (D.settings && D.settings[0]) || {}, n = new Date(), y = n.getMonth() >= 8 ? n.getFullYear() : n.getFullYear() - 1;
  const a = s.year_start || y+'-09-01', b = s.sem2_start || (y+1)+'-02-01', c = s.year_end || (y+1)+'-08-31';
  let e = s.sem1_end;
  if (!e) { const d = new Date(b + 'T12:00:00'); d.setDate(d.getDate() - 1); e = ymd(d); }
  return {a, e, b, c, own: !!(s.year_start && s.sem1_end && s.sem2_start && s.year_end)};
}
const okSem = r => { if (!SEM || !r.date) return true; const q = semR(); return SEM === '1' ? (r.date >= q.a && r.date <= q.e) : (r.date >= q.b && r.date <= q.c); };

/* ---------- Motyw jasny / ciemny ---------- */
function setTheme(t) { document.documentElement.dataset.theme = t; ls('theme', t); }
(function () {
  const t = ls('theme');
  setTheme(t || (window.matchMedia && matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'));
})();
const toggleTheme = () => setTheme(document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark');

/* ---------- Modale, powiadomienia ---------- */
function modal(t, b, oc) {
  const o = document.createElement('div');
  o.className = 'ov np';
  const big = /id="bl"|id="gr2"|id="pbs"|<table/.test(b);
  o.innerHTML = `<div class="md${big ? ' lg' : ''}" role="dialog" aria-modal="true" aria-label="${esc(String(t).replace(/<[^>]*>/g, ''))}"><div class="mh"><h3>${t}</h3><button type="button" class="icb mx" aria-label="Zamknij">${ic('x', 18)}</button></div><div class="mb">${b}</div></div>`;
  o._c = oc;
  o._f = document.activeElement;
  o.onmousedown = e => { o._dn = e.target === o; };
  o.onclick = e => { if (e.target === o && o._dn) closeM(o); };
  o.querySelector('.mx').onclick = () => closeM(o);
  document.body.appendChild(o);
  document.body.classList.add('lockscroll');
  const first = o.querySelector('.mb input:not([type=checkbox]):not([type=file]),.mb select,.mb textarea');
  (first || o.querySelector('.mb button.p') || o.querySelector('.mx')).focus();
  return o;
}
function closeM(o) {
  o = o || [...document.querySelectorAll('.ov')].pop();
  if (!o) return;
  o.remove();
  if (!document.querySelector('.ov')) document.body.classList.remove('lockscroll');
  if (o._f && o._f.isConnected && o._f.focus) { try { o._f.focus(); } catch (e) {} }
  if (o._c) o._c();
}
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') closeM();
  if ((e.ctrlKey || e.metaKey) && String(e.key).toLowerCase() === 'k' && unlocked) { e.preventDefault(); if (!document.querySelector('.ov')) searchModal(); }
  if (e.key === 'Tab') {
    const ov = [...document.querySelectorAll('.ov')].pop();
    if (!ov) return;
    const f = [...ov.querySelectorAll('button:not([disabled]),input:not([disabled]):not([type=hidden]),select:not([disabled]),textarea:not([disabled])')].filter(x => x.offsetParent !== null);
    if (!f.length) return;
    const a = f[0], z = f[f.length - 1];
    if (e.shiftKey && document.activeElement === a) { e.preventDefault(); z.focus(); }
    else if (!e.shiftKey && document.activeElement === z) { e.preventDefault(); a.focus(); }
  }
});
function msg(t) {
  const o = modal('Informacja', `<p class="mtxt">${esc(t)}</p><div class="ma"><button class="p" id="ok">OK</button></div>`);
  o.querySelector('#ok').onclick = () => closeM(o);
  o.querySelector('#ok').focus();
}
function ask(t, yes, btn = 'Tak, usuń') {
  const o = modal('Potwierdzenie', `<p class="mtxt">${esc(t)}</p><div class="ma"><button class="g" id="no">Anuluj</button><button class="${btn === 'Tak, usuń' ? 'danger' : 'p'}" id="yes">${esc(btn)}</button></div>`);
  o.querySelector('#no').onclick = () => closeM(o);
  o.querySelector('#yes').onclick = async () => { closeM(o); await yes(); };
}
function toast(t, kind = 'ok') {
  let box = document.getElementById('toasts');
  if (!box) { box = document.createElement('div'); box.id = 'toasts'; box.className = 'np'; box.setAttribute('aria-live', 'polite'); document.body.appendChild(box); }
  const x = document.createElement('div');
  x.className = 'toast ' + kind; x.textContent = t; box.appendChild(x);
  setTimeout(() => { x.classList.add('out'); setTimeout(() => x.remove(), 300); }, 3500);
}

async function load(t) {
  let q = sb.from(t).select('*');
  if (t === 'history') q = q.order('at', {ascending: false}).limit(300);
  const { data, error } = await q;
  if (error) { LE.push(t + ': ' + error.message); D[t] = D[t] || []; return; }
  D[t] = data;
}

/* ---------- PIN, autoblokada ---------- */
function pinView(m = '') {
  const cfg = sbErr || (/TWOJ-PROJEKT|TWOJ_PUBLICZNY|twojadomena/.test(SUPABASE_URL + SUPABASE_KEY + SUPABASE_EMAIL) ? 'W pliku app.js nie uzupełniono SUPABASE_URL, SUPABASE_KEY lub SUPABASE_EMAIL.' : '');
  $('#app').innerHTML = `<div class="auth"><form class="auth-card" id="lf"><span class="logo">${ic('book', 28)}</span><h1>E-dziennik</h1><p class="sub">Wpisz kod PIN, aby odblokować dziennik</p>
   <label><span class="sr">Kod PIN</span><input name="p" type="password" inputmode="text" autocomplete="current-password" placeholder="••••••" required autofocus></label>
   <label class="ck" style="justify-content:center"><input type="checkbox" id="sp">Pokaż PIN</label>
   <div class="er" role="alert">${esc(cfg || m)}</div><button class="p lg">Odblokuj</button>
   <button type="button" class="g" id="th">${ic('moon', 16)}Zmień motyw</button><span class="mu ver2">${APP_VERSION}</span></form></div>`;
  $('#th').onclick = toggleTheme;
  $('#sp').onchange = e => { $('#lf').p.type = e.target.checked ? 'text' : 'password'; };
  $('#lf').onsubmit = async e => {
    e.preventDefault();
    if (!sb) return pinView(cfg);
    const btn = e.target.querySelector('button.p'); btn.disabled = true; btn.textContent = 'Logowanie…';
    try {
      const { error } = await sb.auth.signInWithPassword({ email: SUPABASE_EMAIL.trim(), password: e.target.p.value });
      if (error) {
        const t = String(error.message || '');
        return pinView(/invalid login/i.test(t) ? 'Błędny PIN albo adres e-mail konta. Sprawdź SUPABASE_EMAIL w app.js oraz hasło użytkownika w Supabase.'
          : /confirm/i.test(t) ? 'Konto nie jest potwierdzone. W Supabase (Authentication → Users) potwierdź użytkownika.'
          : /fetch|network/i.test(t) ? 'Brak połączenia z Supabase. Sprawdź SUPABASE_URL, SUPABASE_KEY i internet.'
          : 'Błąd logowania: ' + t);
      }
      await start();
    } catch (err) { pinView('Błąd: ' + (err && err.message || err)); }
  };
}
const lockMin = () => { const v = ls('lock'); return v === null ? 10 : +v; };
function arm() {
  clearTimeout(idle);
  if (unlocked && lockMin() > 0) idle = setTimeout(() => lock('Zablokowano po bezczynności.'), lockMin() * 60000);
}
async function lock(m) {
  unlocked = false; clearTimeout(idle);
  document.querySelectorAll('.ov').forEach(o => o.remove());
  document.body.classList.remove('lockscroll', 'nav-open');
  await sb.auth.signOut(); D = {}; pinView(m);
}
['click','keydown','touchstart','mousemove'].forEach(ev => addEventListener(ev, () => { if (unlocked && Date.now() - lastAct > 1000) { lastAct = Date.now(); arm(); } }, {passive: true}));
async function start() {
  LE = [];
  $('#app').innerHTML = '<div class="loading"><div class="spin"></div><p>Wczytywanie danych…</p></div>';
  await Promise.all(TABLES.map(load));
  unlocked = true; arm();
  view();
  remind();
  if (LE.length) { msg('Błąd pobierania danych: ' + LE.join('; ') + '. Czy uruchomiono aktualizację bazy (schema_update_v16.sql albo 2_AKTUALIZACJA_istniejacej_bazy.sql)?'); LE = []; }
}
function pinChange() {
  const o = modal('Zmień PIN', `<form id="pf" class="mf"><label>Nowy PIN (min. 6 cyfr)<input name="a" type="password" inputmode="numeric" pattern="[0-9]{6,}" required></label>
  <label>Powtórz PIN<input name="b" type="password" inputmode="numeric" pattern="[0-9]{6,}" required></label>
  <div class="ma"><button type="button" class="g" id="cx">Anuluj</button><button class="p">Zapisz PIN</button></div></form>`);
  o.querySelector('#cx').onclick = () => closeM(o);
  o.querySelector('#pf').onsubmit = async e => {
    e.preventDefault();
    if (e.target.a.value !== e.target.b.value) return msg('PIN-y nie są takie same.');
    const { error } = await sb.auth.updateUser({ password: e.target.a.value });
    if (error) return msg('Nie udało się zmienić PIN-u: ' + error.message);
    closeM(o); toast('PIN został zmieniony.');
  };
}

function navBadge(k) {
  const n = k === 'penalties' ? D.penalties.filter(r => pOpen(r) && r.due && r.due < today()).length : k === 'discipline' ? needDec().length : k === 'court' ? (D.appeals || []).filter(apOpen).length : 0;
  return n ? `<em class="nb" title="Wymaga uwagi">${n}</em>` : '';
}
function view() {
  const cur = tab === 'profile' ? 'students' : tab;
  const [ttl, sub] = tab === 'profile' ? profTitle() : (PT[tab] || [tab, '']);
  const nav = GROUPS.map(([g, ks]) => `<div class="ng"><div class="nt">${g}</div>${ks.map(k => `<button class="ni${k === cur ? ' on' : ''}" data-t="${k}"${k === cur ? ' aria-current="page"' : ''}>${ic(k)}<span>${PT[k][0]}</span>${navBadge(k)}</button>`).join('')}</div>`).join('');
  $('#app').innerHTML = `<div class="shell"><aside class="side np" id="side"><div class="brand"><span class="logo">${ic('book', 20)}</span><b>E-dziennik</b></div><nav aria-label="Menu główne">${nav}</nav><button class="ver" id="ver" title="Lista zmian">E-dziennik ${APP_VERSION}</button></aside><div class="scrim np" id="scrim"></div>
  <div class="wrap"><header class="top np"><button class="icb mnu" id="mnu" aria-label="Menu">${ic('menu', 20)}</button>
   <button class="srch" id="srch">${ic('search')}<span>Szukaj w dzienniku…</span><kbd>Ctrl K</kbd></button>
   <div class="seg" role="group" aria-label="Okres">${[['', 'Rok'], ['1', 'I sem.'], ['2', 'II sem.']].map(([v, t]) => `<button data-s="${v}" class="${SEM === v ? 'on' : ''}">${t}</button>`).join('')}</div>
   <button class="p qadd" id="qadd" title="Szybkie dodawanie (Alt+N)">${ic('plus', 18)}<span>Dodaj</span></button>
   <button class="icb" id="thm" title="Zmień motyw" aria-label="Zmień motyw">${ic('moon', 20)}</button>
   <button class="icb" id="dane" title="Dane i ustawienia" aria-label="Dane i ustawienia">${ic('settings', 20)}</button>
   <button class="icb" id="pinb" title="Zmień PIN" aria-label="Zmień PIN">${ic('key', 20)}</button>
   <button class="icb" id="out" title="Zablokuj" aria-label="Zablokuj">${ic('lock', 20)}</button></header>
  <div class="content"><div class="ph"><h1>${ttl}</h1><p>${sub}</p></div><main id="mn"></main></div></div></div>`;
  document.querySelectorAll('.ni').forEach(b => b.onclick = () => { tab = b.dataset.t; Fl = flDefault(tab); COLL = new Set(); document.body.classList.remove('nav-open'); scrollTo(0, 0); view(); });
  document.querySelectorAll('.seg button').forEach(b => b.onclick = () => { SEM = b.dataset.s; view(); });
  $('#mnu').onclick = () => document.body.classList.toggle('nav-open');
  $('#scrim').onclick = () => document.body.classList.remove('nav-open');
  $('#out').onclick = () => lock();
  $('#thm').onclick = toggleTheme;
  $('#pinb').onclick = pinChange;
  $('#srch').onclick = searchModal;
  $('#dane').onclick = settingsModal;
  $('#qadd').onclick = quickAdd;
  $('#ver').onclick = aboutModal;
  const m = $('#mn');
  if (tab === 'start') { m.innerHTML = startV(); bindActs(); }
  else if (tab === 'calendar') calV(m);
  else if (tab === 'stats') statsV(m);
  else if (tab === 'history') histV(m);
  else if (tab === 'settings') setV(m);
  else if (tab === 'profile') profV(m);
  else if (tab === 'court') courtV(m);
  else if (tab === 'marks') marksV(m);
  else if (tab === 'documents') docsV(m);
  else gen(m);
}

function setV(m) {
  const q = semR();
  m.innerHTML = `<div class="grid2">
  <section class="card"><h2>Rok szkolny i semestry</h2>${tb(['Termin','Data'], [['Początek roku szkolnego', q.a], ['Koniec I semestru', q.e], ['Początek II semestru', q.b], ['Koniec roku szkolnego', q.c]])}
   <div class="row"><span class="mu">${q.own ? 'Daty ustawione przez Ciebie.' : 'Używane są daty domyślne. Ustaw własne.'}</span><button class="p" id="sm">Ustaw daty semestrów i końca roku</button></div></section>
  <section class="card"><h2>Dyscyplina</h2><p>Limit nagan dyrektora do decyzji o zawieszeniu lub wyrzuceniu: <b>${dirLimit()}</b></p>
   <div class="row"><span class="mu">Przeliczniki: 3 / 2 / 2 (na stałe w kodzie)</span><button class="p" id="lim">Zmień limit (2 lub 3)</button></div></section>
  <section class="card"><h2>Oceny</h2><p>Maksymalna waga oceny: <b>${MAXW()}</b></p>
   <div class="row"><button class="g" id="cat">Kategorie ocen i wagi</button><button class="g" id="mw">Maksymalna waga oceny</button></div></section>
  <section class="card"><h2>Dane i bezpieczeństwo</h2><p>Kopia zapasowa, autoblokada (obecnie: ${lockMin() ? lockMin() + ' min' : 'wyłączona'}), powiadomienia i PIN.</p>
   <div class="row"><button class="g" id="dn">Kopia zapasowa i autoblokada</button><button class="g" id="pn">Zmień PIN</button></div></section>
  <section class="card"><h2>Sąd Szkolny</h2><p>Sędzia: <b>${esc(judgeName())}</b>. Odwołania do rozpatrzenia: <b>${(D.appeals || []).filter(apOpen).length}</b>.</p>
   <div class="row"><button class="g" id="jn">Ustaw imię i nazwisko sędziego</button><button class="p" id="gc">Otwórz Sąd Szkolny</button></div></section>
  <section class="card"><h2>O aplikacji</h2><p>E-dziennik <b>${esc(APP_VERSION)}</b>. Numeracja: v1.xx.xx.</p>
   <div class="row"><button class="g" id="ab">Lista zmian</button></div></section></div>`;
  $('#sm').onclick = semModal;
  $('#lim').onclick = limModal;
  $('#cat').onclick = () => { tab = 'grade_categories'; Fl = {q:'',c:''}; view(); };
  $('#mw').onclick = maxModal;
  $('#dn').onclick = settingsModal;
  $('#pn').onclick = pinChange;
  $('#jn').onclick = judgeNameModal;
  $('#gc').onclick = () => { tab = 'court'; view(); };
  $('#ab').onclick = aboutModal;
}

/* ---------- Edycja / usuwanie z dowolnego widoku, historia i kosz ---------- */
function bindActs() {
  document.querySelectorAll('[data-ea]').forEach(b => b.onclick = () => { const [k, id] = b.dataset.ea.split('|'); openForm(k, id); });
  document.querySelectorAll('[data-da]').forEach(b => b.onclick = () => { const [k, id] = b.dataset.da.split('|'); delRec(k, id); });
  document.querySelectorAll('[data-dec]').forEach(b => b.onclick = () => decisionModal(b.dataset.dec));
  document.querySelectorAll('[data-ap]').forEach(b => b.onclick = () => { const [k, id] = b.dataset.ap.split('|'); pismoForm({student_id: ((D[k] || []).find(x => x.id === id) || {}).student_id, target_type: k, target_id: id}); });
  document.querySelectorAll('[data-ac]').forEach(b => b.onclick = () => judgeModal(b.dataset.ac));
  document.querySelectorAll('[data-court]').forEach(b => b.onclick = () => { tab = 'court'; view(); });
  document.querySelectorAll('[data-ex]').forEach(b => b.onclick = () => excuseAbs(b.dataset.ex));
  document.querySelectorAll('[data-ru]').forEach(b => b.onclick = () => useReward(b.dataset.ru));
  document.querySelectorAll('[data-rw]').forEach(b => b.onclick = () => { const [k, sid] = b.dataset.rw.split('|'); openForm('rewards', null, {student_id: sid, kind: k}); });
}
function collect(t, id, out = []) {
  (DEP[t] || []).forEach(([dt, col]) => (D[dt] || []).filter(r => r[col] === id).forEach(r => { out.push({t: dt, row: r}); collect(dt, r.id, out); }));
  return out;
}
const desc = (t, r) => cellsOf(r, t).join(' · ').slice(0, 140);
const logH = (t, action, id, row, deps) => sb.from('history').insert({tbl: t, action, rec_id: id, label: desc(t, row), data: {row: clean(row), deps: (deps||[]).map(d => ({t: d.t, row: clean(d.row)}))}});
function delRec(key, id) {
  const lk = delGuard(key, id); if (lk) return msg(lk);
  const t = T[key].t || key, r = (D[t]||[]).find(x => x.id === id);
  const warn = {classes:' Usunie to też powiązanych uczniów, plan, lekcje, oceny, frekwencję, uwagi, wpisy dyscyplinarne i kary.', students:' Usunie to też oceny, frekwencję, uwagi, wpisy dyscyplinarne, kary administracyjne i odwołania do Sądu Szkolnego tego ucznia.', subjects:' Usunie to też powiązane oceny, plan i lekcje.', grades:' Jeśli ocena ma poprawę, zostanie usunięta razem z nią.', discipline:' Jeśli wpis powstał z automatycznego przeliczenia, wcześniejsze wpisy znów staną się aktywne.', appeals:' Usunięcie sprawy nie zmienia zaskarżonej decyzji ani wprowadzonych wyrokiem zmian.'}[t] || '';
  ask('Na pewno usunąć ten wpis?' + warn + (t === 'penalties' && r && caseN(r) > 1 ? ' Pozostałe kary z tego wpisu zostaną zachowane.' : '') + ' Możesz go przywrócić w zakładce „Historia i kosz”.', async () => {
    const deps = collect(t, id);
    if (t === 'discipline') {
      const src = D.discipline.filter(x => x.converted_into === id);
      if (src.length) {
        const { error } = await sb.from('discipline').update({active: true, converted_into: null}).in('id', src.map(x => x.id));
        if (error) return msg('Nie udało się przywrócić wcześniejszych wpisów: ' + error.message);
      }
    }
    const { error } = await sb.from(t).delete().eq('id', id);
    if (error) return msg('Nie udało się usunąć: ' + error.message);
    if (r) await logH(t, 'usunięto', id, r, deps);
    toast('Usunięto wpis. Możesz go przywrócić w „Historia i kosz”.');
    await Promise.all(TABLES.map(load)); view();
  });
}
async function restore(h) {
  if (h.action === 'edycja') {
    const { error } = await sb.from(h.tbl).update(h.data.row).eq('id', h.rec_id);
    if (error) return msg('Nie udało się cofnąć zmiany: ' + error.message);
  } else {
    const all = [{t: h.tbl, row: h.data.row}, ...(h.data.deps || [])].sort((a, b) => (a.row.converted_into ? 1 : 0) - (b.row.converted_into ? 1 : 0));
    for (const x of all) {
      const { error } = await sb.from(x.t).upsert(x.row, {onConflict: 'id'});
      if (error) return msg('Nie udało się przywrócić: ' + error.message);
    }
  }
  await sb.from('history').delete().eq('id', h.id);
  await Promise.all(TABLES.map(load)); view(); toast('Przywrócono.');
}
function histV(m) {
  const hs = D.history || [];
  m.innerHTML = `<div class="f np"><span class="mu">Ostatnie zmiany i usunięte wpisy (do 300). Usunięte wpisy można przywrócić, a edycje cofnąć.</span><button class="g" id="hc">Wyczyść historię</button></div>
  ${hs.length ? `<div class="w"><table><tr><th>Kiedy</th><th>Tabela</th><th>Akcja</th><th>Opis</th><th class="np"></th></tr>${hs.map(h=>`<tr><td>${esc(new Date(h.at).toLocaleString('pl'))}</td><td>${esc((T[h.tbl]||{}).l||h.tbl)}</td><td>${esc(h.action)}</td><td style="white-space:normal">${esc(h.label)}</td><td class="np ra"><button class="e" data-r="${h.id}">${h.action==='edycja'?'Cofnij zmianę':'Przywróć'}</button><button class="d" data-x="${h.id}">Usuń wpis</button></td></tr>`).join('')}</table></div>` : '<div class="w empty">' + ic('history', 28) + '<b>Historia jest pusta</b><span>Tu pojawią się usunięte wpisy i edycje.</span></div>'}`;
  m.querySelectorAll('[data-r]').forEach(b => b.onclick = () => restore(hs.find(h => h.id === b.dataset.r)));
  m.querySelectorAll('[data-x]').forEach(b => b.onclick = () => ask('Usunąć ten wpis z historii? Nie będzie można go już przywrócić.', async () => { await sb.from('history').delete().eq('id', b.dataset.x); await load('history'); view(); }));
  $('#hc').onclick = () => ask('Wyczyścić całą historię? Usuniętych wpisów nie będzie można już przywrócić.', async () => {
    const { error } = await sb.from('history').delete().not('id', 'is', null);
    if (error) return msg('Nie udało się wyczyścić: ' + error.message);
    await load('history'); view();
  }, 'Tak, wyczyść');
}
// groups: [{key, rows, defs, add}]
function listModal(title, groups, extras) {
  const any = groups.some(g => g.rows.length);
  const body = (any ? `<div class="w"><table>${groups.map(g => g.rows.map(r => `<tr><td style="white-space:normal">${esc(cellsOf(r,g.key).join(' · '))}</td><td class="ra"><button class="e" data-e="${g.key}|${r.id}">Edytuj</button><button class="d" data-d="${g.key}|${r.id}">Usuń</button></td></tr>`).join('')).join('')}</table></div>` : '<p class="mtxt mu">Brak wpisów w tym dniu.</p>')
    + `<div class="ma"><button class="g" id="cl">Zamknij</button>${groups.map((g,i)=>`<button class="p" data-a="${i}">${ic('plus', 16)}${g.add.replace(/^\+ /, '')}</button>`).join('')}${(extras||[]).map((x,i)=>`<button class="g" data-xx="${i}">${esc(x.t)}</button>`).join('')}</div>`;
  const o = modal(title, body);
  o.querySelector('#cl').onclick = () => closeM(o);
  o.querySelectorAll('[data-xx]').forEach(b => b.onclick = () => { closeM(o); extras[+b.dataset.xx].fn(); });
  o.querySelectorAll('[data-a]').forEach(b => b.onclick = () => { const g = groups[+b.dataset.a]; closeM(o); openForm(g.key, null, g.defs); });
  o.querySelectorAll('[data-e]').forEach(b => b.onclick = () => { const [k, id] = b.dataset.e.split('|'); closeM(o); openForm(k, id); });
  o.querySelectorAll('[data-d]').forEach(b => b.onclick = () => { const [k, id] = b.dataset.d.split('|'); closeM(o); delRec(k, id); });
}

/* ---------- Pulpit (z przypomnieniami) ---------- */
function startV() {
  const t = today(), tm = ymd(new Date(Date.now()+864e5)), wd = new Date().getDay(), end = ymd(new Date(Date.now()+7*864e5)), soon = ymd(new Date(Date.now()+3*864e5));
  const ch = D.lessons.filter(l => l.date === t);
  const pl = planFor(t).filter(r => r.weekday === wd).sort((a,b)=>a.lesson_no-b.lesson_no);
  const plan = pl.map(r => {
    const x = ch.find(l => l.class_id === r.class_id && l.lesson_no === r.lesson_no);
    const rp = replacedBy(t, r); return [r.lesson_no, lbl('subjects',r.subject_id) + ttExtra(r), lbl('classes',r.class_id), r.room||'', x ? x.status + (x.topic ? ': '+x.topic : '') : (rp ? 'zastąpiona: ' + rp.title : '—')];
  });
  const ev = D.events.filter(e => e.date >= t && e.date <= end).sort((a,b)=>a.date.localeCompare(b.date));
  const evn = D.events.filter(e => e.date === t || e.date === tm).concat((D.tt_once || []).filter(x => x.date === t || x.date === tm).map(x => ({date: x.date, kind: x.kind, title: x.title})));
  const al = txt => `<div class="al" role="status">${ic('alert', 20)}<div>${txt}</div></div>`;
  const banner = evn.length ? al(`<b>Przypomnienie:</b> ${evn.map(e=>esc((e.date===t?'dziś':'jutro')+' – '+e.kind+': '+e.title)).join('; ')}`) : '';
  const nd = needDec();
  const banner2 = nd.length ? al(`<b>Wymagana decyzja dyscyplinarna</b> (limit nagan dyrektora: ${dirLimit()}):${nd.map(s=>` ${esc(s.last_name+' '+s.first_name)} (${dirNag(s.id).length}) <button class="p sm np" data-dec="${s.id}">Podejmij decyzję</button>`).join('')}`) : '';
  const pen = D.penalties.filter(r => pOpen(r) && r.due && r.due <= soon).sort((a,b)=>a.due.localeCompare(b.due));
  const penOver = pen.filter(r => r.due < t);
  const banner3 = penOver.length ? al(`<b>Kary administracyjne po terminie:</b> ${penOver.length}. Do zapłaty łącznie: ${esc(zl(penOver.reduce((s,r)=>s+pDue(r),0)))}.`) : '';
  const ul = D.lessons.filter(l => l.status !== 'odbyta' && l.date > t && l.date <= end).sort((a,b)=>a.date.localeCompare(b.date));
  const up = ul.map(l => [l.date, l.lesson_no||'', lbl('classes',l.class_id), lbl('subjects',l.subject_id), l.status, l.note||'']);
  const gl = [...D.grades].sort((a,b)=>b.date.localeCompare(a.date)).slice(0,5);
  const gr = gl.map(g => [g.date, lbl('students',g.student_id), lbl('subjects',g.subject_id), g.value, g.kind]);
  const nl = [...D.notes].sort((a,b)=>b.date.localeCompare(a.date)).slice(0,5);
  const nt = nl.map(n => [n.date, lbl('students',n.student_id), n.kind, n.content]);
  const apo = (D.appeals || []).filter(apOpen), banner4 = apo.length ? al(`<b>Sąd Szkolny:</b> odwołania do rozpatrzenia: ${apo.length}. <button class="p sm np" data-court="1">Otwórz Sąd Szkolny</button>`) : '';
  const cards = [
    ['Lekcje dziś', plan.length, 'według planu zajęć', ''],
    ['Terminy w tym tygodniu', ev.length, evn.length ? evn.length + ' dziś lub jutro' : 'nic pilnego', ''],
    ['Kary otwarte', D.penalties.filter(pOpen).length, penOver.length ? penOver.length + ' po terminie' : 'wszystkie w terminie', penOver.length ? 'er' : ''],
    ['Do decyzji', nd.length, 'nagany dyrektora ≥ ' + dirLimit(), nd.length ? 'er' : ''],
    ['Odwołania w sądzie', apo.length, apo.length ? 'czekają na wyrok' : 'brak spraw w toku', apo.length ? 'er' : '']];
  const stats = `<div class="stats s5">${cards.map(c => `<div class="sc ${c[3]}"><div class="v">${c[1]}</div><div class="l">${c[0]}</div><div class="s">${c[2]}</div></div>`).join('')}</div>`;
  const sec = (h, body) => `<section class="sec"><h2>${h}</h2>${body}</section>`;
  return `${banner}${banner2}${banner3}${banner4}${stats}
  <div class="grid2">${sec('Dziś, ' + t + ' – lekcje', tb(['Nr','Przedmiot','Klasa','Sala','Zmiany / temat'],plan.concat(onceOn(t).map(x => [x.lesson_no || '', '◆ ' + x.title + (onceTime(x) ? ' ' + onceTime(x) : ''), x.class_id ? lbl('classes', x.class_id) : 'wszystkie klasy', x.room || '', x.kind + (x.mode === ONCE_REPL ? ' (zamiast lekcji)' : '')])),pl.map(r=>['timetable',r.id]).concat(onceOn(t).map(x => ['tt_once', x.id]))))}
  ${sec('Terminarz na najbliższy tydzień', tb(['Data','Rodzaj','Tytuł','Klasa','Przedmiot'],ev.map(e=>[e.date,e.kind,e.title,e.class_id?lbl('classes',e.class_id):'',e.subject_id?lbl('subjects',e.subject_id):'']),ev.map(e=>['events',e.id])))}</div>
  ${sec('Kary administracyjne: termin w ciągu 3 dni lub po terminie', tb(['Termin','Uczeń','Rodzaj','Do zapłaty','Stan'],pen.map(r=>[r.due,lbl('students',r.student_id),r.kind,isMoney(r)?zl(pDue(r)):'',pSt(r)]),pen.map(r=>['penalties',r.id])))}
  <div class="grid2">${sec('Zastępstwa i odwołania w najbliższym tygodniu', tb(['Data','Nr','Klasa','Przedmiot','Status','Notatka'],up,ul.map(l=>['lessons',l.id])))}
  ${sec('Ostatnie oceny', tb(['Data','Uczeń','Przedmiot','Ocena','Rodzaj'],gr,gl.map(g=>['grades',g.id])))}</div>
  ${sec('Ostatnie uwagi i wiadomości', tb(['Data','Uczeń','Rodzaj','Treść'],nt,nl.map(n=>['notes',n.id])))}`;
}
function remind() {
  const t = today(), tm = ymd(new Date(Date.now()+864e5));
  const ev = D.events.filter(e => e.date === t || e.date === tm);
  const pe = D.penalties.filter(p => pOpen(p) && p.due && (p.due === t || p.due === tm));
  const hr = (D.appeals || []).filter(a => apOpen(a) && a.hearing_date && (a.hearing_date === t || a.hearing_date === tm));
  if ((!ev.length && !pe.length && !hr.length) || !('Notification' in window) || Notification.permission !== 'granted' || ls('rem') === t) return;
  ls('rem', t);
  const lines = ev.map(e => (e.date === t ? 'Dziś' : 'Jutro') + ': ' + e.kind + ' ' + e.title).concat(pe.map(p => (p.due === t ? 'Dziś' : 'Jutro') + ' termin kary: ' + p.kind + ' – ' + lbl('students', p.student_id))).concat(hr.map(a => (a.hearing_date === t ? 'Dziś' : 'Jutro') + ' rozprawa Sądu Szkolnego: ' + lbl('students', a.student_id)));
  try { new Notification('E-dziennik – terminarz', {body: lines.join('\n')}); } catch (e) {}
}

/* ---------- Kalendarz miesięczny (kliknij dzień: lekcje, wydarzenia i terminy kar; dodawanie, edycja, usuwanie) ---------- */
function calV(m) {
  const y = month.getFullYear(), mo = month.getMonth(), n = new Date(y,mo+1,0).getDate(), off = (new Date(y,mo,1).getDay()+6)%7;
  let h = `<div class="bar np"><div class="bl"><button class="g" id="pm">‹ Poprzedni</button><b>${MN[mo]} ${y}</b><button class="g" id="nm">Następny ›</button></div><div class="br"><button class="g" id="pr">Drukuj / PDF</button></div></div>
  <div class="w"><table class="cal"><tr>${['Pn','Wt','Śr','Cz','Pt','So','Nd'].map(d=>`<th>${d}</th>`).join('')}</tr><tr>`;
  for (let i = 0; i < off; i++) h += '<td></td>';
  for (let d = 1; d <= n; d++) {
    const ds = ymd(new Date(y,mo,d));
    h += `<td tabindex="0" data-day="${ds}" class="${ds===today()?'td':''}"><b>${d}</b>`
      + D.events.filter(e=>e.date===ds).map(e=>`<div class="ev">★ ${esc(e.kind+': '+e.title)}</div>`).join('')
      + D.penalties.filter(p=>p.due===ds&&pOpen(p)).map(p=>`<div class="ev">⚖ termin: ${esc(p.kind+' – '+lbl('students',p.student_id))}</div>`).join('')
      + (D.appeals||[]).filter(a=>a.hearing_date===ds&&apOpen(a)).map(a=>`<div class="ev">⚖ rozprawa: ${esc(lbl('students',a.student_id))}</div>`).join('')
      + (D.tt_once||[]).filter(x=>x.date===ds).map(x=>`<div class="ev">${isSpecial(x)?'✦':'◆'} ${esc(x.title)}${x.class_id?' ('+esc(lbl('classes',x.class_id))+')':''}</div>`).join('')
      + D.lessons.filter(l=>l.date===ds).sort((a,b)=>(a.lesson_no||0)-(b.lesson_no||0)).map(l =>
      `<div class="${l.status!=='odbyta'?'ch':''}">${l.lesson_no||''} ${esc(lbl('subjects',l.subject_id))} ${esc(lbl('classes',l.class_id))}${l.status!=='odbyta'?' ('+l.status+')':''}</div>`).join('') + '</td>';
    if ((off+d)%7 === 0 && d < n) h += '</tr><tr>';
  }
  m.innerHTML = h + '</tr></table></div>';
  $('#pm').onclick = () => { month = new Date(y,mo-1,1); view(); };
  $('#nm').onclick = () => { month = new Date(y,mo+1,1); view(); };
  $('#pr').onclick = () => print();
  const dayM = ds => listModal('Dzień: ' + ds, [
    {key:'lessons', rows:D.lessons.filter(l => l.date === ds).sort((a,b)=>(a.lesson_no||0)-(b.lesson_no||0)), defs:{date:ds}, add:'+ Lekcja'},
    {key:'events', rows:D.events.filter(e => e.date === ds), defs:{date:ds}, add:'+ Wydarzenie'},
    {key:'penalties', rows:D.penalties.filter(p => p.due === ds), defs:{due:ds}, add:'+ Kara (termin)'},
    {key:'appeals', rows:(D.appeals||[]).filter(a => a.hearing_date === ds), defs:{}, add:'+ Odwołanie (Sąd)'},
    {key:'tt_once', rows:(D.tt_once||[]).filter(x => x.date === ds), defs:{date:ds}, add:'+ Zajęcia jednorazowe'}],
    [{t:'Odwołaj / zastępstwo tego dnia', fn:() => quickChanges({from:ds, to:ds})}, {t:'Tematy z planu tego dnia', fn:() => topicsFromPlan(ds)}]);
  m.querySelectorAll('td[data-day]').forEach(td => { td.onclick = () => dayM(td.dataset.day); td.onkeydown = e => { if (e.key === 'Enter') dayM(td.dataset.day); }; });
}

/* ---------- Obliczenia (oceny i poprawy liczą się wszystkie, każda ze swoją wagą; respektują wybrany semestr) ---------- */
function num(v) { let n = parseFloat(v); if (isNaN(n)) return null; if (/\+/.test(v)) n += .5; if (/-/.test(v)) n -= .25; return n; }
/* Sposób liczenia poprawy oceny w średniej: 'replace' (domyślnie: poprawa zastępuje ocenę poprawianą), 'both' (obie liczą się razem), 'best' (liczy się wyższa z dwóch) */
function corrMode() { const s = D.settings && D.settings[0]; return (s && s.corr_mode) || ls('corrmode') || 'replace'; }
function corrNote() { return {replace: 'Poprawa doda drugą ocenę. Do średniej będzie liczona tylko poprawa (poprzednia ocena zostaje w dzienniku, ale się nie liczy).', both: 'Poprawa doda drugą ocenę, obie będą liczone do średniej.', best: 'Poprawa doda drugą ocenę. Do średniej będzie liczona wyższa z dwóch.'}[corrMode()]; }
// z listy ocen zostawia te, które liczą się do średniej (wg wybranego sposobu); poprawę i ocenę poprawianą rozpatruje tylko wtedy, gdy obie są na liście (np. w wybranym semestrze)
function effGrades(list) {
  const mode = corrMode(); if (mode === 'both') return list;
  const ids = new Map(list.map(g => [g.id, g])), corr = new Map();
  list.forEach(g => { if (g.correction_of && !g.annulled && ids.has(g.correction_of)) corr.set(g.correction_of, g); });
  return list.filter(r => {
    if (r.correction_of) {
      const o = ids.get(r.correction_of); if (mode !== 'best' || !o || o.annulled) return true;
      const a = num(r.value), b = num(o.value); return a === null || b === null || !(b > a);   // gorsza poprawa nie liczy się
    }
    const c = corr.get(r.id); if (!c) return true;
    if (mode === 'replace') return false;
    const a = num(r.value), b = num(c.value); return a === null || b === null || a > b;       // 'best': oryginał liczy się tylko gdy jest wyższy
  });
}
async function setCorrMode(v) {
  ls('corrmode', v);   // zawsze zapisz na tym urządzeniu; jeśli baza ma kolumnę corr_mode (schema_update_v17.sql), zapis jest wspólny dla wszystkich urządzeń
  const s = D.settings && D.settings[0];
  const { error } = await (s ? sb.from('settings').update({corr_mode: v}).eq('owner', s.owner) : sb.from('settings').insert({corr_mode: v}));
  if (!error) await load('settings');
  toast(error ? 'Zapisano na tym urządzeniu. Aby działało wszędzie, uruchom schema_update_v17.sql.' : 'Zapisano sposób liczenia poprawy.'); view();
}
const subjAvg = sid => { const g = {}; effGrades(D.grades.filter(r => !r.annulled && r.student_id === sid && (r.kind||'cząstkowa') === 'cząstkowa' && okSem(r))).forEach(r => { const n = num(r.value); if (n === null) return; (g[r.subject_id] ||= {s:0,w:0}); g[r.subject_id].s += n*r.weight; g[r.subject_id].w += r.weight; }); return Object.entries(g).map(([k,v]) => [k, v.s/v.w]); };
const att = sid => { const a = D.attendance.filter(r => r.student_id === sid && okSem(r)), ex = attAgg(a); return {n:a.length, pct:ex.den>0?Math.round(100*ex.num/ex.den):null, cnt:STAT.map(s=>a.filter(r=>r.status===s).length), w:[ex.num,ex.den], ex}; };

/* ---------- Wykresy (SVG) ---------- */
const svgW = (inner, W, H, label) => `<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(label)}" style="width:100%;max-width:560px;height:auto">${inner}</svg>`;
function lineSvg(pts, lo, hi, label) {
  if (!pts.length) return '<div class="em">Brak danych do wykresu.</div>';
  const W = 520, H = 170, p = 30, xs = i => pts.length > 1 ? p + i*(W-2*p)/(pts.length-1) : W/2, ys = v => H-p-(v-lo)*(H-2*p)/(hi-lo);
  let g = '';
  for (let v = lo; v <= hi; v++) g += `<line x1="${p}" x2="${W-p}" y1="${ys(v)}" y2="${ys(v)}" style="stroke:var(--bd)"/><text x="${p-6}" y="${ys(v)+4}" text-anchor="end" font-size="11" style="fill:var(--mu)">${v}</text>`;
  const d = pts.map((q,i) => (i?'L':'M') + xs(i).toFixed(1) + ' ' + ys(q.y).toFixed(1)).join('');
  const dots = pts.map((q,i) => `<circle cx="${xs(i).toFixed(1)}" cy="${ys(q.y).toFixed(1)}" r="4" style="fill:var(--ac)"><title>${esc(q.t)}</title></circle>`).join('');
  return svgW(g + `<path d="${d}" fill="none" stroke-width="2" style="stroke:var(--ac)"/>` + dots, W, H, label);
}
function barSvg(items, max, label, unit) {
  if (!items.length) return '<div class="em">Brak danych do wykresu.</div>';
  const W = 520, H = 170, p = 30, bw = (W-2*p)/items.length;
  const b = items.map((q,i) => { const h = (H-2*p)*q.v/max, x = p + i*bw + bw*.15; return `<rect x="${x.toFixed(1)}" y="${(H-p-h).toFixed(1)}" width="${(bw*.7).toFixed(1)}" height="${h.toFixed(1)}" rx="3" style="fill:var(--ac)"><title>${esc(q.l+': '+q.v+(unit||''))}</title></rect><text x="${(x+bw*.35).toFixed(1)}" y="${H-p+14}" text-anchor="middle" font-size="10" style="fill:var(--mu)">${esc(String(q.l).slice(0,7))}</text>`; }).join('');
  return svgW(`<line x1="${p}" x2="${W-p}" y1="${H-p}" y2="${H-p}" style="stroke:var(--bd)"/>` + b, W, H, label);
}

/* ---------- Statystyki (z wykresami, dyscypliną, karami i kartą ucznia) ---------- */
function statsV(m) {
  if (!SC || !D.classes.find(c => c.id === SC)) SC = (D.classes[0]||{}).id || '';
  const st = D.students.filter(s => s.class_id === SC).sort((a,b)=>a.last_name.localeCompare(b.last_name,'pl'));
  const rows = st.map(s => { const a = att(s.id), av = mean(subjAvg(s.id).map(x=>x[1])); return {s, av, a, n: D.notes.filter(n=>n.student_id===s.id&&!n.annulled).length}; });
  const tot = rows.reduce((x,r)=>[x[0]+r.a.w[1], x[1]+r.a.w[0]],[0,0]);
  const cb = rows.filter(r => r.av !== null).map(r => ({l: r.s.last_name, v: +r.av.toFixed(2)}));
  let h = `<div class="f np"><label>Klasa<select id="sc">${D.classes.map(c=>`<option value="${c.id}"${c.id===SC?' selected':''}>${esc(c.name)}</option>`).join('')}</select></label>
   <label>Uczeń (szczegóły)<select id="ss"><option value="">—</option>${st.map(s=>`<option value="${s.id}"${s.id===SS?' selected':''}>${esc(s.last_name+' '+s.first_name)}</option>`).join('')}</select></label><button class="g" id="pr">Drukuj / PDF</button></div>
  <h2>Klasa: ${esc(lbl('classes',SC))}</h2><p>Uczniów: <b>${st.length}</b>. Średnia klasy: <b>${f2(mean(rows.map(r=>r.av).filter(v=>v!==null)))}</b>. Frekwencja klasy: <b>${tot[0]?Math.round(100*tot[1]/tot[0])+'%':'—'}</b>.</p>
  ${tb(['Uczeń','Średnia','Frekwencja','Zwolnienia z części lekcji (czas)','Zwolnienia całe / wycieczki','Plusy / minusy (niewymienione)','NB / NP','Uwagi/wiadomości','Dyscyplina (aktywne)','Kary otwarte'], rows.map(r=>[r.s.last_name+' '+r.s.first_name, f2(r.av), r.a.pct===null?'—':r.a.pct+'%', r.a.ex.partN ? r.a.ex.partN + ' (' + fmtMin(r.a.ex.partEx) + ')' : '', (r.a.ex.fullN || r.a.ex.tripN) ? r.a.ex.fullN + ' / ' + r.a.ex.tripN : '', (() => { const q = mkStats(r.s.id); return q.plus || q.minus ? q.plus + ' / ' + q.minus : ''; })(), (() => { const q = mkStats(r.s.id); return q.nb || q.np ? q.nb + ' / ' + q.np : ''; })(), r.n, discSum(r.s.id), penSum(r.s.id)]), rows.map(r=>['students',r.s.id]))}
  <h2>Średnie uczniów w klasie</h2><div class="w" style="padding:8px">${barSvg(cb, 6, 'Średnie uczniów w klasie')}</div>`;
  if (SS && st.find(s => s.id === SS)) {
    const a = att(SS), sa = subjAvg(SS);
    const gp = D.grades.filter(g => !g.annulled && g.student_id === SS && (g.kind||'cząstkowa') === 'cząstkowa' && okSem(g) && num(g.value) !== null).sort((x,y)=>x.date.localeCompare(y.date)).map(g => ({y: num(g.value), t: g.date+' '+lbl('subjects',g.subject_id)+': '+g.value}));
    const am = {};
    D.attendance.filter(r => r.student_id === SS && okSem(r)).forEach(r => { const k = r.date.slice(0,7); const w = attW(r), q = (am[k] ||= {n:0,p:0}); q.n += w[1]; q.p += w[0]; });
    const ab = Object.keys(am).sort().filter(k => am[k].n > 0).map(k => ({l: k, v: Math.round(100*am[k].p/am[k].n)}));
    const dr = D.discipline.filter(r => r.student_id === SS && okSem(r)).sort((x,y)=>x.date.localeCompare(y.date));
    const pr = D.penalties.filter(r => r.student_id === SS && okSem(r)).sort((x,y)=>x.date.localeCompare(y.date));
    h += `<h2>Uczeń: ${esc(lbl('students',SS))} <button class="p sm np" id="kt">Karta ucznia (PDF)</button> <button class="g sm np" id="kp">Profil ucznia</button></h2><p>Średnia ogólna: <b>${f2(mean(sa.map(x=>x[1])))}</b>. Frekwencja: <b>${a.pct===null?'—':a.pct+'%'}</b>. Dyscyplina (aktywne): <b>${esc(discSum(SS))}</b>. Kary otwarte: <b>${esc(penSum(SS))}</b>.</p>
    ${tb(['Przedmiot','Średnia ważona'], sa.map(x=>[lbl('subjects',x[0]), x[1].toFixed(2)]))}
    ${tb(STAT, [a.cnt])}${attExtra(a)}${attSpecialTb(SS)}
    <h2>Oceny, aktywność i oznaczenia</h2>${mkSumHtml(SS)}
    ${tb(['Przedmiot','Rodzaj','Ocena'], D.grades.filter(g=>!g.annulled&&g.student_id===SS&&g.kind&&g.kind!=='cząstkowa'&&okSem(g)).map(g=>[lbl('subjects',g.subject_id),g.kind,g.value]))}
    <h2>Wpisy dyscyplinarne</h2>${tb(['Data','Rodzaj','Status','Powód'], dr.map(r=>[r.date,r.kind,discSt(r),r.reason||'']), dr.map(r=>['discipline',r.id,apBtn('discipline',r)]))}
    <h2>Kary administracyjne</h2>${tb(['Data','Rodzaj','Termin','Do zapłaty','Stan','Powód'], pr.map(r=>[r.date,r.kind,r.due||'',isMoney(r)?zl(pDue(r)):'',pSt(r),r.reason||'']), pr.map(r=>['penalties',r.id,apBtn('penalties',r)]))}
    <h2>Sąd Szkolny: odwołania</h2>${apTable(D.appeals.filter(a=>a.student_id===SS&&okSem({date:a.filed_date})))}
    <h2>Oceny cząstkowe w czasie</h2><div class="w" style="padding:8px">${lineSvg(gp, 1, 6, 'Oceny cząstkowe w czasie')}</div>
    <h2>Frekwencja według miesięcy (%)</h2><div class="w" style="padding:8px">${barSvg(ab, 100, 'Frekwencja według miesięcy', '%')}</div>`;
  }
  m.innerHTML = h;
  $('#sc').onchange = e => { SC = e.target.value; SS = ''; statsV(m); };
  $('#ss').onchange = e => { SS = e.target.value; statsV(m); };
  $('#pr').onclick = () => print();
  if ($('#kt')) $('#kt').onclick = () => card(SS);
  if ($('#kp')) $('#kp').onclick = () => openProfile(SS);
  bindActs();
}
window.onafterprint = () => { document.body.classList.remove('pc'); $('#pc').innerHTML = ''; };
function card(sid) {
  const s = D.students.find(x => x.id === sid); if (!s) return;
  const a = att(sid), sa = subjAvg(sid), q = semR();
  const per = SEM === '1' ? 'I semestr (' + q.a + ' – ' + q.e + ')' : SEM === '2' ? 'II semestr (' + q.b + ' – ' + q.c + ')' : 'cały rok (' + q.a + ' – ' + q.c + ')';
  const gs = D.grades.filter(g => !g.annulled && g.student_id === sid && okSem(g)).sort((x,y)=>x.date.localeCompare(y.date));
  $('#pc').innerHTML = `<h1>Karta ucznia: ${esc(s.last_name+' '+s.first_name)}</h1><p>Klasa: ${esc(lbl('classes',s.class_id))}. Okres: ${esc(per)}. Wydruk: ${today()}.</p>
  <h2>Średnie ważone</h2>${tb(['Przedmiot','Średnia'], sa.map(x=>[lbl('subjects',x[0]), x[1].toFixed(2)]))}<p>Średnia ogólna: ${f2(mean(sa.map(x=>x[1])))}</p>
  <h2>Oceny</h2>${tb(['Data','Przedmiot','Kategoria','Rodzaj','Ocena','Waga','Poprawa'], gs.map(g=>[g.date,lbl('subjects',g.subject_id),g.category_id?lbl('grade_categories',g.category_id):'',g.kind,g.value,g.weight,poprawa(g)]))}
  <h2>Frekwencja</h2><p>Frekwencja: ${a.pct===null?'—':a.pct+'%'}.</p>${tb(STAT,[a.cnt])}${attExtra(a)}${attSpecialTb(sid)}
  <h2>Aktywność i oznaczenia</h2>${mkSumHtml(sid)}${(D.marks||[]).filter(x=>x.student_id===sid&&x.kind!=='plus'&&x.kind!=='minus'&&x.status!=='cofnięty'&&okSem(x)).length ? tb(['Data','Przedmiot','Oznaczenie','Status','Opis'], (D.marks||[]).filter(x=>x.student_id===sid&&x.kind!=='plus'&&x.kind!=='minus'&&x.status!=='cofnięty'&&okSem(x)).sort((a,b)=>a.date.localeCompare(b.date)).map(x=>[x.date,lbl('subjects',x.subject_id),x.kind,nbOpen(x)?'do uzupełnienia':x.status,x.description||''])) : ''}
  <h2>Dyscyplina</h2><p>Aktywne: ${esc(discSum(sid))}</p>${tb(['Data','Rodzaj','Status','Powód'], D.discipline.filter(r=>r.student_id===sid&&okSem(r)).sort((x,y)=>x.date.localeCompare(y.date)).map(r=>[r.date,r.kind,discSt(r),r.reason||'']))}
  <h2>Kary administracyjne</h2><p>Otwarte: ${esc(penSum(sid))}</p>${tb(['Data','Rodzaj','Termin','Kwota','Wpłacono','Stan','Opis'], D.penalties.filter(r=>r.student_id===sid&&okSem(r)).sort((x,y)=>x.date.localeCompare(y.date)).map(r=>[r.date,r.kind,r.due||'',isMoney(r)?zl(r.amount):'',isMoney(r)?zl(r.paid):'',pSt(r),r.details||r.reason||'']))}
  <h2>Uwagi i wiadomości</h2>${tb(['Data','Rodzaj','Treść','Stan'], D.notes.filter(n=>n.student_id===sid&&okSem(n)).sort((x,y)=>x.date.localeCompare(y.date)).map(n=>[n.date,n.kind,n.content,n.annulled?'umorzona':'']))}
  <h2>Sąd Szkolny: odwołania</h2>${tb(['Nr sprawy','Złożono','Dotyczy','Zaskarżona decyzja','Status','Wyrok','Zmiany'], D.appeals.filter(a=>a.student_id===sid&&okSem({date:a.filed_date})).sort((x,y)=>String(x.filed_date).localeCompare(String(y.filed_date))).map(a=>[a.case_no||'',a.filed_date,a.target_kind||'',a.target_label||'',a.status,a.decision||'',a.changes||'']))}`;
  document.body.classList.add('pc');
  setTimeout(() => print(), 150);
}

/* ---------- Widoki z tabelą (dodawanie, edycja, usuwanie w modalach; filtry; eksport) ---------- */
function cell(r, f) {
  const [k,, ty] = f, v = r[k];
  if (ty === 'check') return v ? 'tak' : '';
  if (ty.startsWith('ref:') || ty.startsWith('oref:')) return v || ty.startsWith('ref:') ? lbl(ty.split(':')[1], v) : '';
  if (ty.includes('|')) return (ty.slice(4).split(',').find(o => o.startsWith(v+'|')) || '').split('|')[1] || v;
  return v ?? '';
}
const cellsOf = (r, key = tab) => { const c = T[key]; return c.f.map(f => cell(r,f)).concat((c.x||[]).map(x => x[1](r) ?? '')); };
function input(f, er, key, defs) {
  const [k, l, ty, d] = f, v = er ? er[k] : (defs && k in defs ? defs[k] : d), at = `data-f="${k}"`;
  if (ty === 'check') return `<label class="ck" ${at}><input type="checkbox" name="${k}" ${v?'checked':''}>${l}</label>`;
  if (ty === 'area') return `<label class="full" ${at}>${l}<textarea name="${k}" rows="4" ${AREQ.includes(k)?'required':''}>${esc(v ?? '')}</textarea></label>`;
  let h;
  if (ty.startsWith('ref:') || ty.startsWith('oref:')) {
    const rt = ty.split(':')[1], opt = ty.startsWith('oref:');
    h = `<select name="${k}" ${opt?'':'required'}>${opt?'<option value="">—</option>':''}${(D[rt]||[]).slice().sort((a,b)=>lbl(rt,a.id).localeCompare(lbl(rt,b.id),'pl')).map(r=>`<option value="${r.id}"${r.id===v?' selected':''}>${esc(lbl(rt,r.id) + (rt === 'students' ? absTag(r.id) : ''))}</option>`).join('')}</select>`;
  } else if (ty.startsWith('sel:')) {
    const opts = ty.slice(4).split(',');
    if (v !== null && v !== undefined && v !== '' && !opts.some(o => o.split('|')[0] === String(v))) opts.unshift(String(v));   // wartość spoza listy (np. dawna „inna kara”) nie jest po cichu zmieniana
    h = `<select name="${k}">${opts.map(o=>{const [x,t]=o.split('|');return `<option value="${esc(x)}"${String(x)===String(v)?' selected':''}>${esc(key === 'penalties' && k === 'kind' ? pkLabel(x) : key === 'rewards' && k === 'kind' ? rkLabel(x) : (t||x))}</option>`}).join('')}</select>`;
  } else {
    const req = ty === 'date' || (ty === 'text' && !OPT.includes(k)) || (ty === 'number' && !['lessons','changes','attendance'].includes(key));
    const rng = key === 'grade_categories' && k === 'weight' ? `min="1" max="${MAXW()}"` : ty === 'fnum' ? 'step="0.01" min="0"' : ty === 'onum' ? 'min="1" max="20" step="1"' : '';
    h = `<input name="${k}" type="${ty==='odate'?'date':ty==='otime'?'time':(ty==='fnum'||ty==='onum')?'number':ty}" value="${esc(v ?? (ty==='date'?today():''))}" ${req?'required':''} ${rng}>`;
  }
  return `<label ${at}>${l}${h}</label>`;
}

/* ---------- Sortowanie i grupowanie (wg dodania, uczniów, klas, rodzaju…) ---------- */
const has = (c, ...ks) => ks.some(k => c.f.some(f => f[0] === k));
const clsOf = r => r.class_id || (D.students.find(s => s.id === r.student_id) || {}).class_id;
const gkey = {
  student: r => r.student_id ? lbl('students', r.student_id) : (r.last_name ? r.last_name + ' ' + r.first_name : '— bez ucznia —'),
  class: r => { const id = clsOf(r); return id ? lbl('classes', id) : '— bez klasy —'; },
  subject: r => r.subject_id ? lbl('subjects', r.subject_id) : '— bez przedmiotu —',
  kind: r => r.kind || '—',
  status: r => r.status || '—',
  month: r => (r.date || '').slice(0, 7) || '—',
  case: r => { if (!r.case_id) return 'Pojedyncze kary'; const n = caseN(r); return lbl('students', r.student_id) + ' · ' + r.date + ' · ' + n + (n === 1 ? ' kara' : n < 5 ? ' kary' : ' kar'); },
  class_subject: r => { const id = clsOf(r); return (id ? lbl('classes', id) : '— bez klasy —') + ' → ' + (r.subject_id ? lbl('subjects', r.subject_id) : '— bez przedmiotu —'); },
  week: r => { const m = monOf(r.date || today()); return 'Tydzień od ' + m + ' (nr ' + isoWeek(m) + ')'; },
  date: r => r.date ? r.date + ' · ' + WDN[wdOf(r.date)] : '—'
};
const added = r => String(r.created_at || r.at || '');
const sorters = {
  added: (a, b) => added(b).localeCompare(added(a)),
  added_asc: (a, b) => added(a).localeCompare(added(b)),
  date: (a, b) => String(b.date || '').localeCompare(String(a.date || '')),
  date_asc: (a, b) => String(a.date || '').localeCompare(String(b.date || '')),
  student: (a, b) => gkey.student(a).localeCompare(gkey.student(b), 'pl'),
  class: (a, b) => gkey.class(a).localeCompare(gkey.class(b), 'pl'),
  kind: (a, b) => String(a.kind || a.status || '').localeCompare(String(b.kind || b.status || ''), 'pl'),
  subject: (a, b) => gkey.subject(a).localeCompare(gkey.subject(b), 'pl') || String(a.date || '').localeCompare(String(b.date || ''))
};
function sortOpts(c) {
  const o = [['','Sortuj: domyślnie'],['added','Sortuj: ostatnio dodane'],['added_asc','Sortuj: najdawniej dodane']];
  if (has(c, 'date')) o.push(['date','Sortuj: data (najnowsze)'], ['date_asc','Sortuj: data (najstarsze)']);
  if (has(c, 'student_id', 'last_name')) o.push(['student','Sortuj: uczeń A–Z']);
  if (has(c, 'class_id', 'student_id')) o.push(['class','Sortuj: klasa A–Z']);
  if (has(c, 'kind', 'status')) o.push(['kind','Sortuj: rodzaj / status']);
  if (has(c, 'subject_id')) o.push(['subject','Sortuj: przedmiot A–Z']);
  return o;
}
function groupOpts(c) {
  const o = [['','Grupuj: bez grupowania']];
  if (has(c, 'student_id', 'last_name')) o.push(['student','Grupuj: uczniowie']);
  if (has(c, 'class_id', 'student_id')) o.push(['class','Grupuj: klasy']);
  if (has(c, 'subject_id')) o.push(['subject','Grupuj: przedmioty']);
  if (has(c, 'kind')) o.push(['kind','Grupuj: rodzaj']);
  if (has(c, 'status')) o.push(['status','Grupuj: status']);
  if (has(c, 'subject_id') && has(c, 'class_id', 'student_id')) o.push(['class_subject','Grupuj: klasa → przedmiot']);
  if (has(c, 'date')) o.push(['month','Grupuj: miesiące'], ['week','Grupuj: tygodnie'], ['date','Grupuj: dni']);
  if (c === T.penalties) o.push(['case','Grupuj: wpisy (zbiorcze)']);
  return o;
}
function rowsF() {
  const c = T[tab], t = c.t || tab;
  const rs = (D[t]||[]).filter(c.fl || (() => 1)).filter(okSem).filter(r => {
    const cl = r.class_id || (D.students.find(s => s.id === r.student_id)||{}).class_id;
    return (!Fl.c || cl === undefined || cl === Fl.c) && (!Fl.q || cellsOf(r).join(' ').toLowerCase().includes(Fl.q.toLowerCase()))
      && (!Fl.sub || r.subject_id === undefined || r.subject_id === Fl.sub) && (!Fl.t || (Fl.t === 'brak' ? (r.status === 'odbyta' && !r.topic) : !!r.topic));
  });
  if (Fl.s && sorters[Fl.s]) return rs.sort(sorters[Fl.s]);
  return rs.sort((a,b) => { for (const k of c.s) { if (a[k] === b[k]) continue; const r = (a[k] ?? '') > (b[k] ?? '') ? 1 : -1; return c.asc ? r : -r; } return 0; });
}
function gen(m) {
  const c = T[tab];
  m.innerHTML = `<div class="bar np"><div class="bl"><button class="p" id="add">${ic('plus', 16)}Dodaj wpis</button>${tab==='grades'||tab==='attendance'?'<button class="g" id="bk">Wstawianie seryjne</button>' + (tab==='grades'?'<button class="g" id="bkc" title="Wpisz poprawy dla wielu uczniów naraz">Poprawy seryjne</button>':'') + (tab==='attendance'?'<button class="g" id="ad">Widok dnia</button><button class="g" id="mex" title="Usprawiedliw wiele nieobecności naraz, np. choroba">Usprawiedliw masowo</button>':''):''}${tab==='students'?'<button class="g" id="imp">Import z CSV</button>':''}${tab==='discipline'?'<button class="g" id="dec">Decyzja: zawieszenie / wyrzucenie</button>':''}${tab==='lessons'?'<button class="g" id="tfp">Tematy z planu</button>':''}${tab==='lessons'||tab==='changes'?'<button class="g" id="qcb">Odwołania / zastępstwa na okres</button>':''}</div>
  <div class="br"><label class="sf">${ic('search', 16)}<input id="q" type="search" placeholder="Szukaj w tabeli…" aria-label="Szukaj w tabeli" value="${esc(Fl.q)}"></label>
  <select id="cf" aria-label="Klasa"><option value="">Wszystkie klasy</option>${D.classes.map(x=>`<option value="${x.id}"${Fl.c===x.id?' selected':''}>${esc(x.name)}</option>`).join('')}</select>
  ${has(c,'subject_id')?`<select id="sf2" aria-label="Przedmiot" title="Filtr przedmiotu"><option value="">Wszystkie przedmioty</option>${D.subjects.slice().sort((a,b)=>a.name.localeCompare(b.name,'pl')).map(x=>`<option value="${x.id}"${Fl.sub===x.id?' selected':''}>${esc(x.name)}</option>`).join('')}</select>`:''}${tab==='lessons'?`<select id="tfl" aria-label="Tematy" title="Filtr tematów"><option value="">Wszystkie lekcje</option><option value="brak"${Fl.t==='brak'?' selected':''}>Bez tematu (do uzupełnienia)</option><option value="jest"${Fl.t==='jest'?' selected':''}>Z tematem</option></select>`:''}
  <select id="so" aria-label="Sortowanie" title="Sortowanie">${sortOpts(c).map(([v,t])=>`<option value="${v}"${(Fl.s||'')===v?' selected':''}>${t}</option>`).join('')}</select>
  <select id="gb" aria-label="Grupowanie" title="Grupowanie">${groupOpts(c).map(([v,t])=>`<option value="${v}"${(Fl.g||'')===v?' selected':''}>${t}</option>`).join('')}</select>
  <button type="button" class="g" id="csv">Eksport CSV</button><button type="button" class="g" id="pr">Drukuj / PDF</button></div></div>
  <div class="rc np"><span id="rc"></span> <span id="gct"></span></div><div id="gr"></div><div class="w" id="tb"></div><div id="ex"></div>`;
  $('#add').onclick = () => openForm(tab, null);
  if ($('#bk')) $('#bk').onclick = tab === 'attendance' ? bulkAtt : bulk;
  if ($('#bkc')) $('#bkc').onclick = bulkCorrect;
  if ($('#ad')) $('#ad').onclick = () => attDayModal();
  if ($('#mex')) $('#mex').onclick = () => massExcuse(Fl.c ? {class_id: Fl.c} : null);
  if ($('#imp')) $('#imp').onclick = importStudents;
  if ($('#dec')) $('#dec').onclick = decPick;
  $('#q').oninput = e => { Fl.q = e.target.value; draw(); };
  $('#cf').onchange = e => { Fl.c = e.target.value; draw(); };
  $('#so').onchange = e => { Fl.s = e.target.value; draw(); };
  $('#gb').onchange = e => { Fl.g = e.target.value; COLL = new Set(); draw(); };
  if ($('#sf2')) $('#sf2').onchange = e => { Fl.sub = e.target.value; draw(); };
  if ($('#tfl')) $('#tfl').onchange = e => { Fl.t = e.target.value; draw(); };
  if ($('#tfp')) $('#tfp').onclick = () => topicsFromPlan();
  if ($('#qcb')) $('#qcb').onclick = () => quickChanges();
  $('#csv').onclick = csv;
  $('#pr').onclick = () => print();
  draw();
}
// pole wielokrotnego wyboru (klasy lub uczniowie) – przy dodawaniu nowego wpisu
function multiHtml(f, defs) {
  const k = f[0], dv = defs && defs[k], pre = dv ? (Array.isArray(dv) ? dv : [dv]) : [];
  if (k === 'class_id') return `<fieldset class="chk full"><legend>Klasy (zaznacz jedną lub więcej)</legend>${D.classes.slice().sort((a,b)=>a.name.localeCompare(b.name,'pl')).map(c => `<label class="ck"><input type="checkbox" name="mc" value="${c.id}"${pre.includes(c.id)?' checked':''}>${esc(c.name)}</label>`).join('')}</fieldset>`;
  return `<fieldset class="chk full"><legend>Uczniowie (zaznacz jednego lub wielu)</legend>${D.classes.slice().sort((a,b)=>a.name.localeCompare(b.name,'pl')).map(c => {
    const st = D.students.filter(s => s.class_id === c.id).sort((a,b)=>a.last_name.localeCompare(b.last_name,'pl'));
    return st.length ? `<div class="cg"><label class="ck"><input type="checkbox" data-cls="${c.id}"><b>${esc(c.name)}</b> <span class="mu">(cała klasa)</span></label><div class="cs">${st.map(s => `<label class="ck"><input type="checkbox" name="mc" value="${s.id}" data-c="${c.id}"${pre.includes(s.id)?' checked':''}>${esc(s.last_name+' '+s.first_name)}${isAbsent(s.id) ? ' <span class="bd er">nieobecny dziś</span>' : ''}</label>`).join('')}</div></div>` : '';
  }).join('')}</fieldset>`;
}
function openForm(key, id, defs) {
  if (key === 'penalties' && !id) return penaltyForm(defs);
  if (key === 'appeals' && !id) return pismoForm(defs);
  const c = T[key], t = c.t || key, er = id && (D[t]||[]).find(r => r.id === id);
  if (!er) defs = {...lastDef(key), ...(defs || {})};
  if (key === 'grades' && !D.grade_categories.length) return msg('Najpierw dodaj kategorie ocen w zakładce „Kategorie ocen”.');
  const mk = !er && MULTI[key];
  const tp = key === 'notes' && D.templates.length ? `<label class="full">Szablon<select id="tpl"><option value="">— wybierz szablon —</option>${D.templates.map(x=>`<option value="${x.id}">${esc(x.kind+': '+x.text)}</option>`).join('')}</select></label>` : '';
  const dh = key === 'discipline' ? `<p class="em full hint">Możesz dodać dowolny wpis niezależnie od historii ucznia. Dodatkowe pola (np. data zawieszenia) pojawiają się po wybraniu rodzaju.</p>`
    : key === 'penalties' ? `<p class="em full hint">Pola kwoty, aresztu i czasu pojawiają się po wybraniu rodzaju kary. Uczeń w areszcie ma nieobecności z tych dni automatycznie usprawiedliwione.</p>`
    : key === 'tt_once' ? `<p class="em full hint">Zajęcia jednorazowe są widoczne tylko w wybranej dacie i nie zmieniają planu stałego. „Zamiast zwykłej lekcji” tylko oznacza zwykłą lekcję w tym dniu jako zastąpioną, a w innych tygodniach plan wraca bez zmian. Bez zaznaczenia klasy wpis dotyczy wszystkich klas.</p>`
    : mk ? `<p class="em full hint">Zaznaczenie kilku pozycji doda ten sam wpis każdej z nich.</p>` : '';
  const body = c.f.map(f => mk && f[0] === mk ? multiHtml(f, defs) : input(f, er, key, defs)).join('');
  const o = modal(er ? 'Edytuj wpis' : 'Dodaj wpis', `<form id="af" class="mf">${tp}${body}${dh}<div class="ma"><button type="button" class="g" id="cx">Anuluj</button>${er?'':'<button type="button" class="g" id="ag" title="Zapisz i otwórz kolejny formularz z tymi samymi danymi">Dodaj i następny</button>'}<button class="p">${er?'Zapisz zmiany':'Dodaj'}</button></div></form>`);
  const f = o.querySelector('#af');
  ttFormHook(o, f, key, !!er);
  if (key === 'penalties' || key === 'discipline') docBasisAttach(f);
  if (!er && ABS_KEYS.includes(key)) absLive(o, f);
  f.onsubmit = e => save(e, key, id);
  const ag = o.querySelector('#ag');
  if (ag) ag.onclick = () => { f.dataset.again = '1'; if (!f.reportValidity()) { delete f.dataset.again; return; } if (f.requestSubmit) f.requestSubmit(); else f.querySelector('button.p').click(); };
  o.querySelector('#cx').onclick = () => closeM(o);
  // pola warunkowe: pojawiają się po wybraniu odpowiedniej opcji
  const upd = () => {
    const g = k => { const el = f.elements[k]; return !el ? undefined : el.type === 'checkbox' ? el.checked : el.value; };
    c.f.forEach(fd => {
      if (!fd[4]) return;
      const ok = !!fd[4](g), lab = f.querySelector(`[data-f="${fd[0]}"]`);
      if (!lab) return;
      lab.hidden = !ok;
      lab.querySelectorAll('input,select,textarea').forEach(x => { x.disabled = !ok; });
    });
  };
  f.addEventListener('input', upd); f.addEventListener('change', upd); upd();
  f.querySelectorAll('[data-cls]').forEach(x => x.onchange = () => f.querySelectorAll(`[data-c="${x.dataset.cls}"]`).forEach(y => { y.checked = x.checked; }));
  const sel = o.querySelector('#tpl');
  if (sel) sel.onchange = () => { const x = D.templates.find(q => q.id === sel.value); if (x) { f.elements.content.value = x.text; f.elements.kind.value = x.kind; upd(); } };
}
function draw() {
  const c = T[tab], rs = rowsF();
  const rc = $('#rc'); if (rc) rc.textContent = 'Wpisów: ' + rs.length;
  const cols = c.f.length + (c.x || []).length + 1;
  const rowHtml = (r, gi) => `<tr${gi === undefined ? '' : ' data-gi="' + gi + '"' + (COLL.has(GN[gi]) ? ' hidden' : '')}>${cellsOf(r).map((v, i) => `<td${c.f[i] && c.f[i][2] === 'area' ? ' class="lt"' : ''}>${fmt(v)}</td>`).join('')}<td class="np ra">${tab==='students'?`<button class="p sm" data-pf="${r.id}">Profil</button>`:''}${tab==='attendance'&&r.status==='nieobecny'?`<button class="p sm" data-ex="${r.id}" title="Zmień nieobecność na usprawiedliwioną">Usprawiedliw</button>`:''}${tab==='penalties'?`<button class="e" data-pa="${r.id}" title="Dodaj kolejną karę do tego wpisu">+ Kara do wpisu</button>${caseN(r)>1?`<button class="d" data-pc="${r.id}" title="Usuń wszystkie kary z tego wpisu">Usuń cały wpis</button>`:''}`:''}${tab==='penalties'&&pOpen(r)?`<button class="e" data-pd="${r.id}">Wykonana</button>${isMoney(r)?`<button class="e" data-pp="${r.id}">Wpłata</button>`:''}`:''}${tab==='grades'&&r.can_correct&&!r.correction_of&&!D.grades.some(x=>x.correction_of===r.id)?`<button class="e" data-c="${r.id}">Popraw</button>`:''}${(tab==='penalties'||tab==='notes'||tab==='discipline'||tab==='grades')?apBtn(tab,r):''}${['penalties','appeals'].includes(tab)?'':`<button class="e" data-cp="${r.id}" title="Dodaj nowy wpis na podstawie tego">Kopiuj</button>`}<button class="e" data-e="${r.id}">Edytuj</button><button class="d" data-d="${r.id}">Usuń</button></td></tr>`;
  let body;
  if (Fl.g && gkey[Fl.g]) {
    const gs = {};
    rs.forEach(r => { (gs[gkey[Fl.g](r)] ||= []).push(r); });
    const names = Object.keys(gs).sort((a, b) => /^(month|week|date)$/.test(Fl.g) ? b.localeCompare(a) : a.localeCompare(b, 'pl'));
    GN = names;
    body = names.map((n, i) => `<tr class="gh" data-gh="${i}" tabindex="0"><td colspan="${cols}"><span class="gar">${COLL.has(n) ? '▸' : '▾'}</span> <b>${esc(n)}</b> <span class="bd mu">${gs[n].length}</span></td></tr>` + gs[n].map(r => rowHtml(r, i)).join('')).join('');
  } else { GN = []; body = rs.map(r => rowHtml(r)).join(''); }
  $('#tb').innerHTML = rs.length ? `<table><tr>${c.f.map(f=>`<th>${f[1]}</th>`).join('')}${(c.x||[]).map(x=>`<th>${x[0]}</th>`).join('')}<th class="np"></th></tr>${body}</table>` : '<div class="empty">' + ic('plus', 28) + '<b>Brak wpisów</b><span>Dodaj pierwszy przyciskiem „Dodaj wpis”.</span></div>';
  $('#gr').innerHTML = tab === 'timetable' ? ttView() : tab === 'grades' ? marksStrip() : '';
  $('#tb').hidden = tab === 'timetable' && (TW.mode === 'week' || TW.mode === 'day');
  const gct = $('#gct'); if (gct) gct.innerHTML = Fl.g && gkey[Fl.g] && rs.length ? '<button class="g sm" id="gx1">Zwiń grupy</button> <button class="g sm" id="gx2">Rozwiń grupy</button>' : '';
  let ex = '';
  if (tab === 'grades') {
    const g = {};
    effGrades(rs.filter(r => !r.annulled && (r.kind||'cząstkowa') === 'cząstkowa')).forEach(r => { const n = num(r.value); if (n === null) return; const k = r.student_id+'|'+r.subject_id; (g[k] ||= {s:0,w:0}); g[k].s += n*r.weight; g[k].w += r.weight; });
    ex = '<h2>Średnie ważone (oceny cząstkowe; ' + {replace: 'poprawa zastępuje ocenę poprawianą', both: 'poprawy liczone razem z ocenami poprawianymi', best: 'przy poprawie liczy się wyższa ocena'}[corrMode()] + ')</h2>' + tb(['Uczeń','Przedmiot','Średnia'], Object.entries(g).map(([k,v]) => { const [a,b] = k.split('|'); return [lbl('students',a), lbl('subjects',b), (v.s/v.w).toFixed(2)]; }).sort((x,y)=>x[0].localeCompare(y[0],'pl')||x[1].localeCompare(y[1],'pl')));
  }
  if (tab === 'discipline') {
    const nd = needDec();
    ex = `<h2>Przeliczniki (automatyczne)</h2><div class="f np"><span>3 upomnienia wychowawcy → nagana wychowawcy. 2 nagany wychowawcy → upomnienie dyrektora. 2 upomnienia dyrektora → nagana dyrektora. ${dirLimit()} nagany dyrektora → decyzja o zawieszeniu (na czas określony lub nieokreślony) albo wyrzuceniu ze szkoły. Przeliczone wpisy zostają w historii ze statusem „przeliczone”.</span><button class="g" id="lim">Zmień limit nagan dyrektora</button></div>`
      + (nd.length ? `<h2>Wymagana decyzja</h2><div class="f alert">${nd.map(s=>`<span>${esc(s.last_name+' '+s.first_name)} (nagany dyrektora: ${dirNag(s.id).length})</span><button class="p sm np" data-dec="${s.id}">Podejmij decyzję</button>`).join(' ')}</div>` : '');
  }
  if (tab === 'penalties') {
    const op = rs.filter(pOpen), od = op.filter(r => r.due && r.due < today()), by = {};
    op.forEach(r => { (by[r.student_id] ||= {n:0,s:0}); by[r.student_id].n++; by[r.student_id].s += pDue(r); });
    ex = `<h2>Podsumowanie</h2><p>Otwarte kary: <b>${op.length}</b>. Po terminie: <b>${od.length}</b>. Do zapłaty łącznie: <b>${esc(zl(op.reduce((s,r)=>s+pDue(r),0)))}</b>.</p>`
      + (od.length ? '<h2>Po terminie</h2>' + tb(['Uczeń','Rodzaj','Termin','Do zapłaty'], od.map(r=>[lbl('students',r.student_id),r.kind,r.due,isMoney(r)?zl(pDue(r)):'']), od.map(r=>['penalties',r.id])) : '')
      + '<h2>Otwarte kary według uczniów</h2>' + tb(['Uczeń','Liczba otwartych kar','Do zapłaty'], Object.entries(by).map(([k,v]) => [lbl('students',k), v.n, zl(v.s)]).sort((x,y)=>x[0].localeCompare(y[0],'pl')));
  }
  if (tab === 'rewards') ex = rewardsTabEx();
  if (tab === 'grade_categories') {
    ex = `<h2>Maksymalna waga oceny</h2><div class="f np"><span>Waga kategorii może wynosić od 1 do <b>${MAXW()}</b>.</span><button class="g" id="mw">Zmień maksymalną wagę</button></div>`;
  }
  if (tab === 'templates' && !D.templates.length) ex = '<div class="f np"><span>Brak szablonów.</span><button class="p" id="seed">Dodaj przykładowe szablony</button></div>';
  $('#ex').innerHTML = ex;
  if ($('#mw')) $('#mw').onclick = maxModal;
  if ($('#lim')) $('#lim').onclick = limModal;
  if ($('#seed')) $('#seed').onclick = async () => {
    const r = [['uwaga','Brak zeszytu lub przyborów'],['uwaga','Przeszkadza w prowadzeniu lekcji'],['uwaga','Brak zadania domowego'],['pochwała','Aktywność na lekcji'],['pochwała','Bardzo dobra praca na lekcji'],['pochwała','Pomoc koledze'],['wiadomość','Proszę o kontakt w sprawie postępów dziecka']].map(([kind,text]) => ({kind,text}));
    const { error } = await sb.from('templates').insert(r);
    if (error) return msg('Nie udało się dodać: ' + error.message);
    await load('templates'); view();
  };
  document.querySelectorAll('#tb [data-e]').forEach(b => b.onclick = () => openForm(tab, b.dataset.e));
  document.querySelectorAll('#tb [data-c]').forEach(b => b.onclick = () => correct(b.dataset.c));
  document.querySelectorAll('#tb [data-d]').forEach(b => b.onclick = () => delRec(tab, b.dataset.d));
  document.querySelectorAll('#tb [data-pd]').forEach(b => b.onclick = () => markDone(b.dataset.pd));
  document.querySelectorAll('#tb [data-pp]').forEach(b => b.onclick = () => payModal(b.dataset.pp));
  document.querySelectorAll('#tb [data-pf]').forEach(b => b.onclick = () => openProfile(b.dataset.pf));
  document.querySelectorAll('#tb [data-pa]').forEach(b => b.onclick = () => penaltyForm({add_to: b.dataset.pa}));
  document.querySelectorAll('#tb [data-pc]').forEach(b => b.onclick = () => delCase(b.dataset.pc));
  document.querySelectorAll('#ex [data-dec]').forEach(b => b.onclick = () => decisionModal(b.dataset.dec));
  bindActs();
  bindDrawExtra();
  document.querySelectorAll('#gr td[data-n]').forEach(td => td.onclick = () => {
    const wd = +td.dataset.d, n = +td.dataset.n;
    listModal(['','Poniedziałek','Wtorek','Środa','Czwartek','Piątek'][wd] + ', lekcja ' + n, [{key:'timetable', rows:D.timetable.filter(r => !r.week_start && r.weekday === wd && r.lesson_no === n && (!Fl.c || r.class_id === Fl.c)), defs:{weekday: wd, lesson_no: n, class_id: Fl.c || undefined}, add:'+ Dodaj lekcję'}]);
  });
}
function grid() {
  const rs = D.timetable.filter(r => !r.week_start && (!Fl.c || r.class_id === Fl.c));
  let h = '<tr><th></th>' + DAYS.map(d => `<th>${d.split('|')[1]}</th>`).join('') + '</tr>';
  for (let n = 1; n <= 8; n++) h += `<tr><td><b>${n}</b></td>` + [1,2,3,4,5].map(d => `<td class="gc" data-d="${d}" data-n="${n}" title="Kliknij, aby dodać, edytować lub usunąć">${rs.filter(r=>r.weekday===d&&r.lesson_no===n).map(r=>esc(lbl('subjects',r.subject_id)+(Fl.c?'':' '+lbl('classes',r.class_id))+(r.room?' (s. '+r.room+')':'')+ttExtra(r))).join('<br>')}</td>`).join('') + '</tr>';
  return `<div class="w"><table>${h}</table></div>`;
}
async function save(e, key, id) {
  e.preventDefault();
  const c = T[key], t = c.t || key, o = {}, er = id && (D[t]||[]).find(r => r.id === id), mk = !id && MULTI[key];
  const again = !id && e.target.dataset && e.target.dataset.again === '1';
  if (e.target.dataset) delete e.target.dataset.again;
  c.f.forEach(([k,,ty]) => {
    if (k === mk) return;
    const el = e.target.elements[k];
    if (!el || el.disabled) { o[k] = ty === 'check' ? false : null; return; }   // pola ukryte (warunkowe) nie są zapisywane
    o[k] = ty === 'check' ? el.checked : el.value === '' ? null : (ty === 'number' || ty === 'fnum' || ty === 'onum' || ty.includes('|')) ? +el.value : el.value;
  });
  if (o.legal_basis == null && !(er && 'legal_basis' in er)) delete o.legal_basis;   // zgodność ze starszym schematem bazy
  let ids = [null];
  if (mk) {
    ids = [...e.target.querySelectorAll('input[name=mc]:checked')].map(x => x.value);
    if (!ids.length) {
      if (c.f.find(f => f[0] === mk)[2].startsWith('oref:')) ids = [null];
      else return msg(mk === 'class_id' ? 'Zaznacz co najmniej jedną klasę.' : 'Zaznacz co najmniej jednego ucznia.');
    }
  }
  if (key === 'timetable' && o.week_start) o.week_start = monOf(o.week_start);
  if ((key === 'timetable' || key === 'tt_once') && o.start_time && o.end_time && o.end_time <= o.start_time) return msg('Godzina zakończenia musi być późniejsza niż godzina rozpoczęcia.');
  if (key === 'attendance') { const ae = attPrep(o, id); if (ae) return msg(ae); }
  if (key === 'tt_once') {
    o.title = String(o.title || '').trim();
    if (!o.title) return msg('Podaj nazwę zajęć lub wydarzenia.');
    if (o.mode === ONCE_REPL && !o.lesson_no) return msg('Aby zastąpić zwykłą lekcję, podaj numer lekcji (lub zakres numerów).');
    if (!o.lesson_no) o.lesson_to = null;
    if (o.lesson_to && o.lesson_to < o.lesson_no) return msg('Numer lekcji „do” nie może być mniejszy niż „od”.');
    if (o.lesson_to === o.lesson_no) o.lesson_to = null;
  }
  let auto = false;
  if (key === 'grades') {
    if (o.kind === 'cząstkowa') {
      const cat = D.grade_categories.find(x => x.id === o.category_id);
      if (!cat) return msg('Wybierz kategorię oceny.');
      o.weight = er && er.category_id === o.category_id ? er.weight : cat.weight;
    } else { o.category_id = null; o.weight = 1; o.can_correct = false; }
  }
  if (key === 'grade_categories' && (o.weight < 1 || o.weight > MAXW())) return msg('Waga musi mieścić się w zakresie od 1 do ' + MAXW() + '.');
  if (key === 'discipline') {
    if (o.kind === 'zawieszenie') {
      if (!o.until && !o.indefinite) return msg('Przy zawieszeniu podaj datę końca albo zaznacz zawieszenie bezterminowe.');
    } else { o.until = null; o.indefinite = false; }
  }
  if (key === 'penalties') {
    if (MONEY.includes(o.kind)) {
      if (!(o.amount > 0)) return msg('Podaj kwotę kary (większą od zera).');
      if (o.paid == null) o.paid = 0;
      if (o.paid > o.amount) return msg('Wpłacono więcej, niż wynosi kara.');
      if (o.status !== 'umorzona' && o.paid >= o.amount) o.status = 'wykonana';
      if (o.status === 'wykonana') o.paid = o.amount;
    } else { o.amount = null; o.paid = 0; }
    if (PERIOD_K.includes(o.kind)) {
      if (ARREST_K.includes(o.kind) && !o.arrest_from) return msg('Podaj datę rozpoczęcia aresztu.');
      if (o.arrest_from && o.arrest_to && o.arrest_to < o.arrest_from) return msg('Data „do” nie może być wcześniejsza niż „od”.');
    } else { o.arrest_from = null; o.arrest_to = null; }
    if (!HOURS_K.includes(o.kind)) o.hours = null;
    if (o.status === 'wykonana' && !o.done_date) o.done_date = today();
    if (o.status === 'nałożona' || o.status === 'w trakcie') o.done_date = null;
  }
  if (key === 'rewards') {
    if (o.points == null) o.points = 0;
    if (o.points < 0) return msg('Punkty nie mogą być ujemne.');
    if (o.status === 'wykorzystana' && !o.used_date) o.used_date = today();
    if (o.status !== 'wykorzystana') o.used_date = null;
  }
  if (key === 'attendance' && o.status === 'nieobecny' && inArrest(o.student_id, o.date)) {
    o.status = 'usprawiedliwiony'; o.note = (o.note ? o.note + ' – ' : '') + ARR_NOTE; auto = true;
  }
  if (!id && ABS_KEYS.includes(key) && !(key === 'notes' && o.kind === 'wiadomość') && !e.target._absOk && absList(mk ? ids : [o.student_id]).length) {
    const fm = e.target, what = key === 'grades' ? 'ocenę' : key === 'notes' ? (o.kind === 'pochwała' ? 'pochwałę' : 'uwagę') : key === 'discipline' ? 'dyscyplinę' : key === 'rewards' ? 'nagrodę' : 'karę';
    return absGuard(mk ? ids : [o.student_id], what, () => { if (again) fm.dataset.again = '1'; absSubmit(fm); });
  }
  const out = mk ? ids.map(i => ({...o, [mk]: i})) : [o];
  const { error } = await (id ? sb.from(t).update(o).eq('id', id) : sb.from(t).insert(out));
  if (error) return msg('Nie udało się zapisać: ' + error.message);
  if (id && er) await logH(t, 'edycja', id, er);
  closeM(e.target.closest('.ov'));
  const sids = (key === 'discipline' || key === 'penalties') ? (mk ? ids : [o.student_id]) : [];
  let notes = [], ex = 0;
  if (key === 'discipline' && !o.skip_rules) for (const sid of sids) notes.push(...await applyRules(sid));
  if (key === 'penalties' && ARREST_K.includes(o.kind)) {
    await load('penalties');
    for (const sid of sids) ex += await excuseArrest(sid);
    if (ex) await load('attendance');
  }
  await Promise.all([load(t), load('history')]); view();
  toast((id ? 'Zapisano zmiany.' : out.length > 1 ? 'Dodano wpisów: ' + out.length + '.' : 'Dodano wpis.')
    + (ex ? ' Nieobecności z dni aresztu (' + ex + ') oznaczono jako usprawiedliwione.' : '')
    + (auto ? ' Nieobecność usprawiedliwiona pobytem w areszcie.' : ''));
  if (!id) rememberLast(key, o, ids, mk);
  if (again) {
    const keep = {};
    c.f.forEach(([k,, ty]) => {
      if (AGAIN_DROP.includes(k) || ty === 'area') return;
      if (k === mk) { if (mk === 'class_id') keep[k] = ids.filter(Boolean); return; }
      if (o[k] !== null && o[k] !== undefined && o[k] !== false) keep[k] = o[k];
    });
    if (key === 'lessons' && o.lesson_no) keep.lesson_no = o.lesson_no + 1;
    openForm(key, null, keep);
  }
  if (notes.length) msg(notes.join(' '));
}
async function saveSet(p) {
  const s = D.settings[0];
  const { error } = await (s ? sb.from('settings').update(p).eq('owner', s.owner) : sb.from('settings').insert(p));
  if (error) { msg('Nie udało się zapisać ustawień: ' + error.message + '. Czy uruchomiono schema_update_v10.sql (albo 2_AKTUALIZACJA_istniejacej_bazy.sql)?'); return false; }
  await load('settings'); return true;
}
function maxModal() {
  const o = modal('Maksymalna waga oceny', `<form id="mf" class="mf"><label>Waga od 1 do<input type="number" name="mx" min="1" max="50" value="${MAXW()}" required></label>
  <div class="ma"><button type="button" class="g" id="cx">Anuluj</button><button class="p">Zapisz</button></div></form>`);
  o.querySelector('#cx').onclick = () => closeM(o);
  o.querySelector('#mf').onsubmit = async e => {
    e.preventDefault();
    const mx = +e.target.mx.value, big = Math.max(0, ...D.grade_categories.map(x => x.weight));
    if (mx < big) return msg('Istnieje kategoria z wagą ' + big + '. Najpierw zmień jej wagę.');
    if (!(await saveSet({max_weight: mx}))) return;
    closeM(o); view(); toast('Zapisano. Maksymalna waga: ' + mx + '.');
  };
}
// Ty wyznaczasz: początek roku, koniec I semestru, początek II semestru i koniec roku szkolnego
function semModal() {
  const q = semR();
  const o = modal('Daty semestrów i końca roku', `<form id="sf" class="mf"><label>Początek roku szkolnego<input type="date" name="a" value="${q.a}" required></label>
  <label>Koniec I semestru<input type="date" name="e" value="${q.e}" required></label>
  <label>Początek II semestru<input type="date" name="b" value="${q.b}" required></label>
  <label>Koniec roku szkolnego<input type="date" name="c" value="${q.c}" required></label>
  <p class="em full hint">Wybór „I sem.” lub „II sem.” u góry ogranicza listy, średnie, statystyki i kartę ucznia do tego okresu.</p>
  <div class="ma"><button type="button" class="g" id="df">Przywróć domyślne</button><button type="button" class="g" id="cx">Anuluj</button><button class="p">Zapisz</button></div></form>`);
  o.querySelector('#cx').onclick = () => closeM(o);
  o.querySelector('#df').onclick = () => ask('Przywrócić domyślne daty (1 września, 1 lutego, 31 sierpnia)?', async () => {
    if (!(await saveSet({year_start: null, sem1_end: null, sem2_start: null, year_end: null}))) return;
    closeM(o); view();
  }, 'Przywróć');
  o.querySelector('#sf').onsubmit = async e => {
    e.preventDefault();
    const f = e.target;
    if (!(f.a.value < f.e.value && f.e.value < f.b.value && f.b.value < f.c.value)) return msg('Daty muszą być w kolejności: początek roku, koniec I semestru, początek II semestru, koniec roku.');
    if (!(await saveSet({year_start: f.a.value, sem1_end: f.e.value, sem2_start: f.b.value, year_end: f.c.value}))) return;
    closeM(o); view(); toast('Zapisano daty semestrów i końca roku.');
  };
}

/* ---------- Kary administracyjne: szybkie akcje (wykonana, wpłata) ---------- */
function markDone(id) {
  const r = D.penalties.find(x => x.id === id);
  if (!r) return;
  ask('Oznaczyć karę „' + r.kind + '” (' + lbl('students', r.student_id) + ') jako wykonaną' + (isMoney(r) ? ' i w pełni opłaconą' : '') + '?', async () => {
    await logH('penalties', 'edycja', id, r);
    const p = {status: 'wykonana', done_date: today()};
    if (isMoney(r)) p.paid = r.amount;
    const { error } = await sb.from('penalties').update(p).eq('id', id);
    if (error) return msg('Nie udało się zapisać: ' + error.message);
    await Promise.all([load('penalties'), load('history')]); view();
    toast('Kara oznaczona jako wykonana.');
  }, 'Oznacz jako wykonaną');
}
function payModal(id) {
  const r = D.penalties.find(x => x.id === id);
  if (!r) return;
  const left = pDue(r);
  const o = modal('Wpłata: ' + esc(lbl('students', r.student_id)), `<form id="pf2" class="mf"><label>Kwota wpłaty (zł)<input type="number" name="a" step="0.01" min="0.01" max="${left}" value="${left}" required></label>
  <label>Data wpłaty<input type="date" name="d" value="${today()}" required></label>
  <p class="em full hint">Kara: ${esc(r.kind)}, kwota ${esc(zl(r.amount))}, wpłacono ${esc(zl(r.paid))}, pozostało ${esc(zl(left))}.</p>
  <div class="ma"><button type="button" class="g" id="cx">Anuluj</button><button class="p">Zapisz wpłatę</button></div></form>`);
  o.querySelector('#cx').onclick = () => closeM(o);
  o.querySelector('#pf2').onsubmit = async e => {
    e.preventDefault();
    const f = e.target, a = +f.a.value;
    if (a > left + 0.001) return msg('Wpłata nie może przekraczać kwoty pozostałej do zapłaty (' + zl(left) + ').');
    await logH('penalties', 'edycja', id, r);
    const np = Math.round(((+r.paid || 0) + a) * 100) / 100, p = {paid: np};
    if (np >= +r.amount - 0.001) { p.status = 'wykonana'; p.done_date = f.d.value; p.paid = r.amount; }
    else if (r.status === 'nałożona') p.status = 'w trakcie';
    const { error } = await sb.from('penalties').update(p).eq('id', id);
    if (error) return msg('Nie udało się zapisać wpłaty: ' + error.message);
    closeM(o); await Promise.all([load('penalties'), load('history')]); view();
    toast('Zapisano wpłatę.');
  };
}

/* ---------- Formularz: kilka kar w jednym wpisie (dla jednego lub wielu uczniów) ---------- */
function penBlock(defs) {
  return `<fieldset class="pb"><legend>Kara</legend><button type="button" class="d pbx">Usuń tę karę</button>
  <div class="mf">
   <label>Rodzaj kary<select name="kind">${pkOpts()}</select></label>
    <label class="full">Podstawa prawna (opcjonalnie, z modułu Dokumenty)<input name="legal_basis" list="dlbasis" placeholder="np. Statut szkoły, § 12"></label>
   <label>Termin wykonania / zapłaty<input type="date" name="due" value="${esc((defs && defs.due) || '')}"></label>
   <label data-w="amount">Kwota (zł)<input type="number" name="amount" step="0.01" min="0"></label>
   <label data-w="from">Od (data) – areszt / okres obowiązywania<input type="date" name="arrest_from" value="${today()}"></label>
   <label data-w="to">Do (data, opcjonalnie)<input type="date" name="arrest_to"></label>
   <label data-w="hours">Czas (godz.)<input type="number" name="hours" step="0.01" min="0"></label>
   <label class="full">Opis kary / zadanie (np. treść pracy domowej)<textarea name="details" rows="3"></textarea></label>
  </div></fieldset>`;
}
function penaltyForm(defs) {
  defs = defs || {};
  const base = defs.add_to ? D.penalties.find(r => r.id === defs.add_to) : null;
  const shared = base
    ? `<p class="mtxt full">Uczeń: <b>${esc(lbl('students', base.student_id))}</b>, data nałożenia: <b>${esc(base.date)}</b>. Dodajesz kolejne kary do tego samego wpisu.</p>`
    : `${multiHtml(['student_id'], defs)}<label>Data nałożenia<input type="date" name="date" value="${today()}" required></label><label class="full">Powód / opis zdarzenia<textarea name="reason" rows="3"></textarea></label>`;
  const o = modal(base ? 'Dodaj kary do wpisu' : 'Dodaj kary (jeden wpis, kilka kar)', `<form id="pnf" class="mf">${shared}
    <h4 class="full pbh">Kary w tym wpisie</h4><div class="full" id="pbs"></div>
    <button type="button" class="g full" id="pba">${ic('plus', 16)}Dodaj kolejną karę</button>
    <div class="ma"><button type="button" class="g" id="cx">Anuluj</button><button class="p">Zapisz kary</button></div></form>`);
  const f = o.querySelector('#pnf'), box = o.querySelector('#pbs');
  const updB = b => {
    const k = b.querySelector('[name=kind]').value, vis = {amount: MONEY.includes(k), from: PERIOD_K.includes(k), to: PERIOD_K.includes(k), hours: HOURS_K.includes(k)};
    b.querySelectorAll('[data-w]').forEach(l => { const ok = vis[l.dataset.w]; l.hidden = !ok; l.querySelectorAll('input').forEach(x => { x.disabled = !ok; }); });
  };
  const renum = () => { const bs = box.querySelectorAll('.pb'); bs.forEach((b, i) => { b.querySelector('legend').textContent = 'Kara ' + (i + 1); b.querySelector('.pbx').hidden = bs.length < 2; }); };
  const addB = () => {
    const w = document.createElement('div'); w.innerHTML = penBlock(defs);
    const b = w.firstElementChild; box.appendChild(b);
    b.addEventListener('input', () => updB(b)); b.addEventListener('change', () => updB(b));
    b.querySelector('.pbx').onclick = () => { b.remove(); renum(); };
    updB(b); renum();
  };
  addB();
  o.querySelector('#pba').onclick = addB;
  f.querySelectorAll('[data-cls]').forEach(x => x.onchange = () => f.querySelectorAll(`[data-c="${x.dataset.cls}"]`).forEach(y => { y.checked = x.checked; }));
  o.querySelector('#cx').onclick = () => closeM(o);
  absLive(o, f);
  docBasisAttach(f);
  f.onsubmit = async e => {
    e.preventDefault();
    let sids, date, reason;
    if (base) { sids = [base.student_id]; date = base.date; reason = base.reason; }
    else {
      sids = [...f.querySelectorAll('input[name=mc]:checked')].map(x => x.value);
      if (!sids.length) return msg('Zaznacz co najmniej jednego ucznia.');
      date = f.elements.date.value; reason = f.elements.reason.value || null;
    }
    const items = [];
    for (const b of box.querySelectorAll('.pb')) {
      const g = n => { const el = b.querySelector(`[name=${n}]`); return !el || el.disabled || el.value === '' ? null : el.value; };
      const kind = g('kind'), num2 = n => g(n) === null ? null : +g(n);
      const it = {kind, due: g('due'), amount: num2('amount'), hours: num2('hours'), arrest_from: g('arrest_from'), arrest_to: g('arrest_to'), details: g('details'), legal_basis: g('legal_basis')};
      if (MONEY.includes(kind) && !(it.amount > 0)) return msg('Kara „' + kind + '”: podaj kwotę większą od zera.');
      if (ARREST_K.includes(kind) && !it.arrest_from) return msg('Areszt: podaj datę rozpoczęcia.');
      if (it.arrest_from && it.arrest_to && it.arrest_to < it.arrest_from) return msg('Kara „' + kind + '”: data „do” nie może być wcześniejsza niż „od”.');
      items.push(it);
    }
    if (!f._absOk && absList(sids).length) return absGuard(sids, 'karę', () => absSubmit(f));
    const rows = [];
    sids.forEach(sid => {
      const cid = base ? (base.case_id || uid()) : uid();
      if (base && !base.case_id) base.case_id = cid;
      items.forEach(it => rows.push({student_id: sid, date, reason, kind: it.kind, due: it.due, amount: MONEY.includes(it.kind) ? it.amount : null, paid: 0, hours: it.hours, status: 'nałożona', details: it.details, arrest_from: it.arrest_from, arrest_to: it.arrest_to, case_id: cid, ...(it.legal_basis ? {legal_basis: it.legal_basis} : {})}));
    });
    if (base && base.case_id) { const { error: e0 } = await sb.from('penalties').update({case_id: base.case_id}).eq('id', base.id); if (e0) return msg('Nie udało się połączyć kar w jeden wpis: ' + e0.message); }
    const { error } = await sb.from('penalties').insert(rows);
    if (error) return msg('Nie udało się zapisać: ' + error.message);
    closeM(o);
    let ex = 0;
    if (items.some(it => ARREST_K.includes(it.kind))) { await load('penalties'); for (const sid of sids) ex += await excuseArrest(sid); if (ex) await load('attendance'); }
    await Promise.all([load('penalties'), load('history')]); view();
    toast('Dodano kar: ' + rows.length + (sids.length > 1 ? ' (uczniów: ' + sids.length + ')' : '') + '.' + (ex ? ' Nieobecności z dni aresztu (' + ex + ') oznaczono jako usprawiedliwione.' : ''));
  };
}
// usuwa wszystkie kary należące do jednego wpisu
function delCase(id) {
  const r = D.penalties.find(x => x.id === id);
  if (!r || !r.case_id) return;
  const rows = D.penalties.filter(x => x.case_id === r.case_id);
  ask('Usunąć cały wpis, czyli wszystkie kary (' + rows.length + ') ucznia ' + lbl('students', r.student_id) + ' z dnia ' + r.date + '? Możesz je przywrócić w zakładce „Historia i kosz”.', async () => {
    const { error } = await sb.from('penalties').delete().eq('case_id', r.case_id);
    if (error) return msg('Nie udało się usunąć: ' + error.message);
    for (const x of rows) await logH('penalties', 'usunięto', x.id, x, []);
    toast('Usunięto cały wpis (kar: ' + rows.length + ').');
    await Promise.all(TABLES.map(load)); view();
  });
}

/* ---------- Dyscyplina: automatyczne przeliczniki, limit, decyzje ---------- */
// Po dodaniu/edycji wpisu: 3 upomnienia wychowawcy → nagana wychowawcy, 2 nagany wychowawcy → upomnienie dyrektora,
// 2 upomnienia dyrektora → nagana dyrektora (łańcuchowo). Nagany dyrektora tylko zgłaszają potrzebę decyzji.
async function applyRules(sid) {
  const out = [];
  await load('discipline');
  for (let guard = 0; guard < 10; guard++) {
    let changed = false;
    for (const [k, n, to] of RULES) {
      const src = D.discipline.filter(r => r.student_id === sid && r.kind === k && r.active && !r.skip_rules).sort((a, b) => a.date.localeCompare(b.date) || String(a.at).localeCompare(String(b.at)));
      if (src.length >= n) {
        const use = src.slice(0, n), d = use.map(r => r.date).sort().pop();
        const { data, error } = await sb.from('discipline').insert({student_id: sid, kind: to, date: d, reason: 'Automatycznie: ' + n + ' × ' + k, auto: true}).select().single();
        if (error) { msg('Nie udało się wykonać przeliczenia: ' + error.message); return out; }
        const { error: e2 } = await sb.from('discipline').update({active: false, converted_into: data.id}).in('id', use.map(r => r.id));
        if (e2) { msg('Nie udało się oznaczyć przeliczonych wpisów: ' + e2.message); return out; }
        out.push('Automatyczne przeliczenie: ' + n + ' × ' + k + ' → ' + to + '.');
        await load('discipline'); changed = true; break;
      }
    }
    if (!changed) break;
  }
  const cnt = dirNag(sid).length;
  if (cnt >= dirLimit()) out.push('Uczeń ' + lbl('students', sid) + ' ma nagany dyrektora: ' + cnt + ' (limit: ' + dirLimit() + '). Wymagana decyzja: zawieszenie (na czas określony lub nieokreślony) albo wyrzucenie ze szkoły.');
  return out;
}
function limModal() {
  const o = modal('Limit nagan dyrektora', `<form id="lf2" class="mf"><label class="full">Decyzja o zawieszeniu lub wyrzuceniu po<select name="n"><option value="2"${dirLimit()===2?' selected':''}>2 naganach dyrektora</option><option value="3"${dirLimit()===3?' selected':''}>3 naganach dyrektora</option></select></label>
  <div class="ma"><button type="button" class="g" id="cx">Anuluj</button><button class="p">Zapisz</button></div></form>`);
  o.querySelector('#cx').onclick = () => closeM(o);
  o.querySelector('#lf2').onsubmit = async e => {
    e.preventDefault();
    if (!(await saveSet({dir_limit: +e.target.n.value}))) return;
    closeM(o); view();
  };
}
function decPick() {
  if (!D.students.length) return msg('Najpierw dodaj uczniów.');
  const o = modal('Decyzja dyscyplinarna', `<form id="dp" class="mf"><label class="full">Uczeń<select name="s" required>${D.students.slice().sort((a,b)=>lbl('students',a.id).localeCompare(lbl('students',b.id),'pl')).map(s=>`<option value="${s.id}">${esc(lbl('students',s.id))} (nagany dyrektora: ${dirNag(s.id).length})</option>`).join('')}</select></label>
  <div class="ma"><button type="button" class="g" id="cx">Anuluj</button><button class="p">Dalej</button></div></form>`);
  o.querySelector('#cx').onclick = () => closeM(o);
  o.querySelector('#dp').onsubmit = e => { e.preventDefault(); const id = e.target.s.value; closeM(o); decisionModal(id); };
}
// Zawieszenie na czas określony / nieokreślony albo wyrzucenie ze szkoły; opcjonalnie zamyka aktywne nagany dyrektora
function decisionModal(sid) {
  const cnt = dirNag(sid).length;
  const o = modal('Decyzja: ' + esc(lbl('students', sid)), `<form id="df2" class="mf"><label>Decyzja<select name="t"><option value="zaw">Zawieszenie na czas określony</option><option value="bez">Zawieszenie na czas nieokreślony</option><option value="wyr">Wyrzucenie ze szkoły</option></select></label>
  <label>Data decyzji<input type="date" name="date" value="${today()}" required></label>
  <label id="du">Zawieszony do<input type="date" name="until"></label>
  <label class="full">Powód<textarea name="reason" rows="3"></textarea></label>
  <label class="ck full"><input type="checkbox" name="cons" ${cnt?'checked':''}>Zamknij aktywne nagany dyrektora tego ucznia (${cnt}) jako przeliczone na tę decyzję</label>
  <div class="ma"><button type="button" class="g" id="cx">Anuluj</button><button class="p">Zapisz decyzję</button></div></form>`);
  const f = o.querySelector('#df2');
  const tg = () => { o.querySelector('#du').style.display = f.t.value === 'zaw' ? '' : 'none'; };
  f.t.onchange = tg; tg();
  o.querySelector('#cx').onclick = () => closeM(o);
  const abD = absList([sid]); if (abD.length) { const b = document.createElement('div'); b.className = 'abwarn full'; b.setAttribute('role', 'alert'); b.textContent = '⚠ Dziś nieobecny: ' + abD.join('; ') + '. Upewnij się, że decyzja dotyczy właściwego ucznia.'; f.insertBefore(b, f.firstChild); }
  f.onsubmit = async e => {
    e.preventDefault();
    if (!f._absOk && absList([sid]).length) return absGuard([sid], 'dyscyplinę', () => absSubmit(f));
    if (f.t.value === 'zaw' && !f.until.value) return msg('Podaj datę końca zawieszenia na czas określony.');
    const row = {student_id: sid, kind: f.t.value === 'wyr' ? 'wyrzucenie ze szkoły' : 'zawieszenie', date: f.date.value, reason: f.reason.value || null, until: f.t.value === 'zaw' ? f.until.value : null, indefinite: f.t.value === 'bez'};
    const { data, error } = await sb.from('discipline').insert(row).select().single();
    if (error) return msg('Nie udało się zapisać decyzji: ' + error.message);
    if (f.cons.checked && cnt) {
      const { error: e2 } = await sb.from('discipline').update({active: false, converted_into: data.id}).in('id', dirNag(sid).map(r => r.id));
      if (e2) return msg('Decyzję zapisano, ale nie udało się zamknąć nagan: ' + e2.message);
    }
    closeM(o); await load('discipline'); view(); toast('Zapisano decyzję: ' + row.kind + '.');
  };
}

/* ---------- Poprawa oceny (jednorazowa, tylko gdy zaznaczono „Można poprawić”) ---------- */
function correct(id) {
  const g = D.grades.find(x => x.id === id);
  if (!g || !g.can_correct || g.correction_of || D.grades.some(x => x.correction_of === id)) return msg('Tej oceny nie można już poprawić.');
  if (g.annulled) return msg('Ta ocena jest unieważniona, więc nie można jej poprawić.');
  const o = modal('Popraw ocenę', `<p class="mtxt">${esc(lbl('students',g.student_id))}, ${esc(lbl('subjects',g.subject_id))}: ocena <b>${esc(g.value)}</b> (waga ${g.weight}). ${esc(corrNote())}</p><br>
  <form id="cf2" class="mf"><label>Nowa ocena<input name="value" required></label><label>Za co<input name="description" value="${esc(g.description||'')}"></label><label>Data<input name="date" type="date" value="${today()}" required></label>
  <div class="ma"><button type="button" class="g" id="cx">Anuluj</button><button class="p">Dodaj poprawę</button></div></form>`);
  o.querySelector('#cx').onclick = () => closeM(o);
  const abC = absList([g.student_id]); if (abC.length) { const b = document.createElement('div'); b.className = 'abwarn full'; b.setAttribute('role', 'alert'); b.textContent = '⚠ Dziś nieobecny: ' + abC.join('; ') + '.'; o.querySelector('#cf2').insertBefore(b, o.querySelector('#cf2').firstChild); }
  o.querySelector('#cf2').onsubmit = async e => {
    e.preventDefault();
    const f = e.target;
    const nv = f.value.value.trim(); if (!nv) return msg('Wpisz nową ocenę.');
    if (num(g.value) !== null && num(nv) === null) return msg('Nowa ocena „' + nv + '” jest nieprawidłowa (np. 2, 3+, 4-).');
    if (!f._absOk && absList([g.student_id]).length) return absGuard([g.student_id], 'ocenę (poprawę)', () => absSubmit(f));
    const { error } = await sb.from('grades').insert({student_id:g.student_id, subject_id:g.subject_id, category_id:g.category_id, kind:g.kind, weight:g.weight, value:nv, description:f.description.value||null, date:f.date.value, can_correct:false, correction_of:g.id});
    if (error) return msg('Nie udało się zapisać: ' + error.message);
    closeM(o); await load('grades'); view(); toast('Dodano poprawę oceny.');
  };
}

/* ---------- Poprawy seryjne: wiele poprawek tej samej pracy naraz ---------- */
function bulkCorrect() {
  const cand = D.grades.filter(g => g.can_correct && !g.correction_of && !g.annulled && !D.grades.some(x => x.correction_of === g.id));
  if (!cand.length) return msg('Brak ocen do poprawy. Pojawią się tu oceny cząstkowe z zaznaczonym „Można poprawić”, które nie zostały jeszcze poprawione.');
  const key = g => [g.subject_id, g.category_id || '', g.description || '', g.date].join('\u0001'), works = new Map();
  cand.forEach(g => { const k = key(g); if (!works.has(k)) works.set(k, []); works.get(k).push(g); });
  const ks = [...works.keys()].sort((a, b) => (works.get(b)[0].date || '').localeCompare(works.get(a)[0].date || ''));
  const wl = k => { const g = works.get(k)[0]; return lbl('subjects', g.subject_id) + ' · ' + (g.category_id ? lbl('grade_categories', g.category_id) : 'bez kategorii') + ' · ' + (g.description || 'bez opisu') + ' · ' + g.date + ' (' + works.get(k).length + ')'; };
  const o = modal('Poprawy seryjne', `<form id="bcf" class="mf"><label class="full">Którą pracę poprawiają uczniowie<select name="w">${ks.map((k, i) => `<option value="${i}">${esc(wl(k))}</option>`).join('')}</select></label>
    <label>Data poprawy<input name="date" type="date" value="${today()}" required></label><label>Za co (opcjonalnie)<input name="description" placeholder="puste = opis poprawianej oceny"></label>
    <p class="mu full">Wpisz nową ocenę tylko uczniom, którzy poprawiali (puste pola są pomijane). ${esc(corrNote())}</p>
    <div class="w full" id="bcl"></div><div class="ma"><button type="button" class="g" id="cx">Anuluj</button><button class="p">Dodaj poprawy</button></div></form>`);
  const f = o.querySelector('#bcf');
  const list = () => {
    const gs = works.get(ks[+f.w.value]).slice().sort((a, b) => lbl('classes', (D.students.find(s => s.id === a.student_id) || {}).class_id).localeCompare(lbl('classes', (D.students.find(s => s.id === b.student_id) || {}).class_id), 'pl') || lbl('students', a.student_id).localeCompare(lbl('students', b.student_id), 'pl'));
    o.querySelector('#bcl').innerHTML = `<table><tr><th>Uczeń</th><th>Ocena</th><th>Nowa ocena</th></tr>${gs.map(g => `<tr data-g="${g.id}"><td>${esc(lbl('students', g.student_id))}<br><span class="mu">${esc(lbl('classes', (D.students.find(s => s.id === g.student_id) || {}).class_id))}</span></td><td>${esc(g.value)}</td><td><input class="vi" type="text" aria-label="Nowa ocena"></td></tr>`).join('')}</table>`;
  };
  f.w.onchange = list; list();
  o.querySelector('#cx').onclick = () => closeM(o);
  f.onsubmit = async e => {
    e.preventDefault();
    const rows = []; let bad = '';
    o.querySelectorAll('#bcl tr[data-g]').forEach(tr => {
      const v = tr.querySelector('.vi').value.trim(); if (!v) return;
      const g = D.grades.find(x => x.id === tr.dataset.g); if (!g) return;
      if (num(g.value) !== null && num(v) === null) bad = bad || v;
      rows.push({student_id: g.student_id, subject_id: g.subject_id, category_id: g.category_id, kind: g.kind, weight: g.weight, value: v, description: f.description.value.trim() || g.description || null, date: f.date.value, can_correct: false, correction_of: g.id});
    });
    if (bad) return msg('Nowa ocena „' + bad + '” jest nieprawidłowa (np. 2, 3+, 4-).');
    if (!rows.length) return msg('Nie wpisano żadnych ocen.');
    const sids = rows.map(r => r.student_id);
    if (!f._absOk && absList(sids).length) return absGuard(sids, 'oceny (poprawy)', () => absSubmit(f));
    const { error } = await sb.from('grades').insert(rows);
    if (error) return msg('Nie udało się zapisać: ' + error.message);
    closeM(o); await load('grades'); view(); toast('Dodano poprawy: ' + rows.length + '.');
  };
}

/* ---------- Wstawianie seryjne ocen (te same dla wszystkich albo osobno) ---------- */
function bulk() {
  if (!D.classes.length || !D.students.length) return msg('Najpierw dodaj klasę i uczniów.');
  if (!D.grade_categories.length || !D.subjects.length) return msg('Najpierw dodaj przedmioty oraz kategorie ocen.');
  const opt = (t) => D[t].map(x => `<option value="${x.id}">${esc(lbl(t,x.id))}</option>`).join('');
  const o = modal('Seryjne wstawianie ocen', `<form id="bf" class="mf">
    <label>Klasa<select name="cls">${opt('classes')}</select></label><label>Data<input name="date" type="date" value="${today()}" required></label>
    <label>Przedmiot<select name="subject_id" required>${opt('subjects')}</select></label>
    <label>Rodzaj<select name="kind">${GK.map(k=>`<option>${k}</option>`).join('')}</select></label>
    <label id="bcat">Kategoria (waga)<select name="category_id" required>${opt('grade_categories')}</select></label>
    <label class="ck" id="bcc"><input type="checkbox" name="can_correct">Można poprawić</label>
    <label class="full">Za co<textarea name="description" rows="2"></textarea></label>
    <label>Tryb<select name="mode"><option value="same">Ta sama ocena dla wszystkich</option><option value="each">Osobno dla każdego ucznia</option></select></label>
    <label id="gl">Ocena<input name="gv" type="text"></label>
    <div class="full np" id="bnbw"><button type="button" class="g sm" id="bnb">NB dla nieobecnych dziś</button> <span class="mu">Przyciski „+NB” i „+NP” przy uczniu zapisują NB (nieobecny na pracy) albo NP (nieprzygotowanie) zamiast oceny. To nie są oceny i nie wchodzą do średniej.</span></div>
    <div class="w full" id="bl"></div>
    <div class="ma"><button type="button" class="g" id="cx">Anuluj</button><button class="p">Wstaw</button></div></form>`);
  const f = o.querySelector('#bf');
  const list = () => {
    const st = D.students.filter(s => s.class_id === f.cls.value).sort((a,b)=>a.last_name.localeCompare(b.last_name,'pl'));
    o.querySelector('#bl').innerHTML = st.length ? `<table><tr><th></th><th>Uczeń</th><th class="iv">Ocena</th><th>NB / NP</th></tr>${st.map(s=>`<tr data-s="${s.id}"><td><input type="checkbox" class="ic" checked></td><td>${esc(s.last_name+' '+s.first_name)}${isAbsent(s.id) ? ' <span class="bd er">nieobecny dziś</span>' : ''}</td><td class="iv"><input class="vi" type="text"></td><td class="nbc"><button type="button" class="g sm" data-nm="NB">+NB</button> <button type="button" class="g sm" data-nm="NP">+NP</button></td></tr>`).join('')}</table>` : '<div class="em">Brak uczniów w tej klasie.</div>';
  };
  const mode = () => { const same = f.mode.value === 'same'; o.querySelector('#bl').classList.toggle('same', same); o.querySelector('#gl').style.display = same ? '' : 'none'; };
  const kd = () => { const par = f.kind.value === 'cząstkowa'; ['#bcat', '#bcc'].forEach(s => { const l = o.querySelector(s); l.hidden = !par; l.querySelectorAll('input,select').forEach(x => { x.disabled = !par; }); }); };
  f.cls.onchange = list; f.mode.onchange = mode; f.kind.onchange = kd; list(); mode(); kd();
  // +NB / +NP przy uczniu: zamiast oceny zapisuje oznaczenie NB (nieobecny na pracy) albo NP (nieprzygotowanie); ponowne kliknięcie cofa
  const nbSet = (tr, m) => {
    tr.dataset.m = m; tr.classList.toggle('nbrow', !!m);
    tr.querySelectorAll('[data-nm]').forEach(x => { x.className = (x.dataset.nm === m ? 'p' : 'g') + ' sm'; });
    const vi = tr.querySelector('.vi'); vi.disabled = !!m; if (m) { vi.value = ''; tr.querySelector('.ic').checked = true; }
  };
  o.querySelector('#bl').addEventListener('click', e => { const b = e.target.closest && e.target.closest('[data-nm]'); if (!b) return; const tr = b.closest('tr'); nbSet(tr, tr.dataset.m === b.dataset.nm ? '' : b.dataset.nm); });
  o.querySelector('#bnb').onclick = () => { let n = 0; o.querySelectorAll('#bl tr[data-s]').forEach(tr => { if (isAbsent(tr.dataset.s)) { nbSet(tr, 'NB'); n++; } }); if (!n) toast('Nikt z tej klasy nie jest dziś nieobecny.'); };
  absLive(o, f);
  o.querySelector('#cx').onclick = () => closeM(o);
  f.onsubmit = async e => {
    e.preventDefault();
    const same = f.mode.value === 'same', rows = [], mrows = [], par = f.kind.value === 'cząstkowa', cat = par ? D.grade_categories.find(x => x.id === f.category_id.value) : null;
    o.querySelectorAll('#bl tr[data-s]').forEach(tr => {
      if (!tr.querySelector('.ic').checked) return;
      if (tr.dataset.m) { mrows.push({student_id: tr.dataset.s, subject_id: f.subject_id.value, kind: tr.dataset.m, date: f.date.value, given_by: mkBy() || null, description: f.description.value.trim() || ('Seryjne wstawianie: ' + f.kind.value), category_id: tr.dataset.m === 'NB' && cat ? cat.id : null, status: 'aktywny'}); return; }
      const v = same ? f.gv.value : tr.querySelector('.vi').value;
      if (v === '') return;
      rows.push({student_id:tr.dataset.s, subject_id:f.subject_id.value, category_id:cat?cat.id:null, kind:f.kind.value, value:v, weight:cat?cat.weight:1, description:f.description.value||null, date:f.date.value, can_correct:par?f.can_correct.checked:false});
    });
    if (!rows.length && !mrows.length) return msg('Nie wpisano żadnych wartości.');
    const aids = rows.map(r => r.student_id).concat(mrows.filter(r => r.kind === 'NP').map(r => r.student_id));   // NB (nieobecny na pracy) nie wymaga ostrzeżenia o nieobecności
    if (!f._absOk && absList(aids).length) return absGuard(aids, 'oceny', () => absSubmit(f));
    const nbN0 = mrows.filter(r => r.kind === 'NB').length, npN0 = mrows.length - nbN0;
    if (mrows.length && !f._mu) return mkAskBulk({NB: nbN0, NP: npN0}, ans => { f._mu = ans; absSubmit(f); });   // pytanie: czy uczniowie muszą to nadrobić?
    if (mrows.length) mrows.forEach(r => { const a = f._mu[r.kind]; if (a) { r.makeup = a.m; if (a.m && f._mu.due) r.makeup_due = f._mu.due; } });
    if (rows.length) { const { error } = await sb.from('grades').insert(rows); if (error) return msg('Nie udało się zapisać: ' + error.message); }
    if (mrows.length) {
      const { error, noCol } = await insMarks(mrows); if (noCol) f._noCol = true;
      if (error) { if (rows.length) { closeM(o); await load('grades'); view(); } return msg((rows.length ? 'Oceny zapisano, ale nie' : 'Nie') + ' udało się zapisać NB/NP: ' + error.message + '. Czy uruchomiono schema_update_v14.sql?'); }
    }
    closeM(o); await Promise.all(['grades'].concat(mrows.length ? ['marks'] : []).map(load)); view();
    const nbN = mrows.filter(r => r.kind === 'NB').length, npN = mrows.length - nbN;
    toast(mrows.length ? 'Dodano: ocen ' + rows.length + ', NB ' + nbN + ', NP ' + npN + '.' : 'Dodano wpisów: ' + rows.length + '.');
    if (f._noCol) msg('NB/NP zapisano bez informacji o nadrobieniu. Uruchom schema_update_v18.sql, aby ją zapisywać.');
  };
}

/* ---------- Wstawianie seryjne frekwencji (cała klasa naraz; istniejące wpisy są aktualizowane) ---------- */
function bulkAtt() {
  if (!D.classes.length || !D.students.length) return msg('Najpierw dodaj klasę i uczniów.');
  const o = modal('Seryjne wstawianie frekwencji', `<form id="ba" class="mf">
    <label>Klasa<select name="cls">${D.classes.map(x => `<option value="${x.id}">${esc(x.name)}</option>`).join('')}</select></label>
    <label>Data<input name="date" type="date" value="${today()}" required></label>
    <label>Nr lekcji<input name="ln" type="number" min="1" placeholder="opcjonalnie"></label>
    <label>Do lekcji nr (zakres)<input name="ln2" type="number" min="1" placeholder="np. wycieczka: lekcje 1–5"></label>
    <label>Ustaw wszystkim<select name="all">${STAT.map(s => `<option${s === 'obecny' ? ' selected' : ''}>${s}</option>`).join('')}</select></label>
    <label class="full">Uwaga / powód dla wszystkich poza obecnymi: nieobecnych, spóźnionych, usprawiedliwionych, zwolnionych, wycieczka (opcjonalnie)<textarea name="note" rows="3"></textarea></label>
    <div class="mf full" id="bpt" hidden><label>Lekcja trwa od<input type="time" name="ble_f"></label><label>Lekcja trwa do<input type="time" name="ble_t"></label><label>Zwolnienie od (wszyscy)<input type="time" name="bex_f"></label><label>Zwolnienie do (wszyscy)<input type="time" name="bex_t"></label><p class="em full hint" id="bpi"></p></div>
    <div class="w full" id="bl"></div>
    <div class="ma"><button type="button" class="g" id="cx">Anuluj</button><button class="p">Zapisz frekwencję</button></div></form>`);
  const f = o.querySelector('#ba');
  const list = () => {
    const st = D.students.filter(s => s.class_id === f.cls.value).sort((a,b)=>a.last_name.localeCompare(b.last_name,'pl'));
    const ln = f.ln.value ? +f.ln.value : null;
    o.querySelector('#bl').innerHTML = st.length ? `<table><tr><th>Uczeń</th><th>Status</th></tr>${st.map(s => {
      const ex = D.attendance.find(r => r.student_id === s.id && r.date === f.date.value && (r.lesson_no ?? null) === ln), v = ex ? ex.status : f.all.value;
      return `<tr data-s="${s.id}"${ex ? ` data-id="${ex.id}"` : ''}><td>${esc(s.last_name+' '+s.first_name)}${ex ? ' <span class="bd mu">już wpisano</span>' : ''}${inArrest(s.id, f.date.value) ? ' <span class="bd wa">areszt</span>' : ''}</td><td><select class="st">${STAT.map(x => `<option${x === v ? ' selected' : ''}>${x}</option>`).join('')}</select><span class="xt" hidden> od <input type="time" class="xf" value="${esc(tm5(ex && ex.ex_from))}"> do <input type="time" class="xe" value="${esc(tm5(ex && ex.ex_to))}"></span></td></tr>`;
    }).join('')}</table>` : '<div class="em">Brak uczniów w tej klasie.</div>';
  };
  f.cls.onchange = list; f.date.onchange = list; f.ln.onchange = list;
  f.all.onchange = () => o.querySelectorAll('#bl select.st').forEach(x => { x.value = f.all.value; });
  list();
  bulkAttHook(o, f);
  o.querySelector('#cx').onclick = () => closeM(o);
  f.onsubmit = async e => {
    e.preventDefault();
    const d = f.date.value, ln = f.ln.value ? +f.ln.value : null, ins = [], upd = [];
    let auto = 0, bad = null;
    o.querySelectorAll('#bl tr[data-s]').forEach(tr => {
      const sid = tr.dataset.s;
      let st = tr.querySelector('.st').value, note = st !== 'obecny' ? (f.note.value || null) : null;
      if (st === 'nieobecny' && inArrest(sid, d)) { st = 'usprawiedliwiony'; note = (note ? note + ' – ' : '') + ARR_NOTE; auto++; }
      const lns = bulkLns(f, ln), pe = bulkPart(f, tr, st, sid, d, ln, lns);
      if (pe.err) { bad = bad || pe.err; return; }
      lns.forEach((l, i) => {
        const exr = i === 0 && tr.dataset.id ? D.attendance.find(r => r.id === tr.dataset.id) : D.attendance.find(r => r.student_id === sid && r.date === d && (r.lesson_no ?? null) === l && (r.status === ST_PART) === (st === ST_PART));
        const row = {student_id: sid, date: d, lesson_no: l, status: st, note, ...pe.fields(exr)};
        if (exr) upd.push({...row, id: exr.id}); else ins.push(row);
      });
    });
    if (bad) return msg(bad);
    if (!ins.length && !upd.length) return msg('Brak uczniów do zapisania.');
    if (ins.length) { const { error } = await sb.from('attendance').insert(ins); if (error) return msg('Nie udało się zapisać: ' + error.message); }
    if (upd.length) { const { error } = await sb.from('attendance').upsert(upd, {onConflict: 'id'}); if (error) return msg('Nie udało się zaktualizować: ' + error.message); }
    closeM(o); await load('attendance'); view();
    toast('Zapisano frekwencję: ' + (ins.length + upd.length) + ' uczniów.' + (auto ? ' Usprawiedliwiono pobytem w areszcie: ' + auto + '.' : ''));
  };
}

/* ---------- Import uczniów z CSV ---------- */
function importStudents() {
  if (!D.classes.length) return msg('Najpierw dodaj klasę.');
  const o = modal('Import uczniów z pliku CSV', `<form id="if" class="mf"><label>Klasa<select name="cls" required>${D.classes.map(c=>`<option value="${c.id}">${esc(c.name)}</option>`).join('')}</select></label>
  <label>Kolejność kolumn<select name="ord"><option value="ln">Nazwisko; Imię</option><option value="fn">Imię; Nazwisko</option></select></label>
  <label class="full">Plik CSV lub TXT<input type="file" name="file" accept=".csv,.txt,text/csv,text/plain"></label>
  <label class="full">Albo wklej listę (jeden uczeń w wierszu, kolumny rozdzielone średnikiem, przecinkiem lub tabulatorem)<textarea name="txt" placeholder="Kowalski;Jan&#10;Nowak;Anna"></textarea></label>
  <div class="ma"><button type="button" class="g" id="cx">Anuluj</button><button class="p">Importuj</button></div></form>`);
  o.querySelector('#cx').onclick = () => closeM(o);
  o.querySelector('#if').onsubmit = async e => {
    e.preventDefault();
    const f = e.target;
    let txt = f.txt.value;
    if (f.file.files[0]) txt = await f.file.files[0].text();
    const rows = [];
    txt.replace(/^\ufeff/, '').split(/\r?\n/).forEach((ln, i) => {
      const p = ln.split(/[;,\t]/).map(x => x.trim().replace(/^"|"$/g, '')).filter(Boolean);
      if (p.length < 2 || (i === 0 && /nazwisko|imi[ęe]/i.test(ln))) return;
      rows.push({class_id: f.cls.value, last_name: f.ord.value === 'ln' ? p[0] : p[1], first_name: f.ord.value === 'ln' ? p[1] : p[0]});
    });
    if (!rows.length) return msg('Nie znaleziono żadnych uczniów. Użyj formatu „Nazwisko;Imię” w każdym wierszu.');
    const { error } = await sb.from('students').insert(rows);
    if (error) return msg('Nie udało się zaimportować: ' + error.message);
    closeM(o); await load('students'); view(); toast('Zaimportowano uczniów: ' + rows.length + '.');
  };
}

/* ---------- Profil ucznia: wszystkie dane i pełna historia ---------- */
const withSem = (s, fn) => { const o = SEM; SEM = s; try { return fn(); } finally { SEM = o; } };
function openProfile(sid) {
  document.querySelectorAll('.ov').forEach(o => o.remove());
  document.body.classList.remove('lockscroll');
  tab = 'profile'; PROF = sid; Fl = {q:'',c:''};
  scrollTo(0, 0); view();
}
function profTitle() {
  const s = D.students.find(x => x.id === PROF);
  return [s ? esc(s.last_name + ' ' + s.first_name) : 'Profil ucznia', 'Profil ucznia: wszystkie dane i pełna historia (niezależnie od wybranego semestru)'];
}
const TLC = {Aktywność:'ok', Ocena:'in', Frekwencja:'mu', Uwaga:'wa', Dyscyplina:'er', Kara:'wa', Termin:'ok', Odwołanie:'wa', Nagroda:'ok'};
// wszystkie zdarzenia ucznia w jednej osi czasu (od najnowszych)
function timeline(sid) {
  const e = [];
  D.grades.filter(r => r.student_id === sid).forEach(r => e.push({d: r.date, type: 'Ocena', text: lbl('subjects', r.subject_id) + ': ' + r.value + ' (' + r.kind + (r.kind === 'cząstkowa' ? ', waga ' + r.weight : '') + ')' + (r.description ? ' – ' + r.description : ''), st: poprawa(r), ts: r.created_at}));
  (D.marks || []).filter(r => r.student_id === sid).forEach(r => e.push({d: r.date, type: 'Aktywność', text: MK_NAME[r.kind] + ' – ' + lbl('subjects', r.subject_id) + (r.description ? ': ' + r.description : '') + (r.given_by ? ' (przyznał: ' + r.given_by + ')' : ''), st: r.status, ts: r.created_at}));
  (D.mark_exchanges || []).filter(r => r.student_id === sid).forEach(r => e.push({d: r.date, type: 'Aktywność', text: 'Wymiana: ' + exLabel(r) + ' – ' + lbl('subjects', r.subject_id), st: r.status, ts: r.created_at}));
  D.attendance.filter(r => r.student_id === sid).forEach(r => e.push({d: r.date, type: 'Frekwencja', text: r.status + (attExStr(r) ? ' ' + attExStr(r) : '') + (r.lesson_no ? ' (lekcja ' + r.lesson_no + ')' : '') + (r.note ? ' – ' + r.note : ''), st: '', ts: r.created_at}));
  D.notes.filter(r => r.student_id === sid).forEach(r => e.push({d: r.date, type: 'Uwaga', text: r.kind + ': ' + r.content, st: r.annulled ? 'umorzona' : '', ts: r.created_at}));
  D.discipline.filter(r => r.student_id === sid).forEach(r => e.push({d: r.date, type: 'Dyscyplina', text: r.kind + (r.reason ? ' – ' + r.reason : ''), st: discSt(r), ts: r.at}));
  (D.rewards || []).filter(r => r.student_id === sid).forEach(r => e.push({d: r.date, type: 'Nagroda', text: r.kind + (+r.points ? ' (+' + r.points + ' pkt)' : '') + (r.reason ? ' – ' + r.reason : ''), st: r.status === 'przyznana' ? '' : r.status, ts: r.created_at}));
  D.penalties.filter(r => r.student_id === sid).forEach(r => e.push({d: r.date, type: 'Kara', text: r.kind + (isMoney(r) ? ' (' + zl(r.amount) + ')' : '') + (r.details ? ' – ' + r.details : r.reason ? ' – ' + r.reason : ''), st: pSt(r), ts: r.created_at}));
  D.events.filter(r => r.student_id === sid).forEach(r => e.push({d: r.date, type: 'Termin', text: r.kind + ': ' + r.title, st: '', ts: r.created_at}));
  (D.appeals || []).filter(r => r.student_id === sid).forEach(r => e.push({d: r.filed_date, type: 'Odwołanie', text: (r.case_no ? r.case_no + ': ' : '') + 'odwołanie od: ' + (r.target_label || '') + (r.changes ? ' → ' + r.changes : ''), st: r.status === 'rozpatrzone' ? (r.decision || '') : r.status, ts: r.created_at}));
  return e.sort((a, b) => String(b.d).localeCompare(String(a.d)) || String(b.ts || '').localeCompare(String(a.ts || '')));
}
function profV(m) {
  const sid = PROF, s = D.students.find(x => x.id === sid);
  if (!s) { tab = 'students'; PROF = ''; return view(); }
  const desc2 = (a, b) => String(b.date).localeCompare(String(a.date));
  const g = D.grades.filter(r => r.student_id === sid).sort(desc2);
  const at = D.attendance.filter(r => r.student_id === sid).sort(desc2);
  const nt = D.notes.filter(r => r.student_id === sid).sort(desc2);
  const dr = D.discipline.filter(r => r.student_id === sid).sort(desc2);
  const pn = D.penalties.filter(r => r.student_id === sid).sort(desc2);
  const aps = (D.appeals || []).filter(r => r.student_id === sid).sort((a, b) => String(b.filed_date).localeCompare(String(a.filed_date)));
  const evs = D.events.filter(e => e.student_id === sid || (e.class_id === s.class_id && e.date >= today())).sort((a, b) => a.date.localeCompare(b.date));
  const a = withSem('', () => att(sid)), sa = withSem('', () => subjAvg(sid));
  const avs = {};
  ['', '1', '2'].forEach(sm => withSem(sm, () => subjAvg(sid)).forEach(([k, v]) => { (avs[k] ||= {})[sm || 'y'] = v; }));
  const last = (subj, kind) => g.filter(r => r.subject_id === subj && r.kind === kind).map(r => r.value).join(', ');
  const subjIds = [...new Set([...Object.keys(avs), ...g.filter(r => r.kind !== 'cząstkowa').map(r => r.subject_id)])];
  const subjRows = subjIds.map(k => [lbl('subjects', k), avs[k] && avs[k]['1'] != null ? avs[k]['1'].toFixed(2) : '—', avs[k] && avs[k]['2'] != null ? avs[k]['2'].toFixed(2) : '—', avs[k] && avs[k].y != null ? avs[k].y.toFixed(2) : '—', last(k, 'semestralna') || '—', last(k, 'końcowa') || '—']).sort((x, y) => x[0].localeCompare(y[0], 'pl'));
  const gp = g.filter(r => (r.kind || 'cząstkowa') === 'cząstkowa' && num(r.value) !== null).slice().reverse().map(r => ({y: num(r.value), t: r.date + ' ' + lbl('subjects', r.subject_id) + ': ' + r.value}));
  const am = {};
  at.forEach(r => { const k = r.date.slice(0, 7), w = attW(r), q = (am[k] ||= {n: 0, p: 0}); q.n += w[1]; q.p += w[0]; });
  const ab = Object.keys(am).sort().filter(k => am[k].n > 0).map(k => ({l: k, v: Math.round(100 * am[k].p / am[k].n)}));
  const hist = (D.history || []).filter(h => h.tbl === 'students' ? h.rec_id === sid : (h.data && h.data.row && h.data.row.student_id === sid));
  const tl = timeline(sid);
  const ds = discSum(sid);
  const badges = ds === '—' ? '<span class="bd ok">Brak aktywnych wpisów dyscyplinarnych</span>' : ds.split(', ').map(x => `<span class="bd ${/WYRZUCONY|zawieszony|nag\. dyr\./.test(x) ? 'er' : 'wa'}">${esc(x)}</span>`).join(' ');
  const cnt = {g: g.length, at: at.length, nt: nt.length, dr: dr.length, pn: pn.length, ev: evs.length};
  const sec = (id, h, body, extra = '') => `<section class="sec" id="ps-${id}"><div class="sh"><h2>${h}</h2>${extra}</div>${body}</section>`;
  const addBtn = (id, t) => `<button class="g sm np" data-qa="${id}">${ic('plus', 14)}${t}</button>`;
  const tiles = [
    ['Średnia ogólna', f2(mean(sa.map(x => x[1]))), 'oceny cząstkowe, cały okres', ''],
    ['Frekwencja', a.pct === null ? '—' : a.pct + '%', 'nieobecności: ' + (a.cnt[1] + a.cnt[3]) + ' (w tym usprawiedliwione: ' + a.cnt[3] + ')' + attTileExtra(a), a.pct !== null && a.pct < 70 ? 'er' : ''],
    ['Uwagi i wiadomości', nt.length, 'uwag: ' + nt.filter(x => x.kind === 'uwaga' && !x.annulled).length + ', pochwał: ' + nt.filter(x => x.kind === 'pochwała').length, ''],
    ['Dyscyplina (aktywne)', dr.filter(x => x.active).length, ds, ds !== '—' && /WYRZUCONY|zawieszony|nag\. dyr\./.test(ds) ? 'er' : ''],
    ['Kary otwarte', pn.filter(pOpen).length, penSum(sid) === '—' ? 'brak zaległości' : 'do zapłaty: ' + zl(pn.filter(pOpen).reduce((t, r) => t + pDue(r), 0)), pn.some(r => pOpen(r) && r.due && r.due < today()) ? 'er' : ''],
    ['Wszystkich wpisów', cnt.g + cnt.at + cnt.nt + cnt.dr + cnt.pn, 'ocen ' + cnt.g + ', frekwencji ' + cnt.at + ', kar ' + cnt.pn, ''],
    ['Nagrody i punkty', motivPts(sid), 'nagród: ' + rewardsOf(sid).filter(r => r.status !== 'anulowana').length + ', plusów: ' + plusCount(sid), '']];
  const chips = [['dane','Dane'],['przedmioty','Przedmioty'],['oceny','Oceny'],['aktywnosc','Aktywność'],['frekwencja','Frekwencja'],['uwagi','Uwagi'],['dyscyplina','Dyscyplina'],['kary','Kary'],['nagrody','Nagrody'],['sad','Sąd Szkolny'],['terminy','Terminy'],['os','Oś czasu'],['zmiany','Historia zmian']];
  m.innerHTML = `<div class="np"><button class="g sm" id="pfb">← Wróć do listy uczniów</button></div>
  <div class="card pf-h"><div class="av" aria-hidden="true">${esc((s.first_name[0] || '') + (s.last_name[0] || ''))}</div>
   <div class="pf-i"><h2 class="pf-n">${esc(s.last_name + ' ' + s.first_name)}</h2><div class="mu">Klasa ${esc(lbl('classes', s.class_id))}${s.created_at ? ' · w dzienniku od ' + esc(String(s.created_at).slice(0, 10)) : ''}</div><div class="pf-b">${badges}</div></div>
   <div class="pf-a np"><button class="p sm" id="pfk">Karta ucznia (PDF)</button><button class="g sm" id="pfp">Drukuj profil</button><button class="g sm" id="pfe">Edytuj dane</button><button class="d" id="pfd">Usuń ucznia</button></div></div>
  <div class="stats s6">${tiles.map(c => `<div class="sc ${c[3]}"><div class="v">${esc(String(c[1]))}</div><div class="l">${c[0]}</div><div class="s">${esc(String(c[2]))}</div></div>`).join('')}</div>
  <div class="chips np">${chips.map(c => `<button class="chip" data-go="${c[0]}">${c[1]}</button>`).join('')}</div>
  ${sec('dane', 'Dane ucznia', `<div class="card"><dl class="kv"><div><dt>Nazwisko</dt><dd>${esc(s.last_name)}</dd></div><div><dt>Imię</dt><dd>${esc(s.first_name)}</dd></div><div><dt>Klasa</dt><dd>${esc(lbl('classes', s.class_id))}</dd></div><div><dt>Dodano do dziennika</dt><dd>${esc(s.created_at ? String(s.created_at).slice(0, 10) : '—')}</dd></div><div><dt>Oceny</dt><dd>${cnt.g}</dd></div><div><dt>Wpisy frekwencji</dt><dd>${cnt.at}</dd></div><div><dt>Uwagi</dt><dd>${cnt.nt}</dd></div><div><dt>Wpisy dyscyplinarne</dt><dd>${cnt.dr}</dd></div><div><dt>Kary</dt><dd>${cnt.pn}</dd></div><div><dt>Odwołania</dt><dd>${aps.length}</dd></div><div><dt>Powiązane terminy</dt><dd>${cnt.ev}</dd></div></dl></div>`)}
  ${sec('przedmioty', 'Średnie i oceny semestralne według przedmiotów', tb(['Przedmiot', 'Średnia I sem.', 'Średnia II sem.', 'Średnia roczna', 'Oceny semestralne', 'Oceny końcowe'], subjRows))}
  ${sec('oceny', 'Wszystkie oceny', tb(['Data', 'Przedmiot', 'Kategoria', 'Rodzaj', 'Ocena', 'Waga', 'Poprawa', 'Za co'], g.map(r => [r.date, lbl('subjects', r.subject_id), r.category_id ? lbl('grade_categories', r.category_id) : '', r.kind, r.value, r.weight, poprawa(r), r.description || '']), g.map(r => ['grades', r.id, apBtn('grades', r)])), addBtn('grades', 'Dodaj ocenę'))}
  <div class="grid2"><div><h2>Oceny cząstkowe w czasie</h2><div class="w" style="padding:8px">${lineSvg(gp, 1, 6, 'Oceny cząstkowe w czasie')}</div></div>
  <div><h2>Frekwencja według miesięcy (%)</h2><div class="w" style="padding:8px">${barSvg(ab, 100, 'Frekwencja według miesięcy', '%')}</div></div></div>
  ${sec('aktywnosc', 'Aktywność i oznaczenia: plusy, minusy, NB, NP', profMarks(sid, ''), mkBtn('add', '+ NB', 'g', {k: 'NB', s: sid}) + mkBtn('add', '+ NP', 'g', {k: 'NP', s: sid}) + mkBtn('ex', 'Wymień plusy na ocenę', 'p', {k: 'plus', s: sid}) + mkBtn('ex', 'Wymień minusy', 'g', {k: 'minus', s: sid}))}
  ${sec('frekwencja', 'Frekwencja: wszystkie wpisy', tb(STAT, [a.cnt]) + attExtra(a) + tb(['Data', 'Nr lekcji', 'Status', 'Zwolnienie / zakres', 'Obecny na lekcji', 'Uwaga'], at.map(r => [r.date, r.lesson_no || '', r.status, attExStr(r), attPresStr(r), r.note || '']), at.map(r => ['attendance', r.id, r.status === 'nieobecny' ? `<button class="p sm" data-ex="${r.id}" title="Zmień nieobecność na usprawiedliwioną">Usprawiedliw</button>` : ''])), addBtn('attendance', 'Dodaj frekwencję'))}
  ${sec('uwagi', 'Uwagi i wiadomości', tb(['Data', 'Rodzaj', 'Treść', 'Stan'], nt.map(r => [r.date, r.kind, r.content, r.annulled ? 'umorzona' : '']), nt.map(r => ['notes', r.id, apBtn('notes', r)])), addBtn('notes', 'Dodaj uwagę'))}
  ${sec('dyscyplina', 'Dyscyplina: upomnienia, nagany, zawieszenia', tb(['Data', 'Rodzaj', 'Status', 'Powód'], dr.map(r => [r.date, r.kind, discSt(r), r.reason || '']), dr.map(r => ['discipline', r.id, apBtn('discipline', r)])), addBtn('discipline', 'Dodaj wpis dyscyplinarny'))}
  ${sec('kary', 'Kary administracyjne', tb(['Data', 'Rodzaj', 'Termin', 'Do zapłaty', 'Stan', 'Wpis', 'Powód / opis'], pn.map(r => [r.date, r.kind, r.due || '', isMoney(r) ? zl(pDue(r)) : '', pSt(r), caseN(r) > 1 ? 'wpis z ' + caseN(r) + ' kar' : '', r.details || r.reason || '']), pn.map(r => ['penalties', r.id, apBtn('penalties', r)])), addBtn('penalties', 'Dodaj kary'))}
  ${sec('nagrody', 'Nagrody i motywacja', motivHtml(sid) + tb(['Data', 'Nagroda', 'Punkty', 'Status', 'Wykorzystano', 'Za co / uwagi'], rewardsOf(sid).map(r => [r.date, r.kind, +r.points || '', r.status, r.used_date || '', r.reason || '']), rewardsOf(sid).map(r => ['rewards', r.id, rwUseBtn(r)])), addBtn('rewards', 'Przyznaj nagrodę'))}
  ${sec('sad', 'Sąd Szkolny: odwołania ucznia', apTable(aps), addBtn('appeals', 'Złóż odwołanie w imieniu ucznia'))}
  ${sec('terminy', 'Terminy: odpowiedzi ustne ucznia i nadchodzące wydarzenia klasy', tb(['Data', 'Rodzaj', 'Tytuł', 'Przedmiot', 'Uczeń'], evs.map(e => [e.date, e.kind, e.title, e.subject_id ? lbl('subjects', e.subject_id) : '', e.student_id ? lbl('students', e.student_id) : '']), evs.map(e => ['events', e.id])))}
  ${sec('os', 'Oś czasu: cała historia ucznia', tl.length ? `<div class="w"><table><tr><th>Data</th><th>Rodzaj</th><th>Opis</th><th>Stan</th></tr>${tl.map(x => `<tr><td>${esc(x.d)}</td><td><span class="bd ${TLC[x.type]}">${x.type}</span></td><td class="lt" style="white-space:normal">${esc(x.text)}</td><td>${fmt(x.st)}</td></tr>`).join('')}</table></div>` : '<div class="w em">Brak zdarzeń.</div>')}
  ${sec('zmiany', 'Historia zmian: edycje i usunięte wpisy tego ucznia', hist.length ? `<div class="w"><table><tr><th>Kiedy</th><th>Tabela</th><th>Akcja</th><th>Opis</th><th class="np"></th></tr>${hist.map(h => `<tr><td>${esc(new Date(h.at).toLocaleString('pl'))}</td><td>${esc((T[h.tbl] || {}).l || h.tbl)}</td><td>${esc(h.action)}</td><td style="white-space:normal">${esc(h.label)}</td><td class="np ra"><button class="e" data-hr="${h.id}">${h.action === 'edycja' ? 'Cofnij zmianę' : 'Przywróć'}</button></td></tr>`).join('')}</table></div>` : '<div class="w em">Brak zapisanych zmian ani usuniętych wpisów.</div>')}`;
  $('#pfb').onclick = () => { tab = 'students'; PROF = ''; scrollTo(0, 0); view(); };
  $('#pfk').onclick = () => { const o = SEM; SEM = ''; card(sid); SEM = o; };
  $('#pfp').onclick = () => print();
  $('#pfe').onclick = () => openForm('students', sid);
  $('#pfd').onclick = () => delRec('students', sid);
  m.querySelectorAll('[data-go]').forEach(b => b.onclick = () => { const el = document.getElementById('ps-' + b.dataset.go); if (el) el.scrollIntoView({behavior: 'smooth', block: 'start'}); });
  const qa = {grades: () => openForm('grades', null, {student_id: sid}), attendance: () => openForm('attendance', null, {student_id: sid}), notes: () => openForm('notes', null, {student_id: sid}), discipline: () => openForm('discipline', null, {student_id: sid}), penalties: () => penaltyForm({student_id: sid}), rewards: () => openForm('rewards', null, {student_id: sid}), appeals: () => appealForm({student_id: sid})};
  m.querySelectorAll('[data-qa]').forEach(b => b.onclick = () => qa[b.dataset.qa]());
  m.querySelectorAll('[data-hr]').forEach(b => b.onclick = () => restore(D.history.find(h => h.id === b.dataset.hr)));
  bindActs();
}

/* ---------- Szukaj w całym dzienniku (Ctrl+K) ---------- */
function searchModal() {
  const o = modal('Szukaj w całym dzienniku', '<label>Szukaj<input id="gs" placeholder="Nazwisko, przedmiot, temat, powód…"></label><div id="gr2"></div><div class="ma"><button class="g" id="cl">Zamknij</button></div>');
  const run = () => {
    const q = o.querySelector('#gs').value.trim().toLowerCase(), box = o.querySelector('#gr2');
    if (q.length < 2) { box.innerHTML = '<p class="mtxt mu">Wpisz co najmniej 2 znaki.</p>'; return; }
    const out = [];
    for (const k of Object.keys(T)) { if (k === 'changes' || k === 'document_versions') continue; for (const r of (D[k] || [])) { const t = cellsOf(r, k).join(' · '); if (t.toLowerCase().includes(q)) out.push([k, r.id, t]); } }
    box.innerHTML = out.length ? `<br><div class="w"><table>${out.slice(0,60).map(x=>`<tr><td><span class="bd in">${esc(T[x[0]].l)}</span></td><td style="white-space:normal">${esc(x[2])}</td><td class="ra">${x[0]==='students'?`<button class="e" data-pf="${x[1]}">Profil</button>`:''}${x[0]==='appeals'?`<button class="e" data-ac="${x[1]}">Sprawa</button>`:''}<button class="e" data-e="${x[0]}|${x[1]}">Edytuj</button></td></tr>`).join('')}</table></div>${out.length>60?'<p class="mtxt mu">Pokazano 60 z '+out.length+'. Zawęź wyszukiwanie.</p>':''}` : '<p class="mtxt mu">Brak wyników.</p>';
    box.querySelectorAll('[data-e]').forEach(b => b.onclick = () => { const [k, id] = b.dataset.e.split('|'); closeM(o); openForm(k, id); });
    box.querySelectorAll('[data-pf]').forEach(b => b.onclick = () => { closeM(o); openProfile(b.dataset.pf); });
    box.querySelectorAll('[data-ac]').forEach(b => b.onclick = () => { closeM(o); judgeModal(b.dataset.ac); });
  };
  o.querySelector('#gs').oninput = run; run();
  o.querySelector('#cl').onclick = () => closeM(o);
  o.querySelector('#gs').focus();
}

/* ---------- Dane i ustawienia: kopia zapasowa, autoblokada, rok szkolny, powiadomienia ---------- */
function settingsModal() {
  const lm = lockMin();
  const o = modal('Dane i ustawienia', `<div class="mf">
   <button class="g" id="bx">Eksportuj kopię zapasową (JSON)</button>
   <label>Importuj kopię zapasową (JSON)<input type="file" id="bi" accept=".json,application/json"></label>
   <label>Autoblokada po bezczynności<select id="lk">${[[0,'wyłączona'],[5,'5 minut'],[10,'10 minut'],[15,'15 minut'],[30,'30 minut'],[60,'60 minut']].map(([v,t])=>`<option value="${v}"${v===lm?' selected':''}>${t}</option>`).join('')}</select></label>
   <button class="g" id="sm">Daty semestrów i końca roku</button>
   <label>Poprawa oceny w średniej<select id="cm">${[['replace', 'poprawa zastępuje ocenę poprawianą'], ['both', 'obie oceny liczą się razem'], ['best', 'liczy się wyższa z dwóch']].map(([v, t]) => `<option value="${v}"${v === corrMode() ? ' selected' : ''}>${t}</option>`).join('')}</select></label>
   <button class="g" id="nt">Włącz powiadomienia o terminach</button>
   <p class="em full hint">Powiadomienia (terminarz, terminy kar i rozprawy Sądu Szkolnego) pojawiają się po otwarciu aplikacji (dziś i jutro). Kopia zapasowa nie zawiera historii zmian.</p>
   <div class="ma"><button class="g" id="cl">Zamknij</button></div></div>`);
  o.querySelector('#cl').onclick = () => closeM(o);
  o.querySelector('#bx').onclick = () => { const x = {version: 11, app: APP_VERSION, at: new Date().toISOString(), data: {}}; BK.forEach(t => x.data[t] = D[t] || []); dl('e-dziennik-kopia-' + today() + '.json', JSON.stringify(x), 'application/json'); };
  o.querySelector('#bi').onchange = e => { if (e.target.files[0]) { closeM(o); backupImport(e.target.files[0]); } };
  o.querySelector('#lk').onchange = e => { ls('lock', e.target.value); arm(); };
  o.querySelector('#sm').onclick = () => { closeM(o); semModal(); };
  o.querySelector('#cm').onchange = e => { closeM(o); setCorrMode(e.target.value); };
  o.querySelector('#nt').onclick = async () => {
    if (!('Notification' in window)) return msg('Ta przeglądarka nie obsługuje powiadomień.');
    const p = await Notification.requestPermission();
    msg(p === 'granted' ? 'Powiadomienia włączone.' : 'Powiadomienia nie zostały włączone.');
  };
}
async function backupImport(file) {
  let j;
  try { j = JSON.parse(await file.text()); } catch (e) { return msg('To nie jest poprawny plik kopii.'); }
  if (!j.data) return msg('To nie jest plik kopii e-dziennika.');
  ask('Zaimportować kopię? Wpisy o tych samych identyfikatorach zostaną nadpisane, pozostałe wpisy zostaną zachowane.', async () => {
    let n = 0;
    for (const t of BK) {
      const rows = (j.data[t] || []).map(clean);
      if (!rows.length) continue;
      const fk = {grades: 'correction_of', discipline: 'converted_into'}[t];
      const parts = fk ? [rows.filter(r => !r[fk]), rows.filter(r => r[fk])] : [rows];
      for (const p of parts) for (let i = 0; i < p.length; i += 300) {
        const { error } = await sb.from(t).upsert(p.slice(i, i + 300), {onConflict: 'id'});
        if (error) return msg('Import przerwany na tabeli ' + t + ': ' + error.message);
        n += Math.min(300, p.length - i);
      }
    }
    await Promise.all(TABLES.map(load)); view(); toast('Zaimportowano rekordów: ' + n + '.');
  }, 'Importuj');
}

function csv() {
  const c = T[tab], q = s => '"' + String(s).replace(/"/g,'""') + '"';
  const txt = [c.f.map(f => q(f[1])).concat((c.x||[]).map(x => q(x[0]))).join(';'), ...rowsF().map(r => cellsOf(r).map(q).join(';'))].join('\n');
  dl(tab + '.csv', '\ufeff' + txt, 'text/csv');
}
/* =====================================================================
   v1.01.00 – NOWE MODUŁY
   Sąd Szkolny, plan tygodniowy (każdy tydzień może być inny), szybkie odwołania i zastępstwa,
   tematy lekcji z planu, szybsze wprowadzanie danych.
   ===================================================================== */

/* ---------- Daty i tygodnie ---------- */
const addDays = (s, n) => { const d = new Date(s + 'T12:00:00'); d.setDate(d.getDate() + n); return ymd(d); };
const monOf = s => { const d = new Date((s || today()) + 'T12:00:00'); d.setDate(d.getDate() - ((d.getDay() + 6) % 7)); return ymd(d); };
const wdOf = s => new Date(s + 'T12:00:00').getDay();
const WDN = ['Niedziela','Poniedziałek','Wtorek','Środa','Czwartek','Piątek','Sobota'];
const dmy = s => s ? s.slice(8, 10) + '.' + s.slice(5, 7) + '.' + s.slice(0, 4) : '';
const dm = s => s ? s.slice(8, 10) + '.' + s.slice(5, 7) : '';
const cut = (s, n) => { s = String(s ?? ''); return s.length > n ? s.slice(0, n - 1) + '…' : s; };
function isoWeek(s) {
  const d = new Date(s + 'T12:00:00');
  d.setDate(d.getDate() + 3 - ((d.getDay() + 6) % 7));
  const w1 = new Date(d.getFullYear(), 0, 4, 12);
  return 1 + Math.round(((d - w1) / 864e5 - 3 + ((w1.getDay() + 6) % 7)) / 7);
}
// w weekend „bieżący tydzień” w planie to najbliższy tydzień szkolny
const schoolMon = () => { const t = today(), w = wdOf(t); return monOf(w === 0 || w === 6 ? addDays(t, 2) : t); };
// Wielkanoc (kalendarz gregoriański)
function easterDate(y) {
  const a = y % 19, b = Math.floor(y / 100), c = y % 100, d = Math.floor(b / 4), e = b % 4, f = Math.floor((b + 8) / 25), g = Math.floor((b - f + 1) / 3),
    h = (19 * a + b - d - g + 15) % 30, i = Math.floor(c / 4), k = c % 4, l = (32 + 2 * e + 2 * i - h - k) % 7, m = Math.floor((a + 11 * h + 22 * l) / 451),
    mo = Math.floor((h + l - 7 * m + 114) / 31), da = ((h + l - 7 * m + 114) % 31) + 1;
  return y + '-' + String(mo).padStart(2, '0') + '-' + String(da).padStart(2, '0');
}

/* ---------- Plan lekcji: plan domyślny + własny plan każdego tygodnia ---------- */
// Wiersz planu z week_start = poniedziałek danego tygodnia należy tylko do tego tygodnia.
// Jeśli tydzień ma własne wiersze, całkowicie zastępują one plan domyślny (week_start puste) w tym tygodniu.
const weekRows = mon => D.timetable.filter(r => r.week_start === mon);
const ownWeek = mon => weekRows(mon).length > 0;
const defRows = () => D.timetable.filter(r => !r.week_start);
const planFor = ds => { const w = weekRows(monOf(ds)); return w.length ? w : defRows(); };
const ttScope = r => TW.mode !== 'default' ? (ownWeek(TW.mon) ? r.week_start === TW.mon : !r.week_start) : !r.week_start;
TW.mode = ls('twmode') === 'default' ? 'default' : 'week';
TW.mon = schoolMon();
const lessonOf = (ds, r) => D.lessons.find(l => l.date === ds && l.class_id === r.class_id && l.lesson_no === r.lesson_no && l.subject_id === r.subject_id)
  || D.lessons.find(l => l.date === ds && l.class_id === r.class_id && l.lesson_no === r.lesson_no);
const sameRow = (x, r) => x.weekday === r.weekday && x.lesson_no === r.lesson_no && x.class_id === r.class_id && x.subject_id === r.subject_id && (x.room || '') === (r.room || '');
const ownRow = r => r.week_start === TW.mon ? r : weekRows(TW.mon).find(x => sameRow(x, r));

// tworzy własny plan tygodnia jako kopię planu domyślnego
async function materialize(mon) {
  if (ownWeek(mon)) return true;
  const rows = defRows().map(r => ({class_id: r.class_id, subject_id: r.subject_id, weekday: r.weekday, lesson_no: r.lesson_no, room: r.room, ...(r.teacher ? {teacher: r.teacher} : {}), ...(r.start_time ? {start_time: r.start_time} : {}), ...(r.end_time ? {end_time: r.end_time} : {}), week_start: mon}));
  if (rows.length) {
    const { error } = await sb.from('timetable').insert(rows);
    if (error) { msg('Nie udało się utworzyć planu tygodnia: ' + error.message + '. Czy uruchomiono schema_update_v10.sql?'); return false; }
  }
  await load('timetable');
  return true;
}
// zmiana planu w widoku tygodnia: jeśli tydzień używa planu domyślnego, najpierw tworzy jego własną kopię
function needOwn(cb) {
  if (TW.mode !== 'week' || ownWeek(TW.mon)) return cb();
  ask('Ten tydzień (' + dm(TW.mon) + ' – ' + dm(addDays(TW.mon, 4)) + ') korzysta z planu domyślnego. Żeby zmienić go tylko w tym tygodniu, utworzę dla niego własny plan jako kopię planu domyślnego. Plan domyślny i inne tygodnie się nie zmienią. Kontynuować?',
    async () => { if (await materialize(TW.mon)) { view(); cb(); } }, 'Utwórz plan tygodnia');
}

function ttView() {
  const wk = TW.mode === 'week';
  const bar = `<div class="bar np"><div class="bl"><div class="sg2" role="group" aria-label="Widok planu"><button type="button" data-tm="week" class="${wk ? 'on' : ''}">Tydzień</button><button type="button" data-tm="day" class="${TW.mode === 'day' ? 'on' : ''}">Dzień</button><button type="button" data-tm="default" class="${TW.mode === 'default' ? 'on' : ''}">Plan domyślny</button></div>`
    + (wk ? `<button type="button" class="g" id="tw-p">‹ Poprzedni</button><button type="button" class="g" id="tw-t">Bieżący tydzień</button><button type="button" class="g" id="tw-n">Następny ›</button><label class="inl"><span class="sr">Przejdź do daty</span><input type="date" id="tw-d" value="${TW.mon}" title="Przejdź do tygodnia z tą datą"></label>` : '')
    + (TW.mode === 'day' ? dayNavHtml() : '') + `</div><div class="br">` + onceBtns() + (wk ? `<button type="button" class="g" id="tw-c">${ic('copy', 16)}Kopiuj plan na kolejne tygodnie</button>${ownWeek(TW.mon) ? '<button type="button" class="g" id="tw-r">Wróć do planu domyślnego</button>' : ''}` : '') + `</div></div>`;
  if (TW.mode === 'day') return bar + dayView();
  if (!wk) return bar + '<p class="mu np ttn">Plan domyślny obowiązuje w każdym tygodniu, który nie ma własnego planu. Własny plan tygodnia ustawisz w widoku „Tydzień”.</p>' + grid();
  const own = ownWeek(TW.mon);
  const info = `<div class="wki"><b>Tydzień ${isoWeek(TW.mon)}</b><span>${dmy(TW.mon)} – ${dmy(addDays(TW.mon, 4))}</span><span class="bd ${own ? 'wa' : 'mu'}">${own ? 'własny plan tygodnia' : 'plan domyślny'}</span>${TW.mon === schoolMon() ? '<span class="bd ok">bieżący tydzień</span>' : ''}</div>`;
  return bar + info + weekGrid() + weekLegend();
}
function weekGrid() {
  const mon = TW.mon, own = ownWeek(mon), src = own ? weekRows(mon) : defRows(), rs = src.filter(r => !Fl.c || r.class_id === Fl.c);
  const maxN = Math.max(8, ...src.map(r => r.lesson_no || 0), ...onceNums(mon));
  const days = [0, 1, 2, 3, 4].map(i => addDays(mon, i));
  let h = '<tr><th class="wn"></th>' + days.map((ds, i) => {
    const ev = D.events.filter(e => e.date === ds && (!Fl.c || !e.class_id || e.class_id === Fl.c));
    const ap = (D.appeals || []).filter(a => a.hearing_date === ds && apOpen(a));
    return `<th class="${ds === today() ? 'tdh' : ''} thd" data-dd="${ds}" title="Kliknij, aby zobaczyć plan tego dnia">${WDN[i + 1]}<br><span class="wd">${dm(ds)}</span>${ev.map(e => `<div class="wev" title="${esc(e.kind + ': ' + e.title)}">★ ${esc(cut(e.title, 28))}</div>`).join('')}${ap.map(a => `<div class="wev" title="Rozprawa Sądu Szkolnego">⚖ ${esc(lbl('students', a.student_id))}</div>`).join('')}</th>`;
  }).join('') + '</tr>';
  for (let n = 1; n <= maxN; n++) {
    h += `<tr><td class="wn"><b>${n}</b></td>` + days.map((ds, i) => {
      const cs = rs.filter(r => r.weekday === i + 1 && r.lesson_no === n);
      return `<td class="gc wc${ds === today() ? ' tdc' : ''}" data-wd="${i + 1}" data-wn="${n}" title="Kliknij, aby zarządzać lekcją">` + cs.map(r => {
        const l = lessonOf(ds, r), st = l && l.status !== 'odbyta' ? l.status : '';
        return `<div class="wl${st ? (st === 'odwołana' ? ' x' : ' s') : ''}${replacedBy(ds, r) ? ' rp' : ''}"><b>${esc(lbl('subjects', r.subject_id))}</b>${Fl.c ? '' : ' <span class="mu">' + esc(lbl('classes', r.class_id)) + '</span>'}${r.room ? ' <span class="mu">s. ' + esc(r.room) + '</span>' : ''}${ttExtraHtml(r)}${replacedBy(ds, r) ? '<br><span class="bd wa">zastąpiona: ' + esc(replacedBy(ds, r).title) + '</span>' : ''}${st ? `<br><span class="bd ${st === 'odwołana' ? 'er' : 'wa'}">${esc(st)}${l.substitute ? ': ' + esc(l.substitute) : ''}</span>` : ''}${l && l.topic ? `<div class="wt">${esc(cut(l.topic, 60))}</div>` : ''}</div>`;
      }).join('') + onceCellHtml(ds, n) + '</td>';
    }).join('') + '</tr>';
  }
  h += extraRowHtml(days);
  return `<div class="w"><table class="wk">${h}</table></div>`;
}
// kliknięcie komórki planu tygodnia: lekcje w tym terminie i akcje
function weekCell(wd, n) {
  const mon = TW.mon, ds = addDays(mon, wd - 1), src = ownWeek(mon) ? weekRows(mon) : defRows();
  const rs = src.filter(r => r.weekday === wd && r.lesson_no === n);
  const body = n === 0 ? '' : rs.length ? `<div class="w"><table>${rs.map((r, i) => { const l = lessonOf(ds, r);
    return `<tr><td style="white-space:normal"><b>${esc(lbl('subjects', r.subject_id))}</b> · ${esc(lbl('classes', r.class_id))}${r.room ? ' · sala ' + esc(r.room) : ''}${ttExtraHtml(r)}${replacedBy(ds, r) ? '<br><span class="bd wa">zastąpiona jednorazowo: ' + esc(replacedBy(ds, r).title) + '</span>' : ''}<br>${l ? fmt(l.status) + (l.topic ? ' ' + esc(l.topic) : '') + (l.substitute ? ' (zastępca: ' + esc(l.substitute) + ')' : '') + (l.note ? ' – ' + esc(l.note) : '') : '<span class="mu">brak wpisu o tej lekcji w tym dniu</span>'}</td>
    <td class="ra"><button class="e" data-wt="${i}">Temat / status</button><button class="e" data-wc="${i}">Odwołaj / zastępstwo</button><button class="e" data-we="${i}">Edytuj plan</button><button class="d" data-wx="${i}">Usuń z planu</button></td></tr>`; }).join('')}</table></div>` : '<p class="mtxt mu">Brak lekcji w planie w tym terminie.</p>';
  const o = modal(WDN[wd] + ' ' + dmy(ds) + (n ? ', lekcja ' + n : ', poza numeracją lekcji'), body + onceCellList(ds, n) + `<div class="ma"><button class="g" id="cl">Zamknij</button>${n ? `<button class="p" id="wa">${ic('plus', 16)}Dodaj lekcję do planu</button>` : ''}<button class="g" id="wo">${ic('plus', 16)}Dodaj zajęcia jednorazowe</button></div>`);
  bindOnceCell(o, ds, n);
  o.querySelector('#cl').onclick = () => closeM(o);
  o.querySelectorAll('[data-wt]').forEach(b => b.onclick = () => { const r = rs[+b.dataset.wt], l = lessonOf(ds, r); closeM(o); l ? openForm('lessons', l.id) : openForm('lessons', null, {date: ds, class_id: r.class_id, subject_id: r.subject_id, lesson_no: n}); });
  o.querySelectorAll('[data-wc]').forEach(b => b.onclick = () => { const r = rs[+b.dataset.wc], l = lessonOf(ds, r); closeM(o); l ? openForm('changes', l.id) : openForm('changes', null, {date: ds, class_id: r.class_id, subject_id: r.subject_id, lesson_no: n, status: 'odwołana'}); });
  o.querySelectorAll('[data-we]').forEach(b => b.onclick = () => { const r = rs[+b.dataset.we]; closeM(o); needOwn(() => { const x = ownRow(r); if (!x) return msg('Nie znaleziono tej lekcji w planie tygodnia.'); openForm('timetable', x.id); }); });
  o.querySelectorAll('[data-wx]').forEach(b => b.onclick = () => { const r = rs[+b.dataset.wx]; closeM(o); needOwn(() => { const x = ownRow(r); if (!x) return msg('Nie znaleziono tej lekcji w planie tygodnia.'); delRec('timetable', x.id); }); });
  if (o.querySelector('#wa')) o.querySelector('#wa').onclick = () => { closeM(o); needOwn(() => openForm('timetable', null, {weekday: wd, lesson_no: n, class_id: Fl.c || undefined, week_start: TW.mon})); };
}
// usuwa własny plan tygodnia (tydzień wraca do planu domyślnego)
function resetWeek() {
  const rows = weekRows(TW.mon);
  ask('Usunąć własny plan tego tygodnia (lekcji: ' + rows.length + ') i wrócić do planu domyślnego? Możesz je przywrócić w „Historia i kosz”.', async () => {
    const { error } = await sb.from('timetable').delete().eq('week_start', TW.mon);
    if (error) return msg('Nie udało się usunąć: ' + error.message);
    for (const x of rows) await logH('timetable', 'usunięto', x.id, x, []);
    await Promise.all(TABLES.map(load)); view(); toast('Tydzień korzysta znów z planu domyślnego.');
  }, 'Tak, wróć do domyślnego');
}
// kopiuje plan oglądanego tygodnia na kolejne tygodnie (co tydzień, co drugi: A/B, itd.)
function copyWeekModal() {
  const own = ownWeek(TW.mon), src = own ? weekRows(TW.mon) : defRows();
  if (!src.length) return msg('Ten tydzień nie ma żadnych lekcji w planie. Najpierw dodaj lekcje.');
  const o = modal('Kopiuj plan tygodnia', `<form id="cwf" class="mf"><p class="mtxt full">Źródło: tydzień ${dmy(TW.mon)} – ${dmy(addDays(TW.mon, 4))} (lekcji: ${src.length}, ${own ? 'plan własny' : 'plan domyślny'}).</p>
   <label>Co ile tygodni<select name="step"><option value="1">co tydzień (każdy kolejny)</option><option value="2">co drugi tydzień (tygodnie A/B)</option><option value="3">co trzeci tydzień</option><option value="4">co czwarty tydzień</option></select></label>
   <label>Ile razy skopiować<input type="number" name="cnt" min="1" max="52" value="1" required></label>
   <label class="ck full"><input type="checkbox" name="ow">Nadpisz plany tygodni, które mają już własny plan</label>
   <p class="em full hint" id="cwp"></p>
   <div class="ma"><button type="button" class="g" id="cx">Anuluj</button><button class="p">Kopiuj</button></div></form>`);
  const f = o.querySelector('#cwf');
  const targets = () => { const st = +f.step.value, n = Math.max(1, Math.min(52, +f.cnt.value || 1)); return Array.from({length: n}, (_, i) => addDays(TW.mon, 7 * st * (i + 1))); };
  const pv = () => { const t = targets(), ex = t.filter(ownWeek).length; f.querySelector('#cwp').textContent = 'Plan zostanie skopiowany na tygodnie: ' + t.map(m => dm(m)).slice(0, 8).join(', ') + (t.length > 8 ? ' … ' + dm(t[t.length - 1]) : '') + ' (łącznie ' + t.length + ').' + (ex ? ' Własny plan ma już: ' + ex + ' z nich' + (f.ow.checked ? ' (zostaną nadpisane).' : ' (zostaną pominięte).') : ''); };
  f.addEventListener('input', pv); f.addEventListener('change', pv); pv();
  o.querySelector('#cx').onclick = () => closeM(o);
  f.onsubmit = async e => {
    e.preventDefault();
    let done = 0, skip = 0;
    for (const mon of targets()) {
      const ex = weekRows(mon);
      if (ex.length) {
        if (!f.ow.checked) { skip++; continue; }
        const { error: e1 } = await sb.from('timetable').delete().eq('week_start', mon);
        if (e1) return msg('Nie udało się nadpisać tygodnia ' + dmy(mon) + ': ' + e1.message);
        for (const x of ex) await logH('timetable', 'usunięto', x.id, x, []);
      }
      const rows = src.map(r => ({class_id: r.class_id, subject_id: r.subject_id, weekday: r.weekday, lesson_no: r.lesson_no, room: r.room, ...(r.teacher ? {teacher: r.teacher} : {}), ...(r.start_time ? {start_time: r.start_time} : {}), ...(r.end_time ? {end_time: r.end_time} : {}), week_start: mon}));
      const { error } = await sb.from('timetable').insert(rows);
      if (error) return msg('Nie udało się skopiować na tydzień ' + dmy(mon) + ': ' + error.message);
      done++;
    }
    closeM(o); await Promise.all([load('timetable'), load('history')]); view();
    toast('Skopiowano plan na tygodni: ' + done + (skip ? ' (pominięto: ' + skip + ')' : '') + '.');
  };
}

/* =====================================================================
   SĄD SZKOLNY
   Odwołania od: kar administracyjnych, uwag, upomnień i nagan (wychowawcy i dyrektora),
   zawieszeń i wyrzuceń. Odwołanie wnosisz w imieniu ucznia, a następnie jako sędzia
   umarzasz, łagodzisz albo utrzymujesz decyzję w mocy.
   ===================================================================== */
const judgeName = () => (D.settings && D.settings[0] && D.settings[0].judge_name) || 'Sędzia Sądu Szkolnego';
const apOpen = a => a.status === 'złożone' || a.status === 'w rozpatrywaniu';
const apFor = (t, id) => [...(D.appeals || []).filter(a => a.target_type === t && a.target_id === id), ...(D.appeal_items || []).filter(i => i.target_type === t && i.target_id === id).map(i => apItemAs(i))].sort((x, y) => String(y.created_at).localeCompare(String(x.created_at)));
const apLast = (t, id) => apFor(t, id)[0];
const apStr = (t, id) => { const a = apLast(t, id); if (!a) return ''; if (apOpen(a)) return 'odwołanie w toku'; if (a.status === 'wycofane') return 'odwołanie wycofane'; return 'po odwołaniu: ' + (a.decision || '—'); };
// od czego można się odwołać
const canAppeal = (t, r) => t === 'penalties' ? r.status !== 'umorzona' : t === 'notes' ? r.kind === 'uwaga' && !r.annulled : t === 'discipline' ? !!r.active && !r.annulled : false;
// przycisk w wierszu: „Odwołanie” albo „Odwołanie: rozpatrz” (gdy sprawa jest w toku)
const apBtn = (t, r) => {
  const a = apLast(t, r.id);
  if (a && apOpen(a)) return `<button class="e" data-ac="${a.id}">Odwołanie: rozpatrz</button>`;
  return canAppealNew(t, r) ? `<button class="e" data-ap="${t}|${r.id}">Odwołanie</button>` : '';
};
const apTargetRow = a => (D[a.target_type] || []).find(r => r.id === a.target_id);
const apTypeShort = t => ({penalties: 'Kara', notes: 'Uwaga', discipline: 'Dyscyplina'}[t] || t);
function apTargetLabel(t, r) {
  if (t === 'penalties') return r.kind + (isMoney(r) ? ' (' + zl(r.amount) + ')' : '') + (r.hours ? ', ' + r.hours + ' godz.' : '') + ' z dnia ' + r.date + (r.reason ? ' – ' + r.reason : '');
  if (t === 'notes') return 'uwaga z dnia ' + r.date + ': ' + r.content;
  return r.kind + ' z dnia ' + r.date + (r.kind === 'zawieszenie' ? (r.indefinite ? ' (bezterminowo)' : r.until ? ' (do ' + r.until + ')' : '') : '') + (r.reason ? ' – ' + r.reason : '');
}
function apCurrent(a) {
  const r = apTargetRow(a);
  if (!r) return 'wpis został usunięty';
  if (a.target_type === 'penalties') return pSt(r) + (isMoney(r) ? ', do zapłaty ' + zl(pDue(r)) : '');
  if (a.target_type === 'notes') return r.annulled ? 'umorzona' : 'obowiązuje';
  return discSt(r);
}
const stClass = sid => { const s = D.students.find(x => x.id === sid); return s ? lbl('classes', s.class_id) : '—'; };
const nextCaseNo = () => {
  const y = new Date().getFullYear(), n = (D.appeals || []).filter(a => String(a.case_no || '').startsWith('SS/' + y + '/')).map(a => +String(a.case_no).split('/')[2] || 0);
  return 'SS/' + y + '/' + String((n.length ? Math.max(...n) : 0) + 1).padStart(3, '0');
};
// tabela odwołań (profil ucznia, statystyki)
function apTable(list) {
  const L = list.slice().sort((x, y) => String(y.filed_date).localeCompare(String(x.filed_date)));
  return tb(['Nr sprawy', 'Złożono', 'Dotyczy', 'Zaskarżona decyzja', 'Status', 'Wyrok'],
    L.map(a => [a.case_no || '', a.filed_date, a.target_kind || '', cut(a.target_label, 90), a.status, a.decision || '']),
    L.map(a => ['appeals', a.id, `<button class="e" data-ac="${a.id}">${apOpen(a) ? 'Rozpatrz' : 'Szczegóły'}</button>`]));
}

/* ---------- Nowe odwołanie (wnoszone w imieniu ucznia) ---------- */
function appealForm(pre) {
  pre = pre || {};
  if (!D.students.length) return msg('Najpierw dodaj uczniów.');
  const opt = s => `<option value="${s.id}"${s.id === pre.student_id ? ' selected' : ''}>${esc(s.last_name + ' ' + s.first_name)}</option>`;
  const grp = D.classes.slice().sort((a, b) => a.name.localeCompare(b.name, 'pl')).map(c => {
    const st = D.students.filter(s => s.class_id === c.id).sort((a, b) => a.last_name.localeCompare(b.last_name, 'pl'));
    return st.length ? `<optgroup label="${esc(c.name)}">${st.map(opt).join('')}</optgroup>` : '';
  }).join('');
  const orph = D.students.filter(s => !D.classes.some(c => c.id === s.class_id));
  const o = modal('Odwołanie do Sądu Szkolnego', `<form id="apf" class="mf">
   <p class="em full hint">Wnosisz odwołanie w imieniu ucznia. Potem, jako sędzia, rozpatrzysz je: możesz umorzyć decyzję, złagodzić ją albo nic nie zmieniać.</p>
   <label class="full">Uczeń<select name="s" required><option value="">— wybierz ucznia —</option>${grp}${orph.length ? `<optgroup label="— bez klasy —">${orph.map(opt).join('')}</optgroup>` : ''}</select></label>
   <fieldset class="chk full"><legend>Od jakiej decyzji wnosi odwołanie (wybierz jedną)</legend><div class="apl" id="apl"></div></fieldset>
   <label>Wnoszący<select name="by">${FILER.map(x => `<option>${esc(x)}</option>`).join('')}</select></label>
   <label>Żądanie<select name="rq">${REQK.map(x => `<option>${esc(x)}</option>`).join('')}</select></label>
   <label>Data złożenia<input type="date" name="d" value="${today()}" required></label>
   <label>Data rozprawy (opcjonalnie)<input type="date" name="h"></label>
   <label class="full">Uzasadnienie odwołania (co podaje uczeń)<textarea name="r" rows="5" required></textarea></label>
   <div class="ma"><button type="button" class="g" id="cx">Anuluj</button><button type="button" class="g" id="go2">Złóż i rozpatrz od razu</button><button class="p">Złóż odwołanie</button></div></form>`);
  const f = o.querySelector('#apf');
  const lst = () => {
    const sid = f.s.value, box = o.querySelector('#apl');
    if (!sid) { box.innerHTML = '<span class="mu">Najpierw wybierz ucznia.</span>'; return; }
    const items = [];
    D.penalties.filter(r => r.student_id === sid && canAppeal('penalties', r)).forEach(r => items.push(['penalties', r]));
    D.notes.filter(r => r.student_id === sid && canAppeal('notes', r)).forEach(r => items.push(['notes', r]));
    D.discipline.filter(r => r.student_id === sid && canAppeal('discipline', r)).forEach(r => items.push(['discipline', r]));
    items.sort((a, b) => String(b[1].date).localeCompare(String(a[1].date)));
    box.innerHTML = items.length ? items.map(([t, r]) => {
      const last = apLast(t, r.id), open = last && apOpen(last);
      return `<label class="ck api"><input type="radio" name="tg" value="${t}|${r.id}"${open ? ' disabled' : ''}${pre.target_type === t && pre.target_id === r.id && !open ? ' checked' : ''}><span><span class="bd in">${esc(apTypeShort(t))}</span> ${esc(apTargetLabel(t, r))}${open ? ' <span class="bd wa">odwołanie w toku</span>' : last && last.status === 'rozpatrzone' ? ' <span class="bd mu">' + esc('po odwołaniu: ' + last.decision) + '</span>' : ''}</span></label>`;
    }).join('') : '<span class="mu">Ten uczeń nie ma decyzji, od których można się odwołać (kary, uwagi, upomnienia, nagany, zawieszenia, wyrzucenia).</span>';
  };
  f.s.onchange = lst; lst();
  o.querySelector('#cx').onclick = () => closeM(o);
  const run = async judgeNow => {
    if (!f.reportValidity()) return;
    const tg = f.querySelector('input[name=tg]:checked');
    if (!tg) return msg('Wybierz decyzję, od której składane jest odwołanie.');
    const [t, id] = tg.value.split('|'), r = (D[t] || []).find(x => x.id === id);
    if (!r) return msg('Nie znaleziono tej decyzji.');
    const prev = apFor(t, id).filter(a => a.status === 'rozpatrzone');
    const save2 = async () => {
      const row = {student_id: f.s.value, case_no: nextCaseNo(), target_type: t, target_id: id, target_kind: t === 'notes' ? 'uwaga' : r.kind, target_label: apTargetLabel(t, r),
        filed_by: f.by.value, filed_date: f.d.value, request: f.rq.value, reason: f.r.value.trim(), hearing_date: f.h.value || null, status: 'złożone'};
      const { data, error } = await sb.from('appeals').insert(row).select().single();
      if (error) return msg('Nie udało się zapisać odwołania: ' + error.message + '. Czy uruchomiono schema_update_v10.sql?');
      closeM(o); await load('appeals'); view(); toast('Złożono odwołanie ' + row.case_no + '.');
      if (judgeNow) judgeModal(data.id);
    };
    if (prev.length) ask('Od tej decyzji składano już odwołanie (wyrok: ' + prev[0].decision + '). Czy złożyć kolejne?', save2, 'Tak, złóż');
    else await save2();
  };
  f.onsubmit = e => { e.preventDefault(); run(false); };
  o.querySelector('#go2').onclick = () => run(true);
}

/* ---------- Złagodzenie: pola formularza zależne od rodzaju decyzji ---------- */
function mitHtml(a, tr) {
  if (a.target_type === 'penalties') {
    return `<p class="em full hint">Najsurowsza możliwa kara po złagodzeniu to ta sama kara („${esc(tr.kind)}”) w pomniejszonym wymiarze: mniejsza kwota, mniej godzin albo krótszy okres. Surowszych kar wybrać nie można.</p>
    <label class="full">Rodzaj kary po złagodzeniu (od najsurowszej dozwolonej do najłagodniejszej)<select name="m_kind">${pkOpts(tr.kind, pkMitOpts(tr.kind).slice().reverse())}</select></label>
    <label data-w="amount">Kwota (zł), obecnie ${esc(zl(tr.amount))}<input type="number" name="m_amount" step="0.01" min="0" value="${tr.amount ?? ''}"></label>
    <label data-w="hours">Czas (godz.)<input type="number" name="m_hours" step="0.01" min="0" value="${tr.hours ?? ''}"></label>
    <label>Termin wykonania / zapłaty<input type="date" name="m_due" value="${esc(tr.due || '')}"></label>
    <label data-w="from">Od (okres obowiązywania)<input type="date" name="m_pfrom" value="${esc(tr.arrest_from || '')}"></label>
    <label data-w="to">Do (okres obowiązywania)<input type="date" name="m_pto" value="${esc(tr.arrest_to || '')}"></label>
    <label class="full">Opis kary po zmianie<textarea name="m_details" rows="3">${esc(tr.details || '')}</textarea></label>`;
  }
  if (a.target_type === 'notes') {
    return `<label>Rodzaj po złagodzeniu<select name="m_nkind"><option value="uwaga"${tr.kind === 'uwaga' ? ' selected' : ''}>uwaga</option><option value="wiadomość"${tr.kind === 'wiadomość' ? ' selected' : ''}>wiadomość (przestaje być uwagą)</option></select></label>
    <label class="full">Treść po złagodzeniu<textarea name="m_content" rows="4">${esc(tr.content || '')}</textarea></label>`;
  }
  const lab = k => k === 'skrócenie' ? 'Skrócić zawieszenie (podam nową datę końca)' : k === 'zawieszenie' ? 'Zamienić wyrzucenie na zawieszenie' : 'Zmienić na: ' + k;
  const opts = LIGHTER[tr.kind] || [];
  return `<label class="full">Sposób złagodzenia<select name="m_to">${opts.map(k => `<option value="${esc(k)}">${esc(lab(k))}</option>`).join('')}</select></label>
    <label data-dw="until">Zawieszony do (nowa data końca)<input type="date" name="m_until"></label>
    <label class="ck" data-dw="ind"><input type="checkbox" name="m_ind">Zawieszenie bezterminowe</label>
    <label class="ck full" data-dw="skip"><input type="checkbox" name="m_skip" checked>Nie wliczaj złagodzonego wpisu do automatycznych przeliczeń</label>`;
}
// oblicza zmianę, którą wywoła wyrok; zwraca {patch, changes, restore} albo {err}
function buildPatch(a, tr, dec, f) {
  const t = a.target_type, E = n => f.elements[n];
  const g = n => { const el = E(n); return !el || el.disabled || el.value === '' ? null : el.value; };
  const nn = n => g(n) === null ? null : +g(n);
  const res = {patch: {}, changes: '', restore: []};
  if (dec === 'umorzono') {
    if (t === 'penalties') { res.patch = {status: 'umorzona', done_date: null}; res.changes = 'Karę „' + tr.kind + '” umorzono.' + (isMoney(tr) && +tr.paid > 0 ? ' Wpłacono wcześniej ' + zl(tr.paid) + ': zwrot poza systemem.' : ''); }
    else if (t === 'notes') { res.patch = {annulled: true}; res.changes = 'Uwagę umorzono (przestaje być liczona).'; }
    else {
      res.patch = {annulled: true, active: false}; res.changes = 'Decyzję „' + tr.kind + '” umorzono.';
      const cb = E('m_restore');
      if (cb && !cb.disabled && cb.checked) { res.restore = D.discipline.filter(x => x.converted_into === tr.id).map(x => x.id); if (res.restore.length) res.changes += ' Przywrócono wcześniejsze wpisy: ' + res.restore.length + '.'; }
    }
    return res;
  }
  if (t === 'penalties') {
    const kind = E('m_kind').value, money = MONEY.includes(kind), per = PERIOD_K.includes(kind), hrs = HOURS_K.includes(kind), p = {kind};
    p.amount = money ? nn('m_amount') : null; p.hours = hrs ? nn('m_hours') : null; p.due = g('m_due');
    p.arrest_from = per ? g('m_pfrom') : null; p.arrest_to = per ? g('m_pto') : null; p.details = (E('m_details').value || '').trim() || null;
    if (money && !(p.amount > 0)) return {err: 'Podaj kwotę kary po złagodzeniu (większą od zera).'};
    if (ARREST_K.includes(kind) && !p.arrest_from) return {err: 'Areszt: podaj datę rozpoczęcia.'};
    if (p.arrest_from && p.arrest_to && p.arrest_to < p.arrest_from) return {err: 'Data „do” nie może być wcześniejsza niż „od”.'};
    if (pkRank(tr.kind) >= 0 && pkRank(kind) > pkRank(tr.kind)) return {err: 'Po złagodzeniu nie można wybrać kary surowszej niż „' + tr.kind + '”. Najwyżej ta sama kara w pomniejszonym wymiarze (mniejsza kwota, mniej godzin albo krótszy okres).'};
    if (kind === tr.kind && per && p.arrest_from && tr.arrest_from) {
      const dd = (a, b) => Math.round((new Date((b || a) + 'T12:00:00') - new Date(a + 'T12:00:00')) / 86400000);
      if (dd(p.arrest_from, p.arrest_to) > dd(tr.arrest_from, tr.arrest_to)) return {err: 'Po złagodzeniu okres kary nie może być dłuższy niż obecny (' + tr.arrest_from + (tr.arrest_to ? ' – ' + tr.arrest_to : '') + ').'};
    }
    if (kind === tr.kind && money && p.amount > +tr.amount + 0.001) return {err: 'Po złagodzeniu kwota nie może być wyższa niż obecna (' + zl(tr.amount) + ').'};
    if (kind === tr.kind && hrs && p.hours != null && tr.hours != null && p.hours > +tr.hours + 0.001) return {err: 'Po złagodzeniu liczba godzin nie może być większa niż obecna (' + tr.hours + ').'};
    const oldPaid = +tr.paid || 0;
    p.paid = money ? Math.min(oldPaid, p.amount) : 0;
    if (money && p.paid >= p.amount - 0.001 && pOpen(tr)) { p.status = 'wykonana'; p.done_date = today(); p.paid = p.amount; }
    const diffs = [], dv = (k, lab, fn) => { const x = fn ? fn(tr[k]) : (tr[k] ?? '—'), y = fn ? fn(p[k]) : (p[k] ?? '—'); if (String(x) !== String(y)) diffs.push(lab + ': ' + x + ' → ' + y); };
    dv('kind', 'rodzaj'); dv('amount', 'kwota', v => v == null ? '—' : zl(v)); dv('hours', 'godziny'); dv('due', 'termin'); dv('arrest_from', 'okres od'); dv('arrest_to', 'okres do');
    if ((tr.details || null) !== p.details) diffs.push('zmieniono opis kary');
    if (!diffs.length) return {err: 'Nie wprowadzono żadnej zmiany. Zmień karę albo wybierz „Nic nie zmieniać”.'};
    res.patch = p;
    res.changes = 'Złagodzono karę (' + diffs.join('; ') + ').' + (money && oldPaid > p.amount + 0.001 ? ' Nadpłata ' + zl(oldPaid - p.amount) + ' do zwrotu poza systemem.' : '') + (!money && isMoney(tr) && oldPaid > 0 ? ' Wpłacono wcześniej ' + zl(oldPaid) + ': zwrot poza systemem.' : '');
    return res;
  }
  if (t === 'notes') {
    const nk = E('m_nkind').value, txt = (E('m_content').value || '').trim();
    if (!txt) return {err: 'Treść nie może być pusta.'};
    if (nk === tr.kind && txt === tr.content) return {err: 'Nie wprowadzono żadnej zmiany. Zmień uwagę albo wybierz „Nic nie zmieniać”.'};
    res.patch = {kind: nk, content: txt};
    res.changes = 'Złagodzono uwagę' + (nk !== tr.kind ? ' (zamieniono na „' + nk + '”)' : '') + (txt !== tr.content ? '; zmieniono treść' : '') + '.';
    return res;
  }
  // dyscyplina
  const to = E('m_to') ? E('m_to').value : '';
  if (!to) return {err: 'Tego wpisu nie można złagodzić (najniższy stopień). Możesz go umorzyć albo utrzymać w mocy.'};
  const p = {};
  if (to === 'skrócenie') {
    const u = g('m_until');
    if (!u) return {err: 'Podaj nową datę końca zawieszenia.'};
    if (!tr.indefinite && tr.until && u >= tr.until) return {err: 'Nowa data końca musi być wcześniejsza niż obecna (' + tr.until + ').'};
    p.until = u; p.indefinite = false;
    res.changes = 'Skrócono zawieszenie' + (tr.indefinite ? ' (z bezterminowego)' : ' z ' + tr.until) + ' do ' + u + '.';
  } else if (to === 'zawieszenie') {
    const ind = !!(E('m_ind') && !E('m_ind').disabled && E('m_ind').checked), u = g('m_until');
    if (!ind && !u) return {err: 'Podaj datę końca zawieszenia albo zaznacz zawieszenie bezterminowe.'};
    Object.assign(p, {kind: 'zawieszenie', indefinite: ind, until: ind ? null : u, skip_rules: false});
    res.changes = 'Wyrzucenie ze szkoły zamieniono na zawieszenie ' + (ind ? 'bezterminowe' : 'do ' + u) + '.';
  } else {
    Object.assign(p, {kind: to, until: null, indefinite: false, skip_rules: !!(E('m_skip') && E('m_skip').checked)});
    res.changes = 'Złagodzono „' + tr.kind + '” na „' + to + '”.';
  }
  p.reason = (tr.reason ? tr.reason + ' ' : '') + '[Po odwołaniu ' + (a.case_no || '') + ': ' + res.changes.replace(/\.$/, '') + ']';
  res.patch = p;
  return res;
}

/* ---------- Wydanie wyroku ---------- */
async function verdictRun(a, dec, f, o) {
  const t = a.target_type, tr = apTargetRow(a);
  const dd = f.elements.dd.value || today(), just = (f.elements.just.value || '').trim() || null, hd = f.elements.hd.value || a.hearing_date || null;
  let patch = null, changes = '', restore = [];
  if (!tr) changes = 'Zaskarżony wpis już nie istnieje. Wyrok zapisano bez zmian w danych.';
  else if (dec === 'utrzymano w mocy') changes = 'Decyzję utrzymano w mocy. Bez zmian.';
  else { const r = buildPatch(a, tr, dec, f); if (r.err) return msg(r.err); patch = r.patch; changes = r.changes; restore = r.restore; }
  if (patch) {
    await logH(t, 'edycja', tr.id, tr);
    const { error } = await sb.from(t).update(patch).eq('id', tr.id);
    if (error) return msg('Nie udało się zmienić decyzji: ' + error.message + '. Czy uruchomiono schema_update_v10.sql?');
    if (restore.length) { const { error: e2 } = await sb.from('discipline').update({active: true, converted_into: null}).in('id', restore); if (e2) msg('Decyzję zmieniono, ale nie udało się przywrócić wcześniejszych wpisów: ' + e2.message); }
  }
  const { error: e3 } = await sb.from('appeals').update({status: 'rozpatrzone', decision: dec, decision_date: dd, justification: just, changes, hearing_date: hd, data: patch ? {before: clean(tr), restored: restore} : null}).eq('id', a.id);
  if (e3) return msg('Zmieniono decyzję, ale nie udało się zapisać wyroku: ' + e3.message);
  closeM(o);
  await Promise.all(TABLES.map(load)); view();
  toast('Wyrok wydany: ' + dec + '.');
  if (patch && t === 'discipline' && patch.kind && !patch.skip_rules && !NOCOUNT.includes(patch.kind)) {
    const n = await applyRules(tr.student_id);
    if (n.length) { view(); msg(n.join(' ')); }
  }
}
// cofa wyrok: decyzja wraca do stanu sprzed wyroku, sprawa do rozpatrzenia
function undoVerdict(id) {
  const a = (D.appeals || []).find(x => x.id === id);
  if (!a) return;
  if (a.kind === 'pismo' || a.final) return msg('Wyrok Sądu Szkolnego jest ostateczny. Nie można go cofnąć.');
  ask('Cofnąć wyrok w sprawie ' + (a.case_no || '') + '? Zaskarżona decyzja wróci do stanu sprzed wyroku, a sprawa wróci do rozpatrzenia.', async () => {
    const t = a.target_type, d = a.data, tr = apTargetRow(a);
    if (d && d.before && tr) {
      await logH(t, 'edycja', tr.id, tr);
      const back = (t === 'notes' || t === 'discipline') ? {...d.before, annulled: !!d.before.annulled} : d.before;
      const { error } = await sb.from(t).update(back).eq('id', tr.id);
      if (error) return msg('Nie udało się przywrócić decyzji: ' + error.message);
      if (d.restored && d.restored.length) {
        const { error: e2 } = await sb.from('discipline').update({active: false, converted_into: tr.id}).in('id', d.restored);
        if (e2) return msg('Nie udało się ponownie zamknąć wcześniejszych wpisów: ' + e2.message);
      }
    }
    const { error } = await sb.from('appeals').update({status: 'złożone', decision: null, decision_date: null, justification: null, changes: null, data: null}).eq('id', id);
    if (error) return msg('Nie udało się cofnąć wyroku: ' + error.message);
    closeM(); await Promise.all(TABLES.map(load)); view(); toast('Cofnięto wyrok.' + (d && d.before && !tr ? ' Zaskarżony wpis już nie istnieje, więc przywrócono tylko sprawę.' : ''));
  }, 'Tak, cofnij wyrok');
}
async function apSetStatus(id, p, okMsg, o) {
  const { error } = await sb.from('appeals').update(p).eq('id', id);
  if (error) return msg('Nie udało się zapisać: ' + error.message);
  if (o) closeM(o);
  await load('appeals'); view(); toast(okMsg);
}

/* ---------- Karta sprawy i rozpatrzenie (sędzia) ---------- */
function judgeModal(id) {
  const a = (D.appeals || []).find(x => x.id === id);
  if (!a) return msg('Nie znaleziono sprawy.');
  if (a.kind === 'pismo') return caseModal(id);
  const tr = apTargetRow(a), open = apOpen(a), kv = (k, v) => `<div><dt>${k}</dt><dd>${v}</dd></div>`;
  const sources = tr && a.target_type === 'discipline' ? D.discipline.filter(x => x.converted_into === tr.id) : [];
  const light = tr && a.target_type === 'discipline' ? (LIGHTER[tr.kind] || []) : ['x'];
  const head = `<dl class="kv">${kv('Nr sprawy', esc(a.case_no || '—'))}${kv('Uczeń', esc(lbl('students', a.student_id)))}${kv('Klasa', esc(stClass(a.student_id)))}${kv('Wnoszący', esc(a.filed_by || '—'))}${kv('Data złożenia', esc(a.filed_date || '—'))}${kv('Żądanie', esc(a.request || '—'))}${kv('Rozprawa', esc(a.hearing_date || '—'))}${kv('Status', fmt(a.status))}</dl>
   <p class="mu ap-n">Odwołanie wniesione do protokołu w imieniu ucznia.</p>
   <h4 class="ap-h">Zaskarżona decyzja</h4><p class="ap-t">${esc(a.target_label || '—')}</p><p class="ap-t mu">Obecny stan: ${esc(apCurrent(a))}</p>
   <h4 class="ap-h">Uzasadnienie odwołania</h4><p class="ap-t pre">${esc(a.reason || '—')}</p>`;
  let body = head;
  if (a.status === 'rozpatrzone') {
    body += `<h4 class="ap-h">Wyrok</h4><p class="ap-t">${fmt(a.decision)} <span class="mu">${esc(a.decision_date || '')}</span></p>${a.changes ? `<p class="ap-t pre">${esc(a.changes)}</p>` : ''}${a.justification ? `<h4 class="ap-h">Uzasadnienie wyroku</h4><p class="ap-t pre">${esc(a.justification)}</p>` : ''}
     <div class="ma"><button class="g" id="cl">Zamknij</button><button class="g" id="ed">Edytuj sprawę</button><button class="g" id="un">Cofnij wyrok</button><button class="p" id="pv">Wyrok (PDF)</button></div>`;
  } else if (a.status === 'wycofane') {
    body += `<h4 class="ap-h">Odwołanie wycofane</h4><p class="ap-t pre">${esc(a.changes || '')}</p><div class="ma"><button class="g" id="cl">Zamknij</button><button class="g" id="ed">Edytuj sprawę</button><button class="p" id="ro">Otwórz ponownie</button></div>`;
  } else {
    body += `<h4 class="ap-h">Rozstrzygnięcie sędziego</h4>
    <form id="jf" class="mf">
     <div class="dec3 full" role="radiogroup" aria-label="Rozstrzygnięcie">
      <label class="dcard"><input type="radio" name="dec" value="umorzono"><span><b>Umorzyć</b><small>decyzja przestaje obowiązywać</small></span></label>
      <label class="dcard"><input type="radio" name="dec" value="złagodzono"${light.length ? '' : ' disabled'}><span><b>Złagodzić</b><small>${light.length ? 'zmniejszasz karę lub stopień decyzji' : 'najniższy stopień, nie ma jak złagodzić'}</small></span></label>
      <label class="dcard"><input type="radio" name="dec" value="utrzymano w mocy"><span><b>Nic nie zmieniać</b><small>decyzja zostaje w mocy</small></span></label>
     </div>
     ${tr ? `<div class="mf full" id="mit" hidden>${mitHtml(a, tr)}</div>` : '<p class="em full hint">Zaskarżony wpis został usunięty, więc wyrok zostanie zapisany bez zmian w danych.</p>'}
     ${sources.length ? `<label class="ck full" id="rst" hidden><input type="checkbox" name="m_restore">Przywróć jako aktywne wcześniejsze wpisy, z których powstał ten wpis (${sources.length}). Przy kolejnym wpisie mogą zostać przeliczone ponownie</label>` : ''}
     <label>Data wyroku<input type="date" name="dd" value="${today()}" required></label>
     <label>Data rozprawy<input type="date" name="hd" value="${esc(a.hearing_date || '')}"></label>
     <label class="full">Uzasadnienie wyroku<textarea name="just" rows="4" placeholder="Dlaczego tak rozstrzygasz (pojawi się na wydruku wyroku)"></textarea></label>
     <div class="ma"><button type="button" class="g" id="cl">Zamknij</button><button type="button" class="g" id="wd">Wycofaj odwołanie</button><button type="button" class="g" id="hr">Zapisz jako „w rozpatrywaniu”</button><button class="p">Wydaj wyrok</button></div></form>`;
  }
  const o = modal('Sąd Szkolny: sprawa ' + esc(a.case_no || ''), body);
  const $$ = s => o.querySelector(s);
  if ($$('#cl')) $$('#cl').onclick = () => closeM(o);
  if ($$('#ed')) $$('#ed').onclick = () => { closeM(o); openForm('appeals', a.id); };
  if ($$('#un')) $$('#un').onclick = () => undoVerdict(a.id);
  if ($$('#pv')) $$('#pv').onclick = () => verdictPrint(a.id);
  if ($$('#ro')) $$('#ro').onclick = () => apSetStatus(a.id, {status: 'złożone', decision: null, decision_date: null, changes: null}, 'Sprawa otwarta ponownie.', o);
  const f = $$('#jf');
  if (f) {
    const upd = () => {
      const d = (f.querySelector('input[name=dec]:checked') || {}).value, mit = $$('#mit'), rst = $$('#rst');
      if (mit) {
        const on = d === 'złagodzono';
        mit.hidden = !on;
        mit.querySelectorAll('input,select,textarea').forEach(x => { x.disabled = !on; });
        if (on) {
          if (a.target_type === 'penalties') {
            const k = f.elements.m_kind.value, vis = {amount: MONEY.includes(k), hours: HOURS_K.includes(k), from: PERIOD_K.includes(k), to: PERIOD_K.includes(k)};
            mit.querySelectorAll('[data-w]').forEach(l => { const ok = vis[l.dataset.w]; l.hidden = !ok; l.querySelectorAll('input').forEach(x => { x.disabled = !ok; }); });
          } else if (a.target_type === 'discipline') {
            const to = f.elements.m_to.value, ind = f.elements.m_ind.checked;
            const vis = {until: to === 'skrócenie' || (to === 'zawieszenie' && !ind), ind: to === 'zawieszenie', skip: to !== 'skrócenie' && to !== 'zawieszenie'};
            mit.querySelectorAll('[data-dw]').forEach(l => { const ok = vis[l.dataset.dw]; l.hidden = !ok; l.querySelectorAll('input').forEach(x => { x.disabled = !ok; }); });
          }
        }
      }
      if (rst) { rst.hidden = d !== 'umorzono'; rst.querySelectorAll('input').forEach(x => { x.disabled = d !== 'umorzono'; }); }
    };
    f.addEventListener('change', upd); f.addEventListener('input', upd); upd();
    f.onsubmit = async e => {
      e.preventDefault();
      const d = f.querySelector('input[name=dec]:checked');
      if (!d) return msg('Wybierz rozstrzygnięcie: umorzyć, złagodzić albo nic nie zmieniać.');
      await verdictRun(a, d.value, f, o);
    };
    $$('#hr').onclick = () => apSetStatus(a.id, {status: 'w rozpatrywaniu', hearing_date: f.elements.hd.value || null}, 'Sprawa w rozpatrywaniu.', o);
    $$('#wd').onclick = () => ask('Odnotować wycofanie odwołania ' + (a.case_no || '') + '? Zaskarżona decyzja pozostanie bez zmian.', () => apSetStatus(a.id, {status: 'wycofane', decision: null, decision_date: today(), changes: 'Odwołanie zostało wycofane. Zaskarżona decyzja pozostaje bez zmian.'}, 'Odwołanie wycofane.', o), 'Tak, wycofaj');
  }
}

/* ---------- Wydruk wyroku ---------- */
function verdictPrint(id) {
  const a = (D.appeals || []).find(x => x.id === id);
  if (!a || a.status !== 'rozpatrzone') return;
  if (a.kind === 'pismo') return casePrint(id);
  const pre = s => `<p style="white-space:pre-line">${esc(s)}</p>`;
  $('#pc').innerHTML = `<h1>Wyrok Sądu Szkolnego</h1><p>Sygnatura sprawy: <b>${esc(a.case_no || '—')}</b>. Data wyroku: <b>${esc(a.decision_date || '')}</b>. Wydruk: ${today()}.</p>
  <h2>Strony</h2><p>Uczeń: <b>${esc(lbl('students', a.student_id))}</b>, klasa ${esc(stClass(a.student_id))}.<br>Odwołanie złożono ${esc(a.filed_date || '')} (wnoszący: ${esc(a.filed_by || '—')}), wniesione do protokołu w imieniu ucznia. Żądanie: ${esc(a.request || '—')}.${a.hearing_date ? ' Rozprawa: ' + esc(a.hearing_date) + '.' : ''}</p>
  <h2>Zaskarżona decyzja</h2>${pre(a.target_label || '—')}
  <h2>Uzasadnienie odwołania</h2>${pre(a.reason || '—')}
  <h2>Rozstrzygnięcie</h2><p>Sąd Szkolny <b>${esc(a.decision || '')}</b>.</p>${a.changes ? pre(a.changes) : ''}
  ${a.justification ? '<h2>Uzasadnienie wyroku</h2>' + pre(a.justification) : ''}
  <p><br><br>Sędzia: <b>${esc(judgeName())}</b></p><p><br>Podpis: ........................................</p>`;
  document.body.classList.add('pc');
  setTimeout(() => print(), 150);
}

/* ---------- Widok: Sąd Szkolny (wokanda i rejestr spraw) ---------- */
function courtV(m) {
  const all = (D.appeals || []).filter(a => okSem({date: a.filed_date}));
  const open = all.filter(apOpen), done = all.filter(a => a.status === 'rozpatrzone'), wd = all.filter(a => a.status === 'wycofane');
  const cnt = d => done.filter(a => a.decision === d).length;
  const t = today(), tm = ymd(new Date(Date.now() + 864e5));
  const hear = open.filter(a => a.hearing_date === t || a.hearing_date === tm);
  const st = CF.st || (open.length ? 'open' : 'all');
  const cards = [['Do rozpatrzenia', open.length, 'w rozpatrywaniu: ' + open.filter(a => a.status === 'w rozpatrywaniu').length, open.length ? 'er' : ''], ['Umorzono', cnt('umorzono'), 'rozpatrzonych spraw: ' + done.length, ''], ['Złagodzono', cnt('złagodzono'), 'wycofanych odwołań: ' + wd.length, ''], ['Utrzymano w mocy', cnt('utrzymano w mocy'), 'wszystkich spraw: ' + all.length, '']];
  const kinds = [['penalties', 'Kary administracyjne'], ['notes', 'Uwagi'], ['discipline', 'Upomnienia, nagany, zawieszenia, wyrzucenia']];
  m.innerHTML = `${hear.length ? `<div class="al" role="status">${ic('alert', 20)}<div><b>Rozprawy:</b> ${hear.map(a => esc((a.hearing_date === t ? 'dziś' : 'jutro') + ' – ' + lbl('students', a.student_id) + ' (' + (a.case_no || '') + ')')).join('; ')}</div></div>` : ''}
  <div class="stats">${cards.map(c => `<div class="sc ${c[3]}"><div class="v">${c[1]}</div><div class="l">${c[0]}</div><div class="s">${c[2]}</div></div>`).join('')}</div>
  <div class="bar np"><div class="bl"><button class="p" id="cn">${ic('plus', 16)}Nowe pismo odwoławcze</button>
   <div class="sg2" role="group" aria-label="Filtr spraw">${[['open', 'Do rozpatrzenia (' + open.length + ')'], ['done', 'Rozpatrzone (' + done.length + ')'], ['wd', 'Wycofane (' + wd.length + ')'], ['all', 'Wszystkie (' + all.length + ')']].map(([v, l]) => `<button type="button" data-cs="${v}" class="${st === v ? 'on' : ''}">${l}</button>`).join('')}</div></div>
   <div class="br"><label class="sf">${ic('search', 16)}<input id="cq" type="search" placeholder="Szukaj w sprawach…" aria-label="Szukaj w sprawach" value="${esc(CF.q)}"></label>
   <select id="cc" aria-label="Klasa"><option value="">Wszystkie klasy</option>${D.classes.map(x => `<option value="${x.id}"${CF.c === x.id ? ' selected' : ''}>${esc(x.name)}</option>`).join('')}</select>
   <button type="button" class="g" id="ccsv">Eksport CSV</button><button type="button" class="g" id="cpr">Drukuj / PDF</button></div></div>
  <div class="rc np" id="crc"></div><div class="w" id="ct"></div>
  <h2>Zestawienie spraw według rodzaju decyzji</h2>
  ${tb(['Rodzaj decyzji', 'Odwołań', 'W toku', 'Umorzono', 'Złagodzono', 'Utrzymano w mocy', 'Wycofane'], kinds.map(([k, l]) => { const x = all.filter(a => a.target_type === k); return [l, x.length, x.filter(apOpen).length, x.filter(a => a.decision === 'umorzono').length, x.filter(a => a.decision === 'złagodzono').length, x.filter(a => a.decision === 'utrzymano w mocy').length, x.filter(a => a.status === 'wycofane').length]; }))}
  ${pozSummary()}
  <p class="mu np">Jak to działa: wnosisz odwołanie w imieniu ucznia (przycisk „Nowe odwołanie” albo „Odwołanie” przy karze, uwadze lub wpisie dyscyplinarnym), a potem jako sędzia rozpatrujesz je: umarzasz, łagodzisz albo nic nie zmieniasz. Wyrok możesz wydrukować i, w razie pomyłki, cofnąć.</p>`;
  const rows = () => {
    const qq = CF.q.toLowerCase();
    return all.filter(a => st === 'all' || (st === 'open' && apOpen(a)) || (st === 'done' && a.status === 'rozpatrzone') || (st === 'wd' && a.status === 'wycofane'))
      .filter(a => (!CF.c || (D.students.find(s => s.id === a.student_id) || {}).class_id === CF.c) && (!qq || [a.case_no, lbl('students', a.student_id), a.target_kind, a.target_label, a.reason, a.decision, a.justification, a.changes].join(' ').toLowerCase().includes(qq)))
      .sort((x, y) => (apOpen(x) ? 0 : 1) - (apOpen(y) ? 0 : 1) || (apOpen(x) ? String(x.hearing_date || '9999').localeCompare(String(y.hearing_date || '9999')) || String(x.filed_date).localeCompare(String(y.filed_date)) : String(y.decision_date || y.filed_date).localeCompare(String(x.decision_date || x.filed_date))));
  };
  const drawC = () => {
    const rs = rows();
    $('#crc').textContent = 'Spraw: ' + rs.length;
    $('#ct').innerHTML = rs.length ? `<table><tr><th>Nr sprawy</th><th>Złożono</th><th>Uczeń</th><th>Klasa</th><th>Dotyczy</th><th>Zaskarżona decyzja</th><th>Żądanie</th><th>Rozprawa</th><th>Status</th><th>Wyrok</th><th class="np"></th></tr>${rs.map(a => `<tr><td><b>${esc(a.case_no || '—')}</b></td><td>${esc(a.filed_date || '')}</td><td>${esc(lbl('students', a.student_id))}</td><td>${esc(stClass(a.student_id))}</td><td>${esc(a.target_kind || '')}</td><td class="lt">${esc(cut(a.target_label, 140))}</td><td>${esc(a.request || '')}</td><td>${esc(a.hearing_date || '')}</td><td>${fmt(a.status)}</td><td>${a.decision ? fmt(a.decision) : ''}</td><td class="np ra"><button class="p sm" data-ac="${a.id}">${apOpen(a) ? 'Rozpatrz' : 'Szczegóły'}</button>${a.status === 'rozpatrzone' ? `<button class="e" data-av="${a.id}">Wyrok (PDF)</button>` : ''}<button class="e" data-ea="appeals|${a.id}">Edytuj</button><button class="d" data-da="appeals|${a.id}">Usuń</button></td></tr>`).join('')}</table>`
      : '<div class="empty">' + ic('court', 28) + '<b>Brak spraw</b><span>' + (all.length ? 'Zmień filtr, aby zobaczyć inne sprawy.' : 'Dodaj pierwsze odwołanie przyciskiem „Nowe odwołanie”.') + '</span></div>';
    document.querySelectorAll('#ct [data-av]').forEach(b => b.onclick = () => verdictPrint(b.dataset.av));
    bindActs();
  };
  drawC();
  $('#cn').onclick = () => pismoForm();
  m.querySelectorAll('[data-cs]').forEach(b => b.onclick = () => { CF.st = b.dataset.cs; view(); });
  $('#cq').oninput = e => { CF.q = e.target.value; drawC(); };
  $('#cc').onchange = e => { CF.c = e.target.value; drawC(); };
  $('#cpr').onclick = () => print();
  $('#ccsv').onclick = () => {
    const q = s => '"' + String(s ?? '').replace(/"/g, '""') + '"';
    const txt = [['Nr sprawy', 'Złożono', 'Uczeń', 'Klasa', 'Dotyczy', 'Zaskarżona decyzja', 'Wnoszący', 'Żądanie', 'Uzasadnienie odwołania', 'Rozprawa', 'Status', 'Wyrok', 'Data wyroku', 'Zmiany', 'Uzasadnienie wyroku'].map(q).join(';'),
      ...rows().map(a => [a.case_no, a.filed_date, lbl('students', a.student_id), stClass(a.student_id), a.target_kind, a.target_label, a.filed_by, a.request, a.reason, a.hearing_date, a.status, a.decision, a.decision_date, a.changes, a.justification].map(q).join(';'))].join('\n');
    dl('sad-szkolny.csv', '\ufeff' + txt, 'text/csv');
  };
}
function judgeNameModal() {
  const o = modal('Sędzia Sądu Szkolnego', `<form id="jnf" class="mf"><label class="full">Imię i nazwisko sędziego (na wydrukach wyroków)<input name="n" value="${esc((D.settings[0] || {}).judge_name || '')}" placeholder="Sędzia Sądu Szkolnego"></label>
  <div class="ma"><button type="button" class="g" id="cx">Anuluj</button><button class="p">Zapisz</button></div></form>`);
  o.querySelector('#cx').onclick = () => closeM(o);
  o.querySelector('#jnf').onsubmit = async e => {
    e.preventDefault();
    if (!(await saveSet({judge_name: e.target.n.value.trim() || null}))) return;
    closeM(o); view(); toast('Zapisano.');
  };
}

/* =====================================================================
   SĄD SZKOLNY, CZĘŚĆ 2 (v1.02.00): pisma odwoławcze z wieloma pozycjami, odwołania od ocen 1 i 1+,
   świadkowie, zeznania, pytania, dowody, tłumacz, osobne i OSTATECZNE wyroki dla każdej pozycji.
   Stary moduł (pojedyncze odwołania z v1.01.00) działa dalej bez zmian.
   ===================================================================== */
const AP2 = ['appeal_items', 'appeal_witnesses', 'appeal_statements', 'appeal_evidence'];
AP2.forEach(t => { if (!TABLES.includes(t)) TABLES.push(t); if (!BK.includes(t)) BK.push(t); });
DEP.appeals = [['appeal_items', 'appeal_id']];
DEP.appeal_items = [['appeal_witnesses', 'item_id'], ['appeal_statements', 'item_id'], ['appeal_evidence', 'item_id']];
Object.assign(T, {
  appeal_items: {l: 'Sąd: pozycje pism odwoławczych', s: ['created_at'], f: [['target_kind', 'Dotyczy', 'text'], ['target_label', 'Zaskarżona decyzja', 'area'], ['reason', 'Uzasadnienie', 'area'], ['status', 'Status', 'text'], ['decision', 'Wyrok', 'text']]},
  appeal_witnesses: {l: 'Sąd: świadkowie', s: ['created_at'], f: [['name', 'Świadek', 'text'], ['kind', 'Rodzaj', 'text'], ['circumstances', 'Okoliczności', 'area']]},
  appeal_statements: {l: 'Sąd: zeznania i wyjaśnienia', s: ['created_at'], f: [['kind', 'Rodzaj', 'text'], ['author', 'Autor', 'text'], ['text', 'Treść', 'area']]},
  appeal_evidence: {l: 'Sąd: dowody', s: ['created_at'], f: [['kind', 'Rodzaj', 'text'], ['title', 'Tytuł', 'text'], ['description', 'Opis', 'area']]}
});
T.grades.x.push(['Odwołanie', r => apStr('grades', r.id)], ['Unieważniona', r => r.annulled ? 'tak' : '']);

const AP_TN = {grades: 'Ocena', notes: 'Uwaga', discipline: 'Kara dyscyplinarna', penalties: 'Kara administracyjna'};
const WIT_SELF = 'zgłoszony przez ucznia', WIT_COURT = 'wskazany przez sąd';
const EV_K = ['dokument', 'zdjęcie', 'wiadomość', 'zeznanie świadka', 'inne wyjaśnienie'];
const NOTICE_SELF = 'OBOWIĄZEK MÓWIENIA PRAWDY: świadek, który sam się zgłosił, ma obowiązek mówić prawdę. Za świadome kłamstwo może zostać ukarany zawieszeniem w prawach ucznia na okres maksymalnie 3 dni (kara może być krótsza).';
const NOTICE_COURT = 'ŚWIADEK WSKAZANY PRZEZ SĄD: nie ma obowiązku odpowiadać na pytania i może odmówić odpowiedzi bez żadnych konsekwencji. Jeżeli odpowie, również nie ponosi żadnych konsekwencji, bez względu na treść odpowiedzi. Kara zawieszenia dla świadków zgłaszających się samodzielnie go nie dotyczy.';
const NOTICE_FINAL = 'Wyrok Sądu Szkolnego jest OSTATECZNY. Nie przysługuje od niego odwołanie. Po wydaniu wyroku sprawa zostaje zamknięta i nie można ponownie zaskarżyć tego samego rozstrzygnięcia.';
const MAXFILE = 1500000;
const isOneG = v => /^1\+?$/.test(String(v ?? '').replace(/\s/g, ''));
const loadAp = () => Promise.all(['appeals', ...AP2].map(load));
const byCr = (a, b) => String(a.created_at).localeCompare(String(b.created_at));
const itemsOf = id => (D.appeal_items || []).filter(i => i.appeal_id === id).sort((a, b) => (a.pos || 0) - (b.pos || 0) || byCr(a, b));
const itOpen = i => i.status === 'oczekuje';
const itWit = id => (D.appeal_witnesses || []).filter(w => w.item_id === id).sort(byCr);
const itEv = id => (D.appeal_evidence || []).filter(e => e.item_id === id).sort(byCr);
const itSt = id => (D.appeal_statements || []).filter(s => s.item_id === id).sort(byCr);
// pozycja pisma widziana jak odwołanie (dla przycisków i statusów przy ocenach, uwagach i karach)
const apItemAs = i => { const h = (D.appeals || []).find(x => x.id === i.appeal_id) || {}; return {id: i.appeal_id, item: true, target_type: i.target_type, target_id: i.target_id, status: i.status === 'rozpatrzone' ? 'rozpatrzone' : (i.status === 'wycofane' || h.status === 'wycofane') ? 'wycofane' : h.status === 'w rozpatrywaniu' ? 'w rozpatrywaniu' : 'złożone', decision: i.decision, created_at: i.created_at || h.created_at}; };
const apBusy = (t, id) => apFor(t, id).some(apOpen);
const apDone = (t, id) => apFor(t, id).some(a => a.status === 'rozpatrzone');
// powód, dla którego od danej oceny nie można się odwołać ('' = można)
const gradeWhy = r => {
  if (!isOneG(r.value)) return 'Odwołać można się tylko od oceny 1 lub 1+.';
  if (r.annulled) return 'Ocena została już unieważniona.';
  if (r.correction_of) return 'To ocena po poprawie. Uczeń skorzystał już z możliwości poprawy, więc nie może się od niej odwołać.';
  if (D.grades.some(x => x.correction_of === r.id)) return 'Uczeń skorzystał już z poprawy tej oceny i nie może się od niej odwołać.';
  if (r.can_correct) return 'Tę ocenę nadal można poprawić. Odwołanie będzie możliwe, gdy nie będzie już możliwości poprawy (odznacz „Można poprawić”).';
  return '';
};
const whyNot = (t, r) => apDone(t, r.id) ? 'Sąd już rozstrzygnął odwołanie od tej decyzji. Wyrok jest ostateczny.' : apBusy(t, r.id) ? 'Odwołanie od tej decyzji jest już w toku.' : t === 'grades' ? gradeWhy(r) : canAppeal(t, r) ? '' : 'Od tej decyzji nie można się odwołać.';
const canAppealNew = (t, r) => !whyNot(t, r);
const apLabel = (t, r) => t === 'grades' ? 'ocena ' + r.value + ' z przedmiotu ' + lbl('subjects', r.subject_id) + ' (' + r.kind + ', ' + r.date + (r.description ? ', za: ' + r.description : '') + ')' : apTargetLabel(t, r);
const apKindOf = (t, r) => t === 'grades' ? 'ocena ' + r.value : t === 'notes' ? 'uwaga' : r.kind;
const itCur = i => { const r = apTargetRow(i); if (!r) return 'wpis został usunięty'; return i.target_type === 'grades' ? (r.annulled ? 'unieważniona' : 'obowiązuje') : apCurrent(i); };
const apTargetsFor = (sid, exclude) => {
  const out = [];
  ['grades', 'notes', 'discipline', 'penalties'].forEach(t => (D[t] || []).filter(r => r.student_id === sid && canAppealNew(t, r) && !(exclude || []).includes(t + '|' + r.id)).forEach(r => out.push([t, r])));
  return out.sort((a, b) => String(b[1].date).localeCompare(String(a[1].date)));
};
const fileTo64 = f => new Promise((res, rej) => { const r = new FileReader(); r.onload = () => res(r.result); r.onerror = () => rej(r.error); r.readAsDataURL(f); });
const okUrl = u => !u || /^https?:\/\/\S+$/i.test(u);
const prePre = s => `<p class="ap-t pre">${esc(s)}</p>`;

/* ---------- Formularz pisma odwoławczego (wiele pozycji) ---------- */
function pismoForm(pre, ap) {
  pre = pre || {};
  if (!D.students.length) return msg('Najpierw dodaj uczniów.');
  const append = !!ap;
  const opt = s => `<option value="${s.id}"${s.id === (append ? ap.student_id : pre.student_id) ? ' selected' : ''}>${esc(s.last_name + ' ' + s.first_name)}</option>`;
  const grp = D.classes.slice().sort((a, b) => a.name.localeCompare(b.name, 'pl')).map(c => {
    const st = D.students.filter(s => s.class_id === c.id).sort((a, b) => a.last_name.localeCompare(b.last_name, 'pl'));
    return st.length ? `<optgroup label="${esc(c.name)}">${st.map(opt).join('')}</optgroup>` : '';
  }).join('');
  const orph = D.students.filter(s => !D.classes.some(c => c.id === s.class_id));
  const o = modal(append ? 'Dodaj pozycje do pisma ' + esc(ap.case_no || '') : 'Pismo odwoławcze do Sądu Szkolnego', `<form id="pf" class="mf"><span id="bl" hidden></span>
   <p class="em full hint">Jedno pismo może zawierać wiele odwołań: od ocen 1 i 1+, uwag, kar dyscyplinarnych i kar administracyjnych. Każda pozycja ma własne uzasadnienie, dowody, świadków i osobny wyrok. Dowody i świadków dodasz do każdej pozycji w karcie sprawy.</p>
   <div class="fin full">${ic('alert', 18)}<div>${esc(NOTICE_FINAL)}</div></div>
   <label class="full">Uczeń<select name="s" required${append ? ' disabled' : ''}><option value="">— wybierz ucznia —</option>${grp}${orph.length ? `<optgroup label="— bez klasy —">${orph.map(opt).join('')}</optgroup>` : ''}</select></label>
   ${append ? '' : `<label>Wnoszący<select name="by">${FILER.map(x => `<option>${esc(x)}</option>`).join('')}</select></label>
   <label>Data złożenia<input type="date" name="d" value="${today()}" required></label>
   <label>Data rozprawy (opcjonalnie)<input type="date" name="h"></label>
   <label class="full">Wstęp do pisma (opcjonalnie)<textarea name="intro" rows="2" placeholder="Ogólne wyjaśnienie dotyczące całego pisma"></textarea></label>`}
   <div class="full" id="its"></div>
   <div class="full"><button type="button" class="g" id="addit">+ Dodaj kolejną pozycję do pisma</button></div>
   <details class="full" id="nof"><summary>Oceny 1 i 1+, od których (jeszcze) nie można się odwołać</summary><div id="nof2" class="mu"></div></details>
   <div class="ma"><button type="button" class="g" id="cx">Anuluj</button><button class="p">${append ? 'Dodaj pozycje' : 'Złóż pismo'}</button></div></form>`);
  const f = o.querySelector('#pf'), box = o.querySelector('#its'), sid = () => append ? ap.student_id : f.s.value;
  const labOf = v => { const [t, id] = String(v).split('|'), r = (D[t] || []).find(x => x.id === id); return r ? apLabel(t, r) : ''; };
  const optsFor = () => {
    if (!sid()) return '<option value="">— najpierw wybierz ucznia —</option>';
    const g = {};
    apTargetsFor(sid()).forEach(([t, r]) => (g[t] ||= []).push(`<option value="${t}|${r.id}">${esc(cut(apLabel(t, r), 150))}</option>`));
    const ks = Object.keys(g);
    return '<option value="">— wybierz, od czego się odwołujesz —</option>' + (ks.length ? ks.map(t => `<optgroup label="${esc(AP_TN[t])}">${g[t].join('')}</optgroup>`).join('') : '');
  };
  const sync = () => {
    const sels = [...box.querySelectorAll('select[name=tg]')], chosen = sels.map(s => s.value).filter(Boolean);
    sels.forEach(s => [...s.options].forEach(op => { op.disabled = !!op.value && op.value !== s.value && chosen.includes(op.value); }));
    [...box.children].forEach((b, i) => { b.querySelector('.pn').textContent = i + 1; b.querySelector('.rm').hidden = box.children.length < 2; });
    const L = sid() ? D.grades.filter(r => r.student_id === sid() && isOneG(r.value) && whyNot('grades', r)) : [];
    o.querySelector('#nof2').innerHTML = L.length ? '<ul>' + L.map(r => `<li>${esc(apLabel('grades', r))}: <b>${esc(whyNot('grades', r))}</b></li>`).join('') + '</ul>' : (sid() ? 'Brak takich ocen.' : 'Wybierz ucznia.');
  };
  const addBlock = val => {
    const d = document.createElement('fieldset');
    d.className = 'apit full';
    d.innerHTML = `<legend>Pozycja <span class="pn"></span></legend>
     <label class="full">Od czego odwołuje się uczeń<select name="tg" required></select></label>
     <label class="full">Dokładne wskazanie, czego dotyczy odwołanie<input name="what" placeholder="Uzupełni się po wyborze decyzji"></label>
     <label class="full">Uzasadnienie: dlaczego uczeń się odwołuje<textarea name="reason" rows="3" required></textarea></label>
     <label class="full">Argumenty ucznia<textarea name="args" rows="2" placeholder="Np. okoliczności, błędy w ocenie lub w ustaleniu faktów"></textarea></label>
     <label class="full">Dowód (opcjonalnie, krótki opis; kolejne dowody i pliki dodasz w karcie sprawy)<input name="ev"></label>
     <div class="full"><button type="button" class="d sm rm">Usuń tę pozycję</button></div>`;
    box.appendChild(d);
    const sel = d.querySelector('select'), w = d.querySelector('[name=what]');
    sel.innerHTML = optsFor();
    if (val && [...sel.options].some(x => x.value === val)) { sel.value = val; w.value = labOf(val); }
    w.oninput = () => { w.dataset.t = '1'; };
    sel.onchange = () => { if (!w.dataset.t || !w.value) { w.value = labOf(sel.value); delete w.dataset.t; } sync(); };
    d.querySelector('.rm').onclick = () => { d.remove(); sync(); };
    sync();
  };
  if (!append) f.s.onchange = () => { box.innerHTML = ''; addBlock(); };
  o.querySelector('#addit').onclick = () => { if (!sid()) return msg('Najpierw wybierz ucznia.'); if (!apTargetsFor(sid(), [...box.querySelectorAll('select[name=tg]')].map(s => s.value)).length) return msg('Uczeń nie ma więcej decyzji, od których można się odwołać.'); addBlock(); };
  o.querySelector('#cx').onclick = () => closeM(o);
  addBlock(pre.target_type && pre.target_id ? pre.target_type + '|' + pre.target_id : '');
  f.onsubmit = async e => {
    e.preventDefault();
    if (!f.reportValidity()) return;
    const bl = [...box.children].map(b => ({tg: b.querySelector('[name=tg]').value, what: b.querySelector('[name=what]').value.trim(), reason: b.querySelector('[name=reason]').value.trim(), args: b.querySelector('[name=args]').value.trim(), ev: b.querySelector('[name=ev]').value.trim()}));
    if (!bl.length || bl.some(x => !x.tg)) return msg('W każdej pozycji wybierz decyzję, od której składane jest odwołanie.');
    if (new Set(bl.map(x => x.tg)).size !== bl.length) return msg('Ta sama decyzja występuje w piśmie więcej niż raz.');
    for (const x of bl) { const [t, id] = x.tg.split('|'), r = (D[t] || []).find(y => y.id === id); if (!r) return msg('Nie znaleziono jednej z decyzji.'); const w = whyNot(t, r); if (w) return msg(apLabel(t, r) + ': ' + w); }
    let hdr = ap;
    if (!append) {
      const labels = bl.map(x => { const [t, id] = x.tg.split('|'); return apKindOf(t, (D[t] || []).find(y => y.id === id)); });
      const row = {student_id: f.s.value, case_no: nextCaseNo(), target_type: 'pismo', target_id: null, target_kind: 'pismo odwoławcze (' + bl.length + ')', target_label: cut(labels.join('; '), 400),
        filed_by: f.by.value, filed_date: f.d.value, request: null, reason: f.intro.value.trim() || 'Pismo odwoławcze obejmujące pozycje: ' + bl.length + '.', hearing_date: f.h.value || null, status: 'złożone', kind: 'pismo', final: false};
      const { data, error } = await sb.from('appeals').insert(row).select().single();
      if (error) return msg('Nie udało się zapisać pisma: ' + error.message + '. Czy uruchomiono schema_update_v11.sql?');
      hdr = data;
    }
    const base = append ? itemsOf(ap.id).length : 0;
    const rows = bl.map((x, n) => { const [t, id] = x.tg.split('|'), r = D[t].find(y => y.id === id); return {appeal_id: hdr.id, student_id: hdr.student_id, pos: base + n + 1, target_type: t, target_id: id, target_kind: apKindOf(t, r), target_label: apLabel(t, r), what: x.what || apLabel(t, r), reason: x.reason, args: x.args || null, status: 'oczekuje'}; });
    const { data: its, error: e2 } = await sb.from('appeal_items').insert(rows).select();
    if (e2) { if (!append) await sb.from('appeals').delete().eq('id', hdr.id); return msg('Nie udało się zapisać pozycji pisma: ' + e2.message + '. Czy uruchomiono schema_update_v11.sql?'); }
    const evr = [];
    bl.forEach((x, n) => { if (x.ev) evr.push({appeal_id: hdr.id, item_id: its.find(y => y.pos === base + n + 1).id, kind: 'inne wyjaśnienie', title: 'Dowód wskazany w piśmie', description: x.ev, added_by: 'uczeń', ev_date: today()}); });
    if (evr.length) await sb.from('appeal_evidence').insert(evr);
    if (append && hdr.status === 'rozpatrzone') await sb.from('appeals').update({status: 'w rozpatrywaniu', decision: null, final: false}).eq('id', hdr.id);
    closeM(o); await Promise.all(TABLES.map(load)); view();
    toast((append ? 'Dodano pozycje do pisma ' : 'Złożono pismo ') + hdr.case_no + ' (pozycji: ' + rows.length + ').');
    if (append) refreshCase(hdr.id); else caseModal(hdr.id);
  };
}

/* ---------- Pomocnicze zapisy ---------- */
async function syncHeader(aid) {
  await load('appeal_items');
  const a = (D.appeals || []).find(x => x.id === aid), its = itemsOf(aid);
  if (!a || !its.length) return;
  const open = its.filter(itOpen), dec = its.filter(i => i.status === 'rozpatrzone');
  let p;
  if (open.length) p = {status: dec.length || a.status === 'w rozpatrywaniu' ? 'w rozpatrywaniu' : a.status, decision: null, decision_date: null, final: false};
  else if (!dec.length) p = {status: 'wycofane', decision: null, decision_date: today(), changes: 'Wszystkie pozycje pisma wycofano.', final: false};
  else {
    const c = d => dec.filter(i => i.decision === d).length;
    p = {status: 'rozpatrzone', decision: 'rozstrzygnięć: ' + dec.length + ' (uwzględniono: ' + c('uwzględniono') + ', częściowo: ' + c('uwzględniono częściowo') + ', oddalono: ' + c('oddalono') + ')', decision_date: dec.map(i => i.decision_date || '').sort().pop() || today(), final: true};
  }
  const { error } = await sb.from('appeals').update(p).eq('id', aid);
  if (error) msg('Nie udało się zaktualizować statusu pisma: ' + error.message);
}
let CASE_O = null;
async function refreshCase(id) {
  const old = CASE_O && CASE_O.isConnected ? CASE_O : null, sc = old ? old.scrollTop : 0;
  await Promise.all(TABLES.map(load));
  if (old) closeM(old);
  view(); caseModal(id);
  if (CASE_O) CASE_O.scrollTop = sc;
}
const dbErr = (er, w) => msg((w || 'Nie udało się zapisać') + ': ' + er.message + '. Czy uruchomiono schema_update_v11.sql?');

/* ---------- Karta sprawy (pismo i jego pozycje) ---------- */
function stmtHtml(s, can) {
  const q = s.kind === 'pytanie do świadka';
  return `<div class="apr stm"><div><span class="bd ${q ? 'wa' : s.refused ? 'mu' : 'in'}">${esc(s.kind)}</span> <b>${esc(s.author || '')}</b> <span class="mu">${esc(dmy(s.stmt_date))}</span></div>
   ${s.refused ? '<p class="ap-t"><i>Odmowa udzielenia odpowiedzi (bez konsekwencji).</i></p>' : prePre(s.text || '')}
   ${s.translated ? `<div class="tr"><b>Tłumaczenie${s.lang ? ' (język oryginału: ' + esc(s.lang) + ')' : ''}${s.translator ? ', tłumacz: ' + esc(s.translator) : ''}:</b>${prePre(s.translation || '')}<small class="mu">Treść powyżej to oryginał, zachowany bez zmian.</small></div>` : ''}
   ${can ? `<button type="button" class="d sm" data-a="sd" data-x="${s.id}">Usuń</button>` : ''}</div>`;
}
function itemCard(a, i, idx, can, openAll) {
  const op = itOpen(i), ev = itEv(i.id), wi = itWit(i.id), st = itSt(i.id), free = st.filter(s => !s.witness_id);
  const kv = (k, v) => `<div><dt>${k}</dt><dd>${v}</dd></div>`;
  const badge = op ? '<span class="bd wa">czeka na rozstrzygnięcie</span>' : i.status === 'wycofane' ? '<span class="bd mu">wycofana</span>' : `<span class="bd ${i.decision === 'oddalono' ? 'er' : 'ok'}">${esc(i.decision)}</span> <span class="bd in">wyrok ostateczny</span>`;
  const evH = ev.length ? ev.map(e => `<div class="apr"><div><span class="bd in">${esc(e.kind)}</span> <b>${esc(e.title || '')}</b> <span class="mu">${esc(dmy(e.ev_date))}${e.added_by ? ', dodał: ' + esc(e.added_by) : ''}</span></div>
     ${e.description ? prePre(e.description) : ''}${e.url ? `<p><a href="${esc(e.url)}" target="_blank" rel="noopener noreferrer">${esc(cut(e.url, 80))}</a></p>` : ''}
     ${e.file_name ? `<p><button type="button" class="e" data-a="evf" data-x="${e.id}">Otwórz plik: ${esc(e.file_name)}</button></p>` : ''}
     ${e.translated ? `<div class="tr"><b>Tłumaczenie${e.lang ? ' (język oryginału: ' + esc(e.lang) + ')' : ''}${e.translator ? ', tłumacz: ' + esc(e.translator) : ''}:</b>${prePre(e.translation || '')}<small class="mu">Opis powyżej to oryginał, zachowany bez zmian.</small></div>` : ''}
     ${can ? `<button type="button" class="d sm" data-a="evd" data-x="${e.id}">Usuń dowód</button>` : ''}</div>`).join('') : '<p class="mu">Brak dowodów.</p>';
  const witH = wi.length ? wi.map(w => {
    const self = w.kind === WIT_SELF, ws = st.filter(s => s.witness_id === w.id), qs = ws.filter(s => s.kind === 'pytanie do świadka');
    return `<div class="apr wit"><div><span class="bd ${self ? 'wa' : 'in'}">${esc(w.kind)}</span> <b>${esc(w.name || lbl('students', w.student_id))}</b> <span class="mu">${esc(w.status || '')}</span>${w.penalty_id ? ' <span class="bd er">ukarany za kłamstwo: ' + esc(w.penalty_days || '') + ' dni</span>' : ''}</div>
     <p class="ap-t"><b>Okoliczności:</b> ${esc(w.circumstances || '—')}</p><p class="ap-n mu">${esc(self ? NOTICE_SELF : NOTICE_COURT)}</p>
     ${ws.map(s => stmtHtml(s, can)).join('')}
     <div class="ra2">${can ? `<button type="button" class="e" data-a="wst" data-x="${w.id}|zeznanie">${self ? 'Zapisz zeznanie' : 'Zapisz wypowiedź / odmowę'}</button><button type="button" class="e" data-a="wst" data-x="${w.id}|pytanie">Zadaj pytanie</button>${qs.filter(q => !ws.some(s => s.reply_to === q.id)).map(q => `<button type="button" class="e" data-a="wans" data-x="${q.id}">Odpowiedź na pytanie z ${esc(dmy(q.stmt_date))}</button>`).join('')}` : ''}
     ${self && !w.penalty_id && w.student_id ? `<button type="button" class="d sm" data-a="lie" data-x="${w.id}">Ukarz za świadome kłamstwo</button>` : ''}${can ? `<button type="button" class="d sm" data-a="wd" data-x="${w.id}">Usuń świadka</button>` : ''}</div></div>`;
  }).join('') : '<p class="mu">Brak świadków.</p>';
  let ver = '';
  if (i.status === 'rozpatrzone') {
    const d = i.data || {};
    ver = `<h4 class="ap-h">Wyrok w tej pozycji</h4><div class="fin">${ic('alert', 18)}<div>${esc(NOTICE_FINAL)}</div></div>
     <dl class="kv">${kv('Czego dotyczy', esc(i.target_kind || ''))}${kv('Rozstrzygnięcie', fmt(i.decision))}${kv('Data rozstrzygnięcia', esc(dmy(i.decision_date)))}</dl>
     ${i.changes ? `<h4 class="ap-h">Treść rozstrzygnięcia</h4>${prePre(i.changes)}` : ''}<h4 class="ap-h">Uzasadnienie wyroku</h4>${prePre(i.justification || '—')}
     <h4 class="ap-h">Argumenty wzięte pod uwagę</h4>${prePre(i.considered || '—')}
     <h4 class="ap-h">Wykorzystane dowody i zeznania</h4>${(d.evidence || []).length || (d.statements || []).length ? '<ul>' + (d.evidence || []).map(e => `<li>${esc(e.kind)}: ${esc(e.title || '')}</li>`).join('') + (d.statements || []).map(s => `<li>${esc(s.label)}</li>`).join('') + '</ul>' : '<p class="mu">Nie wskazano.</p>'}
     <h4 class="ap-h">Świadkowie</h4>${(d.witnesses || []).length ? '<ul>' + d.witnesses.map(w => `<li>${esc(w.name)} (${esc(w.kind)})</li>`).join('') + '</ul>' : '<p class="mu">Brak świadków.</p>'}
     <div class="ma"><button type="button" class="p" data-a="pi" data-x="${i.id}">Wyrok w tej pozycji (PDF)</button></div>`;
  } else if (i.status === 'wycofane') ver = `<h4 class="ap-h">Pozycja wycofana</h4>${prePre(i.changes || 'Odwołanie w tej pozycji zostało wycofane. Zaskarżona decyzja pozostaje bez zmian.')}`;
  else if (can) ver = `<div class="ma"><button type="button" class="d" data-a="wdi" data-x="${i.id}">Wycofaj tę pozycję</button>${itemsOf(a.id).length > 1 ? `<button type="button" class="d" data-a="rmi" data-x="${i.id}">Usuń pozycję z pisma</button>` : ''}<button type="button" class="p" data-a="verdict" data-x="${i.id}">Wydaj wyrok w tej pozycji</button></div>`;
  return `<details class="apc"${op || openAll ? ' open' : ''}><summary><b>Pozycja ${idx + 1}</b> <span class="bd in">${esc(AP_TN[i.target_type] || i.target_type)}</span> ${esc(cut(i.target_kind, 40))} ${badge}</summary>
   <dl class="kv">${kv('Zaskarżona decyzja', esc(i.target_label || '—'))}${kv('Dokładnie czego dotyczy', esc(i.what || '—'))}${kv('Obecny stan decyzji', esc(itCur(i)))}</dl>
   <h4 class="ap-h">Uzasadnienie ucznia</h4>${prePre(i.reason || '—')}${i.args ? `<h4 class="ap-h">Argumenty ucznia</h4>${prePre(i.args)}` : ''}
   <h4 class="ap-h">Dowody (${ev.length})</h4>${evH}${can ? '<div class="ra2"><button type="button" class="e" data-a="evadd" data-x="' + i.id + '">+ Dodaj dowód</button></div>' : ''}
   <h4 class="ap-h">Świadkowie (${wi.length})</h4>${witH}${can ? '<div class="ra2"><button type="button" class="e" data-a="wadd" data-x="' + i.id + '">+ Dodaj świadka</button></div>' : ''}
   <h4 class="ap-h">Wyjaśnienia i stanowiska</h4>${free.length ? free.map(s => stmtHtml(s, can)).join('') : '<p class="mu">Brak wpisów.</p>'}
   ${can ? `<div class="ra2"><button type="button" class="e" data-a="sadd" data-x="${i.id}|wyjaśnienie ucznia">Wyjaśnienie ucznia</button><button type="button" class="e" data-a="sadd" data-x="${i.id}|stanowisko osoby, której decyzję zaskarżono">Stanowisko osoby, której decyzję zaskarżono</button><button type="button" class="e" data-a="sadd" data-x="${i.id}|dodatkowe wyjaśnienie">Dodatkowe wyjaśnienie</button></div>` : ''}
   ${ver}</details>`;
}
function caseModal(id) {
  const a = (D.appeals || []).find(x => x.id === id);
  if (!a) return msg('Nie znaleziono sprawy.');
  const its = itemsOf(id), done = its.filter(i => !itOpen(i)).length, can = a.status !== 'wycofane' && a.status !== 'rozpatrzone';
  const kv = (k, v) => `<div><dt>${k}</dt><dd>${v}</dd></div>`;
  const body = `<span id="bl" hidden></span><dl class="kv">${kv('Nr sprawy', esc(a.case_no || '—'))}${kv('Uczeń', esc(lbl('students', a.student_id)))}${kv('Klasa', esc(stClass(a.student_id)))}${kv('Wnoszący', esc(a.filed_by || '—'))}${kv('Data złożenia', esc(dmy(a.filed_date)))}${kv('Rozprawa', esc(dmy(a.hearing_date) || '—'))}${kv('Status', fmt(a.status))}${kv('Pozycji rozpatrzonych', done + ' z ' + its.length)}</dl>
   ${a.reason ? `<h4 class="ap-h">Wstęp do pisma</h4>${prePre(a.reason)}` : ''}
   <div class="fin">${ic('alert', 18)}<div>${esc(NOTICE_FINAL)} Każda pozycja pisma otrzymuje osobny wyrok.</div></div>
   <div class="apbar np">${its.map((i, n) => `<span class="bd ${itOpen(i) ? 'wa' : i.status === 'wycofane' ? 'mu' : i.decision === 'oddalono' ? 'er' : 'ok'}">${n + 1}. ${itOpen(i) ? 'czeka' : i.status === 'wycofane' ? 'wycofana' : esc(i.decision)}</span>`).join(' ')}</div>
   ${its.length ? its.map((i, n) => itemCard(a, i, n, can && itOpen(i), false)).join('') : '<p class="mu">To pismo nie ma pozycji.</p>'}
   <div class="ma">${can ? `<button type="button" class="g" data-h="add">+ Dodaj pozycję do pisma</button><button type="button" class="g" data-h="hear">Data rozprawy</button>${a.status === 'złożone' ? '<button type="button" class="g" data-h="start">Rozpocznij rozpatrywanie</button>' : ''}<button type="button" class="d" data-h="wd">Wycofaj nierozpatrzone pozycje</button>` : ''}<button type="button" class="g" data-h="pr">Drukuj / PDF</button><button type="button" class="p" data-h="cl">Zamknij</button></div>`;
  const o = modal('Sąd Szkolny: pismo ' + esc(a.case_no || ''), body);
  CASE_O = o;
  const q = s => o.querySelector(s);
  q('[data-h=cl]').onclick = () => closeM(o);
  q('[data-h=pr]').onclick = () => casePrint(id);
  if (q('[data-h=add]')) q('[data-h=add]').onclick = () => pismoForm({}, a);
  if (q('[data-h=start]')) q('[data-h=start]').onclick = async () => { const { error } = await sb.from('appeals').update({status: 'w rozpatrywaniu'}).eq('id', id); if (error) return dbErr(error); refreshCase(id); toast('Pismo w rozpatrywaniu.'); };
  if (q('[data-h=hear]')) q('[data-h=hear]').onclick = () => {
    const m = modal('Data rozprawy', `<form id="hf" class="mf"><label class="full">Data rozprawy<input type="date" name="h" value="${esc(a.hearing_date || '')}"></label><div class="ma"><button type="button" class="g" id="cx">Anuluj</button><button class="p">Zapisz</button></div></form>`);
    m.querySelector('#cx').onclick = () => closeM(m);
    m.querySelector('#hf').onsubmit = async e => { e.preventDefault(); const { error } = await sb.from('appeals').update({hearing_date: e.target.h.value || null}).eq('id', id); if (error) return dbErr(error); closeM(m); refreshCase(id); };
  };
  if (q('[data-h=wd]')) q('[data-h=wd]').onclick = () => ask('Wycofać wszystkie nierozpatrzone pozycje pisma ' + (a.case_no || '') + '? Zaskarżone decyzje pozostaną bez zmian. Pozycje już rozstrzygnięte nie zostaną naruszone.', async () => {
    const { error } = await sb.from('appeal_items').update({status: 'wycofane', decision_date: today(), changes: 'Odwołanie w tej pozycji zostało wycofane. Zaskarżona decyzja pozostaje bez zmian.'}).eq('appeal_id', id).eq('status', 'oczekuje');
    if (error) return dbErr(error);
    await syncHeader(id); refreshCase(id); toast('Pozycje wycofane.');
  }, 'Tak, wycofaj');
  o.querySelectorAll('[data-a]').forEach(b => b.onclick = () => caseAct(a, b.dataset.a, b.dataset.x));
}
function caseAct(a, act, x) {
  const id = a.id;
  if (act === 'evadd') return evForm(a, x);
  if (act === 'wadd') return witnessForm(a, x);
  if (act === 'sadd') { const [iid, k] = x.split('|'); return stmtForm(a, iid, k); }
  if (act === 'wst') { const [wid, k] = x.split('|'), w = D.appeal_witnesses.find(y => y.id === wid); return stmtForm(a, w.item_id, k === 'pytanie' ? 'pytanie do świadka' : w.kind === WIT_SELF ? 'zeznanie' : 'wypowiedź świadka', w); }
  if (act === 'wans') { const q = D.appeal_statements.find(y => y.id === x), w = D.appeal_witnesses.find(y => y.id === q.witness_id); return stmtForm(a, q.item_id, 'odpowiedź świadka', w, q); }
  if (act === 'lie') return lieModal(a, x);
  if (act === 'verdict') return verdictItemModal(a, x);
  if (act === 'pi') return casePrint(id, x);
  if (act === 'evf') return openFile(x);
  const delIn = (tbl, text, ok) => ask(text, async () => { const { error } = await sb.from(tbl).delete().eq('id', x); if (error) return dbErr(error, 'Nie udało się usunąć'); refreshCase(id); toast(ok); });
  if (act === 'evd') return delIn('appeal_evidence', 'Usunąć ten dowód?', 'Dowód usunięty.');
  if (act === 'sd') return delIn('appeal_statements', 'Usunąć ten wpis (zeznanie, pytanie lub wyjaśnienie)?', 'Wpis usunięty.');
  if (act === 'wd') return delIn('appeal_witnesses', 'Usunąć świadka razem z jego zeznaniami i pytaniami? Kara za kłamstwo (jeśli była) pozostaje w dyscyplinie.', 'Świadek usunięty.');
  if (act === 'rmi') return ask('Usunąć tę pozycję z pisma razem z jej dowodami, świadkami i zeznaniami? Zaskarżona decyzja pozostaje bez zmian.', async () => { const { error } = await sb.from('appeal_items').delete().eq('id', x); if (error) return dbErr(error, 'Nie udało się usunąć'); await syncHeader(id); refreshCase(id); toast('Pozycja usunięta z pisma.'); });
  if (act === 'wdi') return ask('Wycofać odwołanie w tej pozycji? Zaskarżona decyzja pozostanie bez zmian. Pozostałe pozycje pisma nie zostaną naruszone.', async () => {
    const { error } = await sb.from('appeal_items').update({status: 'wycofane', decision_date: today(), changes: 'Odwołanie w tej pozycji zostało wycofane. Zaskarżona decyzja pozostaje bez zmian.'}).eq('id', x);
    if (error) return dbErr(error);
    await syncHeader(id); refreshCase(id); toast('Pozycja wycofana.');
  }, 'Tak, wycofaj');
}
async function openFile(eid) {
  const e = (D.appeal_evidence || []).find(y => y.id === eid);
  if (!e || !e.file_data) return msg('Brak pliku.');
  try { const b = await (await fetch(e.file_data)).blob(); const u = URL.createObjectURL(b); const w = window.open(u, '_blank'); if (!w) { const l = document.createElement('a'); l.href = u; l.download = e.file_name || 'dowod'; l.click(); } setTimeout(() => URL.revokeObjectURL(u), 60000); }
  catch (er) { msg('Nie udało się otworzyć pliku: ' + er.message); }
}
// pola tłumaczenia (oryginał zawsze zostaje w osobnym polu)
const trHtml = lab => `<label class="ck full"><input type="checkbox" name="tr"> Potrzebne tłumaczenie (oryginał ${lab} zostaje zachowany obok tłumaczenia)</label>
  <div class="mf full" id="trb" hidden><label>Język oryginału<input name="lang" placeholder="np. angielski, ukraiński"></label><label>Tłumacz (imię i nazwisko)<input name="trn"></label>
  <label class="full">Tłumaczenie<textarea name="trt" rows="4"></textarea></label></div>`;
function bindTr(f) {
  const upd = () => { const on = f.tr.checked; f.querySelector('#trb').hidden = !on; f.querySelectorAll('#trb input,#trb textarea').forEach(x => { x.disabled = !on; }); f.trt.required = on; };
  f.tr.onchange = upd; upd();
}

/* ---------- Dowody ---------- */
function evForm(a, iid) {
  const o = modal('Dodaj dowód', `<form id="ef" class="mf"><label>Rodzaj dowodu<select name="k">${EV_K.map(k => `<option>${esc(k)}</option>`).join('')}</select></label>
   <label>Tytuł<input name="t" required placeholder="np. Zdjęcie zeszytu, wiadomość z dziennika"></label>
   <label class="full">Opis / treść (oryginał)<textarea name="d" rows="4"></textarea></label>
   <label class="full">Link (opcjonalnie, http/https)<input name="u" type="url"></label>
   <label class="full">Plik: zdjęcie lub dokument (opcjonalnie, do 1,5 MB)<input type="file" name="fl"></label>
   <label>Dodał<select name="by"><option>uczeń</option><option>sąd</option><option>osoba, której decyzję zaskarżono</option><option>świadek</option></select></label>
   <label>Data<input type="date" name="dt" value="${today()}"></label>${trHtml('opisu lub dokumentu')}
   <div class="ma"><button type="button" class="g" id="cx">Anuluj</button><button class="p">Dodaj dowód</button></div></form>`);
  const f = o.querySelector('#ef');
  bindTr(f);
  o.querySelector('#cx').onclick = () => closeM(o);
  f.onsubmit = async e => {
    e.preventDefault();
    const u = f.u.value.trim(), file = f.fl.files[0], d = f.d.value.trim();
    if (!okUrl(u)) return msg('Link musi zaczynać się od http:// lub https://.');
    if (!d && !u && !file) return msg('Podaj opis, link albo dołącz plik.');
    if (file && file.size > MAXFILE) return msg('Plik jest za duży (maks. 1,5 MB). Zmniejsz go albo podaj link.');
    const row = {appeal_id: a.id, item_id: iid, kind: f.k.value, title: f.t.value.trim(), description: d || null, url: u || null, added_by: f.by.value, ev_date: f.dt.value || today(), translated: f.tr.checked, lang: f.tr.checked ? f.lang.value.trim() || null : null, translator: f.tr.checked ? f.trn.value.trim() || null : null, translation: f.tr.checked ? f.trt.value.trim() : null};
    if (file) { try { row.file_data = await fileTo64(file); row.file_name = file.name; row.file_type = file.type; } catch (er) { return msg('Nie udało się wczytać pliku.'); } }
    const { error } = await sb.from('appeal_evidence').insert(row);
    if (error) return dbErr(error);
    closeM(o); refreshCase(a.id); toast('Dodano dowód.');
  };
}

/* ---------- Świadkowie ---------- */
function witnessForm(a, iid) {
  const sts = D.students.filter(s => s.id !== a.student_id).sort((x, y) => x.last_name.localeCompare(y.last_name, 'pl'));
  if (!sts.length) return msg('Brak innych uczniów, których można wskazać jako świadków.');
  const o = modal('Dodaj świadka', `<form id="wf" class="mf"><fieldset class="chk full"><legend>Rodzaj świadka</legend>
    <label class="ck"><input type="radio" name="k" value="${WIT_SELF}" checked> <b>Świadek, który sam się zgłasza</b></label>
    <label class="ck"><input type="radio" name="k" value="${WIT_COURT}"> <b>Świadek wskazany przez sąd</b></label></fieldset>
   <div class="fin full" id="nt"></div>
   <label class="full">Uczeń-świadek<select name="s" required><option value="">— wybierz ucznia —</option>${sts.map(s => `<option value="${s.id}">${esc(s.last_name + ' ' + s.first_name + ' (' + stClass(s.id) + ')')}</option>`).join('')}</select></label>
   <label class="full" id="cl">Do jakich okoliczności odnosi się zeznanie<textarea name="c" rows="3" required></textarea></label>
   <div class="ma"><button type="button" class="g" id="cx">Anuluj</button><button class="p">Dodaj świadka</button></div></form>`);
  const f = o.querySelector('#wf');
  const upd = () => { const self = f.k.value === WIT_SELF; o.querySelector('#nt').innerHTML = ic('alert', 18) + '<div>' + esc(self ? NOTICE_SELF : NOTICE_COURT) + '</div>'; o.querySelector('#cl').firstChild.textContent = self ? 'Do jakich okoliczności odnosi się zeznanie' : 'Dlaczego sąd wskazuje tego ucznia / jakie informacje może mieć'; f.c.required = self; };
  f.querySelectorAll('input[name=k]').forEach(r => r.onchange = upd); upd();
  o.querySelector('#cx').onclick = () => closeM(o);
  f.onsubmit = async e => {
    e.preventDefault();
    if (itWit(iid).some(w => w.student_id === f.s.value)) return msg('Ten uczeń jest już świadkiem w tej pozycji.');
    const s = D.students.find(x => x.id === f.s.value), k = f.k.value;
    const { error } = await sb.from('appeal_witnesses').insert({appeal_id: a.id, item_id: iid, student_id: s.id, name: s.last_name + ' ' + s.first_name, kind: k, circumstances: f.c.value.trim() || null, status: k === WIT_SELF ? 'zgłoszony' : 'wskazany przez sąd', notice_ack: false});
    if (error) return dbErr(error);
    closeM(o); refreshCase(a.id); toast('Dodano świadka.');
  };
}
// zeznania, pytania, odpowiedzi, wyjaśnienia, stanowiska
function stmtForm(a, iid, kind, w, replyTo) {
  const isW = !!w, self = isW && w.kind === WIT_SELF, q = kind === 'pytanie do świadka';
  const titles = {'zeznanie': 'Zeznanie świadka', 'wypowiedź świadka': 'Wypowiedź świadka', 'pytanie do świadka': 'Pytanie do świadka', 'odpowiedź świadka': 'Odpowiedź świadka'};
  const authorDef = isW ? (q ? 'Sąd' : w.name) : kind === 'wyjaśnienie ucznia' ? lbl('students', a.student_id) : kind.startsWith('stanowisko') ? '' : 'Sąd';
  const o = modal(titles[kind] || kind.charAt(0).toUpperCase() + kind.slice(1), `<form id="sf" class="mf">
   ${isW ? `<div class="fin full">${ic('alert', 18)}<div>${esc(self ? NOTICE_SELF : NOTICE_COURT)}</div></div>` : ''}
   ${replyTo ? `<div class="full tr"><b>Pytanie:</b>${prePre(replyTo.text || '')}</div>` : ''}
   <label>${q ? 'Pytanie zadaje' : 'Autor wypowiedzi'}${q ? `<select name="au"><option>Sąd</option><option>uczeń składający odwołanie</option><option>osoba, której decyzję zaskarżono</option></select>` : `<input name="au" value="${esc(authorDef)}" required placeholder="${kind.startsWith('stanowisko') ? 'Imię i nazwisko lub funkcja' : ''}">`}</label>
   <label>Data<input type="date" name="dt" value="${today()}"></label>
   ${isW && !q && !self ? '<label class="ck full"><input type="checkbox" name="ref"> Świadek odmawia odpowiedzi (bez żadnych konsekwencji)</label>' : ''}
   <label class="full" id="txl">${q ? 'Treść pytania' : 'Treść (oryginał)'}<textarea name="t" rows="5" required></textarea></label>
   ${q ? '' : trHtml('wypowiedzi')}
   ${self && !q ? '<label class="ck full"><input type="checkbox" name="ack" required> Świadek został pouczony o obowiązku mówienia prawdy i o konsekwencjach świadomego kłamstwa (zawieszenie do 3 dni).</label>' : ''}
   <div class="ma"><button type="button" class="g" id="cx">Anuluj</button><button class="p">Zapisz</button></div></form>`);
  const f = o.querySelector('#sf');
  if (!q) bindTr(f);
  if (f.ref) f.ref.onchange = () => { f.t.required = !f.ref.checked; f.t.disabled = f.ref.checked; };
  o.querySelector('#cx').onclick = () => closeM(o);
  f.onsubmit = async e => {
    e.preventDefault();
    const refused = !!(f.ref && f.ref.checked), tr = !q && f.tr.checked;
    const row = {appeal_id: a.id, item_id: iid, witness_id: isW ? w.id : null, reply_to: replyTo ? replyTo.id : null, kind, author: f.au.value.trim(), stmt_date: f.dt.value || today(), text: refused ? null : f.t.value.trim(), refused,
      translated: tr, lang: tr ? f.lang.value.trim() || null : null, translator: tr ? f.trn.value.trim() || null : null, translation: tr ? f.trt.value.trim() : null};
    const { error } = await sb.from('appeal_statements').insert(row);
    if (error) return dbErr(error);
    if (isW && !q) await sb.from('appeal_witnesses').update({status: refused ? 'odmówił odpowiedzi' : 'złożył wypowiedź', notice_ack: true}).eq('id', w.id);
    closeM(o); refreshCase(a.id); toast('Zapisano.');
  };
}
// kara dla świadka, który sam się zgłosił i świadomie skłamał: zawieszenie, maksymalnie 3 dni
function lieModal(a, wid) {
  const w = D.appeal_witnesses.find(x => x.id === wid);
  if (!w || w.kind !== WIT_SELF || !w.student_id) return msg('Karę można nałożyć tylko na świadka, który sam się zgłosił.');
  if (w.penalty_id) return msg('Ten świadek został już ukarany w tej sprawie.');
  const o = modal('Kara za świadome kłamstwo', `<form id="lf" class="mf"><div class="fin full">${ic('alert', 18)}<div>${esc(NOTICE_SELF)} Świadka wskazanego przez sąd nie można ukarać.</div></div>
   <p class="full">Świadek: <b>${esc(w.name || '')}</b>. Kara zostanie zapisana w zakładce Dyscyplina jako zawieszenie.</p>
   <label>Długość zawieszenia (dni, 1 do 3)<input type="number" name="n" min="1" max="3" step="1" value="3" required></label>
   <label>Początek zawieszenia<input type="date" name="d" value="${today()}" required></label>
   <label class="full">Uzasadnienie (co było nieprawdą)<textarea name="r" rows="3" required></textarea></label>
   <div class="ma"><button type="button" class="g" id="cx">Anuluj</button><button class="p">Nałóż karę</button></div></form>`);
  o.querySelector('#cx').onclick = () => closeM(o);
  o.querySelector('#lf').onsubmit = async e => {
    e.preventDefault();
    const n = Math.round(+e.target.n.value), d = e.target.d.value;
    if (!(n >= 1 && n <= 3)) return msg('Zawieszenie za kłamstwo może trwać od 1 do 3 dni.');
    const reason = 'Świadome kłamstwo w zeznaniach (sprawa ' + (a.case_no || '') + '): ' + e.target.r.value.trim();
    const { data, error } = await sb.from('discipline').insert({student_id: w.student_id, kind: 'zawieszenie', date: d, indefinite: false, until: addDays(d, n - 1), reason, skip_rules: true, auto: false, active: true}).select().single();
    if (error) return msg('Nie udało się nałożyć kary: ' + error.message);
    const { error: e2 } = await sb.from('appeal_witnesses').update({penalty_id: data.id, penalty_days: n, penalty_note: reason}).eq('id', w.id);
    if (e2) return dbErr(e2, 'Karę nałożono, ale nie zapisano jej przy świadku');
    closeM(o); refreshCase(a.id); toast('Nałożono zawieszenie na ' + n + ' dni.');
  };
}

/* ---------- Osobny, OSTATECZNY wyrok w pozycji pisma ---------- */
function verdictItemModal(a, iid) {
  const i = (D.appeal_items || []).find(x => x.id === iid);
  if (!i || !itOpen(i)) return msg('Ta pozycja została już rozstrzygnięta albo wycofana.');
  const tr = apTargetRow(i), ps = {...i, case_no: (a.case_no || '') + '/' + (i.pos || 1)}, g = i.target_type === 'grades';
  const ev = itEv(iid), st = itSt(iid);
  const light = tr && i.target_type === 'discipline' ? (LIGHTER[tr.kind] || []) : ['x'];
  const sources = tr && i.target_type === 'discipline' ? D.discipline.filter(x => x.converted_into === tr.id) : [];
  const o = modal('Wyrok w pozycji: ' + esc(i.target_kind || ''), `<form id="vf" class="mf"><span id="bl" hidden></span>
   <div class="fin full">${ic('alert', 18)}<div>${esc(NOTICE_FINAL)}</div></div>
   <p class="full ap-t"><b>Zaskarżona decyzja:</b> ${esc(i.target_label || '')}</p>
   <div class="dec3 full" role="radiogroup" aria-label="Rozstrzygnięcie">
    <label class="dcard"><input type="radio" name="dec" value="uwzględniono"><span><b>Uwzględnić odwołanie</b><small>${g ? 'ocena zostaje unieważniona' : 'decyzja zostaje umorzona'}</small></span></label>
    <label class="dcard"><input type="radio" name="dec" value="uwzględniono częściowo"${g || !light.length || !tr ? ' disabled' : ''}><span><b>Uwzględnić częściowo</b><small>${g ? 'nie dotyczy ocen' : light.length ? 'złagodzenie kary lub decyzji' : 'najniższy stopień, nie ma jak złagodzić'}</small></span></label>
    <label class="dcard"><input type="radio" name="dec" value="oddalono"><span><b>Oddalić odwołanie</b><small>decyzja zostaje w mocy</small></span></label></div>
   ${tr && !g ? `<div class="mf full" id="mit" hidden>${mitHtml(ps, tr)}</div>` : ''}
   ${g && tr ? '<div class="mf full" id="gnw" hidden><label class="full">Nowa ocena po wyroku (opcjonalnie; puste = ocena zostaje tylko unieważniona)<input name="m_newgrade" placeholder="np. 2, 3+"></label></div>' : ''}
   ${!tr ? '<p class="em full hint">Zaskarżony wpis został usunięty, więc wyrok zostanie zapisany bez zmian w danych.</p>' : ''}
   ${sources.length ? `<label class="ck full" id="rst" hidden><input type="checkbox" name="m_restore">Przywróć jako aktywne wcześniejsze wpisy, z których powstał ten wpis (${sources.length})</label>` : ''}
   <label>Data rozstrzygnięcia<input type="date" name="dd" value="${today()}" required></label>
   <label class="full">Uzasadnienie wyroku<textarea name="just" rows="4" required></textarea></label>
   <label class="full">Argumenty wzięte pod uwagę<textarea name="cons" rows="3" required placeholder="Które argumenty ucznia i drugiej strony sąd uwzględnił"></textarea></label>
   <fieldset class="chk full"><legend>Wykorzystane dowody</legend>${ev.length ? ev.map(e => `<label class="ck"><input type="checkbox" name="ue" value="${e.id}" checked> ${esc(e.kind)}: ${esc(e.title || '')}</label>`).join('') : '<span class="mu">Brak dowodów w tej pozycji.</span>'}</fieldset>
   <fieldset class="chk full"><legend>Zeznania i wyjaśnienia wzięte pod uwagę</legend>${st.length ? st.map(s => `<label class="ck"><input type="checkbox" name="us" value="${s.id}" checked> ${esc(s.kind)} (${esc(s.author || '')}, ${esc(dmy(s.stmt_date))})</label>`).join('') : '<span class="mu">Brak zeznań i wyjaśnień.</span>'}</fieldset>
   <label class="ck full"><input type="checkbox" name="ok" required> Rozumiem, że wyrok jest OSTATECZNY: nie będzie można go cofnąć, zmienić ani zaskarżyć.</label>
   <div class="ma"><button type="button" class="g" id="cx">Anuluj</button><button class="p">Wydaj ostateczny wyrok</button></div></form>`);
  const f = o.querySelector('#vf');
  const upd = () => {
    const d = (f.querySelector('input[name=dec]:checked') || {}).value, mit = o.querySelector('#mit'), rst = o.querySelector('#rst'), gnw = o.querySelector('#gnw');
    if (mit) {
      const on = d === 'uwzględniono częściowo';
      mit.hidden = !on; mit.querySelectorAll('input,select,textarea').forEach(x => { x.disabled = !on; });
      if (on) {
        if (i.target_type === 'penalties') {
          const k = f.elements.m_kind.value, vis = {amount: MONEY.includes(k), hours: HOURS_K.includes(k), from: PERIOD_K.includes(k), to: PERIOD_K.includes(k)};
          mit.querySelectorAll('[data-w]').forEach(l => { const ok = vis[l.dataset.w]; l.hidden = !ok; l.querySelectorAll('input').forEach(x => { x.disabled = !ok; }); });
        } else if (i.target_type === 'discipline') {
          const to = f.elements.m_to.value, ind = f.elements.m_ind.checked, vis = {until: to === 'skrócenie' || (to === 'zawieszenie' && !ind), ind: to === 'zawieszenie', skip: to !== 'skrócenie' && to !== 'zawieszenie'};
          mit.querySelectorAll('[data-dw]').forEach(l => { const ok = vis[l.dataset.dw]; l.hidden = !ok; l.querySelectorAll('input').forEach(x => { x.disabled = !ok; }); });
        }
      }
    }
    if (rst) { rst.hidden = d !== 'uwzględniono'; rst.querySelectorAll('input').forEach(x => { x.disabled = d !== 'uwzględniono'; }); }
    if (gnw) { gnw.hidden = d !== 'uwzględniono'; gnw.querySelectorAll('input').forEach(x => { x.disabled = d !== 'uwzględniono'; }); }
  };
  f.addEventListener('change', upd); f.addEventListener('input', upd); upd();
  o.querySelector('#cx').onclick = () => closeM(o);
  f.onsubmit = async e => {
    e.preventDefault();
    const d = f.querySelector('input[name=dec]:checked');
    if (!d) return msg('Wybierz rozstrzygnięcie: uwzględnić odwołanie, uwzględnić częściowo albo oddalić.');
    await itemVerdict(a, i, d.value, f, o);
  };
}
async function itemVerdict(a, i, dec, f, o) {
  const t = i.target_type, tr = apTargetRow(i), ps = {...i, case_no: (a.case_no || '') + '/' + (i.pos || 1)};
  const dd = f.elements.dd.value || today(), just = f.elements.just.value.trim(), cons = f.elements.cons.value.trim();
  let patch = null, changes = '', restore = [], newGrade = null;
  if (!tr) changes = 'Zaskarżony wpis już nie istnieje. Wyrok zapisano bez zmian w danych.';
  else if (dec === 'oddalono') changes = 'Odwołanie oddalono. Zaskarżona decyzja pozostaje w mocy, bez zmian.';
  else if (t === 'grades') {
    patch = {annulled: true};
    const nv = f.elements.m_newgrade ? f.elements.m_newgrade.value.trim() : '';
    changes = 'Odwołanie uwzględniono. Ocenę ' + tr.value + ' unieważniono (nie jest wliczana do średniej).';
    if (nv) { if (num(nv) === null) return msg('Nowa ocena „' + nv + '” jest nieprawidłowa (np. 2, 3+, 4-).'); newGrade = {student_id: tr.student_id, subject_id: tr.subject_id, kind: tr.kind, category_id: tr.category_id, value: nv, weight: tr.weight || 1, description: 'Ocena po odwołaniu ' + ps.case_no, date: dd, can_correct: false}; changes += ' Wpisano nową ocenę: ' + nv + '.'; }
  } else { const r = buildPatch(ps, tr, dec === 'uwzględniono' ? 'umorzono' : 'złagodzono', f); if (r.err) return msg(r.err); patch = r.patch; changes = r.changes; restore = r.restore; }
  const evs = [...f.querySelectorAll('input[name=ue]:checked')].map(x => (D.appeal_evidence || []).find(e => e.id === x.value)).filter(Boolean).map(e => ({id: e.id, kind: e.kind, title: e.title}));
  const sts = [...f.querySelectorAll('input[name=us]:checked')].map(x => (D.appeal_statements || []).find(s => s.id === x.value)).filter(Boolean).map(s => ({id: s.id, label: s.kind + ' (' + (s.author || '') + ', ' + dmy(s.stmt_date) + ')'}));
  const wits = itWit(i.id).map(w => ({name: w.name || lbl('students', w.student_id), kind: w.kind}));
  if (patch) {
    await logH(t, 'edycja', tr.id, tr);
    const { error } = await sb.from(t).update(patch).eq('id', tr.id);
    if (error) return msg('Nie udało się zmienić decyzji: ' + error.message + '. Czy uruchomiono schema_update_v11.sql?');
    if (restore.length) { const { error: e2 } = await sb.from('discipline').update({active: true, converted_into: null}).in('id', restore); if (e2) msg('Decyzję zmieniono, ale nie udało się przywrócić wcześniejszych wpisów: ' + e2.message); }
  }
  if (newGrade) { const { error } = await sb.from('grades').insert(newGrade); if (error) msg('Ocenę unieważniono, ale nie udało się dodać nowej oceny: ' + error.message); }
  const { error: e3 } = await sb.from('appeal_items').update({status: 'rozpatrzone', decision: dec, decision_date: dd, justification: just, considered: cons, changes, final: true, data: {before: tr ? clean(tr) : null, restored: restore, evidence: evs, statements: sts, witnesses: wits, new_grade: newGrade ? newGrade.value : null}}).eq('id', i.id);
  if (e3) return msg('Zmieniono decyzję, ale nie udało się zapisać wyroku: ' + e3.message);
  await syncHeader(a.id);
  closeM(o);
  await refreshCase(a.id);
  toast('Wyrok wydany: ' + dec + '. Jest ostateczny.');
  if (patch && t === 'discipline' && patch.kind && !patch.skip_rules && !NOCOUNT.includes(patch.kind)) {
    const n = await applyRules(tr.student_id);
    if (n.length) { view(); msg(n.join(' ')); }
  }
}

/* ---------- Wydruk pisma i wyroków (osobno dla każdej pozycji) ---------- */
function casePrint(id, only) {
  const a = (D.appeals || []).find(x => x.id === id);
  if (!a) return;
  const its = itemsOf(id).filter(i => !only || i.id === only);
  const li = arr => arr.length ? '<ul>' + arr.map(x => `<li>${x}</li>`).join('') + '</ul>' : '<p>—</p>';
  $('#pc').innerHTML = `<h1>${only ? 'Wyrok' : 'Pismo odwoławcze i wyroki'} Sądu Szkolnego</h1><p>Sygnatura sprawy: <b>${esc(a.case_no || '—')}</b>. Uczeń: <b>${esc(lbl('students', a.student_id))}</b>, klasa ${esc(stClass(a.student_id))}. Pismo złożono ${esc(dmy(a.filed_date))} (wnoszący: ${esc(a.filed_by || '—')}).${a.hearing_date ? ' Rozprawa: ' + esc(dmy(a.hearing_date)) + '.' : ''} Wydruk: ${esc(dmy(today()))}.</p>
  ${a.reason ? '<h2>Wstęp do pisma</h2><p style="white-space:pre-line">' + esc(a.reason) + '</p>' : ''}
  ${its.map((i, n) => { const ev = itEv(i.id), wi = itWit(i.id), st = itSt(i.id), d = i.data || {}; return `<h2>Pozycja ${only ? i.pos || n + 1 : n + 1}: ${esc(AP_TN[i.target_type] || '')}</h2>
   <p><b>Zaskarżona decyzja:</b> ${esc(i.target_label || '')}<br><b>Dokładnie czego dotyczy:</b> ${esc(i.what || '')}</p>
   <p><b>Uzasadnienie ucznia:</b></p><p style="white-space:pre-line">${esc(i.reason || '—')}</p>${i.args ? '<p><b>Argumenty ucznia:</b></p><p style="white-space:pre-line">' + esc(i.args) + '</p>' : ''}
   <p><b>Dowody:</b></p>${li(ev.map(e => esc(e.kind + ': ' + (e.title || '') + (e.description ? ' – ' + e.description : '') + (e.url ? ' (' + e.url + ')' : '') + (e.file_name ? ' [plik: ' + e.file_name + ']' : '') + (e.translated ? ' | tłumaczenie: ' + (e.translation || '') : '')))) }
   <p><b>Świadkowie:</b></p>${li(wi.map(w => esc((w.name || '') + ' (' + w.kind + ', okoliczności: ' + (w.circumstances || '—') + ')' + (w.penalty_id ? ' – ukarany za kłamstwo: ' + w.penalty_days + ' dni' : ''))))}
   <p><b>Zeznania, pytania i wyjaśnienia:</b></p>${li(st.map(s => esc(s.kind + ' (' + (s.author || '') + ', ' + dmy(s.stmt_date) + '): ' + (s.refused ? 'odmowa odpowiedzi' : s.text || '') + (s.translated ? ' | tłumaczenie: ' + (s.translation || '') : ''))))}
   ${i.status === 'rozpatrzone' ? `<p><b>Rozstrzygnięcie (${esc(dmy(i.decision_date))}): ${esc(i.decision)}.</b></p><p style="white-space:pre-line">${esc(i.changes || '')}</p><p><b>Uzasadnienie wyroku:</b></p><p style="white-space:pre-line">${esc(i.justification || '—')}</p><p><b>Argumenty wzięte pod uwagę:</b></p><p style="white-space:pre-line">${esc(i.considered || '—')}</p>
   <p><b>Wykorzystane dowody i zeznania:</b></p>${li([...(d.evidence || []).map(e => esc(e.kind + ': ' + (e.title || ''))), ...(d.statements || []).map(s => esc(s.label))])}<p><b>Wyrok jest ostateczny. Nie przysługuje od niego odwołanie.</b></p>` : `<p><b>Status:</b> ${i.status === 'wycofane' ? 'odwołanie wycofane' : 'oczekuje na rozstrzygnięcie'}.</p>`}`; }).join('')}
  <p><br>Sędzia: <b>${esc(judgeName())}</b></p><p><br>Podpis: ........................................</p>`;
  document.body.classList.add('pc');
  setTimeout(() => print(), 150);
}

/* ---------- Podsumowanie pozycji pism w widoku Sądu ---------- */
function pozSummary() {
  const its = (D.appeal_items || []).filter(i => { const h = (D.appeals || []).find(x => x.id === i.appeal_id); return h && okSem({date: h.filed_date}); });
  if (!its.length) return `<div class="fin np">${ic('alert', 18)}<div>${esc(NOTICE_FINAL)}</div></div>`;
  const c = (L, d) => L.filter(i => i.decision === d).length, pend = its.filter(itOpen);
  const kinds = [['grades', 'Oceny 1 i 1+'], ['notes', 'Uwagi'], ['discipline', 'Kary dyscyplinarne'], ['penalties', 'Kary administracyjne']];
  return `<h2>Pozycje pism odwoławczych (każda z osobnym wyrokiem)</h2><div class="fin np">${ic('alert', 18)}<div>${esc(NOTICE_FINAL)}</div></div>
  ${tb(['Rodzaj decyzji', 'Pozycji', 'Czeka na wyrok', 'Uwzględniono', 'Częściowo', 'Oddalono', 'Wycofane'], kinds.map(([k, l]) => { const x = its.filter(i => i.target_type === k); return [l, x.length, x.filter(itOpen).length, c(x, 'uwzględniono'), c(x, 'uwzględniono częściowo'), c(x, 'oddalono'), x.filter(i => i.status === 'wycofane').length]; }))}
  ${pend.length ? '<h2>Pozycje czekające na rozstrzygnięcie</h2>' + tb(['Nr sprawy', 'Uczeń', 'Rodzaj', 'Zaskarżona decyzja'], pend.map(i => { const h = (D.appeals || []).find(x => x.id === i.appeal_id) || {}; return [h.case_no || '', lbl('students', i.student_id), AP_TN[i.target_type] || '', cut(i.target_label, 110)]; }), pend.map(i => ['appeal_items', i.id, `<button class="e" data-ac="${i.appeal_id}">Rozpatrz</button>`])) : ''}`;
}

/* =====================================================================
   PLAN LEKCJI, CZĘŚĆ 2 (v1.03.00): nauczyciele, godziny lekcji, dzwonki, zajęcia jednorazowe i wydarzenia
   specjalne (osobna tabela tt_once, wiążąca się z konkretną datą), widok pojedynczego dnia.
   Zasada: zajęcia jednorazowe NIGDY nie zmieniają ani nie usuwają planu stałego (timetable).
   Plan stały jest tylko „zasłaniany” w wybranym dniu, a w pozostałych tygodniach działa jak dotąd.
   ===================================================================== */
const ONCE_K = ['zajęcia jednorazowe', 'wydarzenie specjalne'];
const ONCE_ADD = 'dodatkowy element planu', ONCE_REPL = 'zamiast zwykłej lekcji';
if (!TABLES.includes('tt_once')) TABLES.push('tt_once');
if (!BK.includes('tt_once')) BK.push('tt_once');
DEP.classes.push(['tt_once', 'class_id']);
MULTI.tt_once = 'class_id';
OPT.push('teacher');
Object.assign(BDM, {'zajęcia jednorazowe': 'in', 'wydarzenie specjalne': 'wa', 'zamiast zwykłej lekcji': 'er', 'dodatkowy element planu': 'mu', 'dziś': 'ok', 'nadchodzące': 'in', 'minione': 'mu'});
// plan stały: nauczyciel oraz godziny rozpoczęcia i zakończenia (po polu „Sala”)
if (T.timetable.f[4][0] === 'room') T.timetable.f.splice(5, 0, ['teacher', 'Nauczyciel', 'text'], ['start_time', 'Godzina rozpoczęcia', 'otime'], ['end_time', 'Godzina zakończenia', 'otime']);
T.tt_once = {l: 'Zajęcia jednorazowe i wydarzenia', asc: 1, s: ['date', 'start_time'], f: [
  ['kind', 'Rodzaj', 'sel:' + ONCE_K, ONCE_K[0]],
  ['title', 'Nazwa (np. Wigilia klasowa)', 'text'],
  ['date', 'Data (tylko w tym dniu)', 'date'],
  ['mode', 'Miejsce w planie', 'sel:' + [ONCE_ADD, ONCE_REPL], ONCE_ADD],
  ['class_id', 'Klasa', 'oref:classes'],
  ['lesson_no', 'Nr lekcji (od)', 'onum'],
  ['lesson_to', 'Nr lekcji (do, opcjonalnie)', 'onum', undefined, g => g('lesson_no') !== ''],
  ['start_time', 'Godzina rozpoczęcia', 'otime'],
  ['end_time', 'Godzina zakończenia', 'otime'],
  ['teacher', 'Nauczyciel / opiekun', 'text'],
  ['room', 'Sala / miejsce', 'text'],
  ['note', 'Opis / notatka', 'area']],
  x: [['Dzień', r => WDN[wdOf(r.date)] || ''], ['Termin', r => r.date < today() ? 'minione' : r.date === today() ? 'dziś' : 'nadchodzące']]};
ICONS.tt_once = 'M3 5h18v16H3zM3 10h18M12 13l1.2 2.4 2.6.4-1.9 1.8.5 2.6-2.4-1.3-2.4 1.3.5-2.6-1.9-1.8 2.6-.4z';
GROUPS[1][1].splice(GROUPS[1][1].indexOf('timetable') + 1, 0, 'tt_once');
PT.tt_once = ['Zajęcia jednorazowe', 'Zajęcia i wydarzenia jednorazowe (np. wigilia klasowa) widoczne tylko w wybranym dniu. Nie zmieniają planu stałego ani planu kolejnych tygodni'];
TW.day = today();
{ const m = ls('twmode'); TW.mode = m === 'default' || m === 'day' ? m : 'week'; }

const tm5 = s => s ? String(s).slice(0, 5) : '';
const bellsOf = () => (D.settings && D.settings[0] && D.settings[0].bells) || {};
const lessonTime = r => (r.start_time || r.end_time) ? [r.start_time, r.end_time] : (bellsOf()[r.lesson_no] || ['', '']);
const timeStr = (a, b) => a && b ? tm5(a) + '–' + tm5(b) : a ? 'od ' + tm5(a) : b ? 'do ' + tm5(b) : '';
const rowTime = r => timeStr(...lessonTime(r));
const onceTime = x => timeStr(x.start_time, x.end_time) || (x.lesson_no ? timeStr(...(bellsOf()[x.lesson_no] || [])) : '');
const ttExtra = r => { const t = rowTime(r); return (t ? ' ' + t : '') + (r.teacher ? ' · ' + r.teacher : ''); };
const ttExtraHtml = r => { const t = rowTime(r); return (t ? ' <span class="mu">' + esc(t) + '</span>' : '') + (r.teacher ? ' <span class="mu">' + esc(r.teacher) + '</span>' : ''); };
const isSpecial = x => x.kind === 'wydarzenie specjalne';
const onceOn = ds => (D.tt_once || []).filter(x => x.date === ds).sort((a, b) => (a.lesson_no || 99) - (b.lesson_no || 99) || String(a.start_time || '').localeCompare(String(b.start_time || '')) || byCr(a, b));
const onceVis = x => !Fl.c || !x.class_id || x.class_id === Fl.c;
const onceAt = (ds, n) => onceOn(ds).filter(x => onceVis(x) && x.lesson_no && n >= x.lesson_no && n <= (x.lesson_to || x.lesson_no));
const onceNoNo = ds => onceOn(ds).filter(x => onceVis(x) && !x.lesson_no);
const onceNums = mon => { const a = []; for (let i = 0; i < 5; i++) a.push(...onceOn(addDays(mon, i)).filter(x => x.lesson_no).map(x => x.lesson_to || x.lesson_no)); return a; };
// zwykła lekcja w danym dniu zastąpiona jednorazowym wydarzeniem (plan stały pozostaje nietknięty)
const replacedBy = (ds, r) => onceOn(ds).find(x => x.mode === ONCE_REPL && x.lesson_no && (!x.class_id || x.class_id === r.class_id) && r.lesson_no >= x.lesson_no && r.lesson_no <= (x.lesson_to || x.lesson_no));
const onceRange = x => x.lesson_no ? (x.lesson_to && x.lesson_to !== x.lesson_no ? 'lekcje ' + x.lesson_no + '–' + x.lesson_to : 'lekcja ' + x.lesson_no) : 'poza numeracją lekcji';
const onceHtml = (x, cont) => {
  const sp = isSpecial(x), t = onceTime(x);
  if (cont) return `<div class="wl ${sp ? 'ws2' : 'wo'} wc2"><span class="mu">↳ ${esc(x.title)} (cd.)</span></div>`;
  return `<div class="wl ${sp ? 'ws2' : 'wo'}"><span class="wtag">${sp ? '✦ wydarzenie specjalne' : '◆ jednorazowo'}</span><br><b>${esc(x.title)}</b>${x.class_id ? ' <span class="mu">' + esc(lbl('classes', x.class_id)) + '</span>' : ' <span class="mu">wszystkie klasy</span>'}${x.room ? ' <span class="mu">s. ' + esc(x.room) + '</span>' : ''}${t ? ' <span class="mu">' + esc(t) + '</span>' : ''}${x.teacher ? ' <span class="mu">' + esc(x.teacher) + '</span>' : ''}${x.mode === ONCE_REPL ? '<br><span class="bd er">zamiast zwykłej lekcji</span>' : ''}${x.note ? `<div class="wt">${esc(cut(x.note, 60))}</div>` : ''}</div>`;
};
const onceCellHtml = (ds, n) => onceAt(ds, n).map(x => onceHtml(x, n > x.lesson_no)).join('');
const extraRowHtml = days => days.some(ds => onceNoNo(ds).length)
  ? '<tr><td class="wn" title="Poza numeracją lekcji"><b>★</b></td>' + days.map((ds, i) => `<td class="gc wc${ds === today() ? ' tdc' : ''}" data-wd="${i + 1}" data-wn="0" title="Kliknij, aby zarządzać">${onceNoNo(ds).map(x => onceHtml(x)).join('')}</td>`).join('') + '</tr>' : '';
const weekLegend = () => `<div class="ttleg np"><span class="lg"><i class="sw r"></i>lekcja regularna</span><span class="lg"><i class="sw o"></i>zajęcia jednorazowe</span><span class="lg"><i class="sw s"></i>wydarzenie specjalne</span><span class="lg"><i class="sw x"></i>lekcja zastąpiona w tym dniu (zostaje w planie stałym)</span></div>`;
const onceCellList = (ds, n) => {
  const L = n === 0 ? onceNoNo(ds) : onceAt(ds, n);
  return L.length ? `<h4 class="ap-h">Zajęcia jednorazowe i wydarzenia w tym terminie</h4><div class="w"><table>${L.map(x => `<tr><td style="white-space:normal">${fmt(x.kind)} <b>${esc(x.title)}</b> · ${esc(x.class_id ? lbl('classes', x.class_id) : 'wszystkie klasy')}${x.room ? ' · ' + esc(x.room) : ''}${onceTime(x) ? ' · ' + esc(onceTime(x)) : ''}${x.teacher ? ' · ' + esc(x.teacher) : ''}<br><span class="mu">${esc(x.mode === ONCE_REPL ? ONCE_REPL + ' (' + onceRange(x) + ')' : ONCE_ADD)}</span>${x.note ? '<br>' + esc(x.note) : ''}</td><td class="ra"><button class="e" data-oe="${x.id}">Edytuj</button><button class="d" data-ox="${x.id}">Usuń</button></td></tr>`).join('')}</table></div>` : '';
};
function bindOnceCell(o, ds, n) {
  o.querySelectorAll('[data-oe]').forEach(b => b.onclick = () => { closeM(o); openForm('tt_once', b.dataset.oe); });
  o.querySelectorAll('[data-ox]').forEach(b => b.onclick = () => { closeM(o); delRec('tt_once', b.dataset.ox); });
  const w = o.querySelector('#wo');
  if (w) w.onclick = () => { closeM(o); openForm('tt_once', null, {date: ds, lesson_no: n || undefined, class_id: Fl.c || undefined}); };
}

/* ---------- Widok pojedynczego dnia ---------- */
const dayNavHtml = () => `<button type="button" class="g" id="td-p">‹ Poprzedni dzień</button><button type="button" class="g" id="td-t">Dziś</button><button type="button" class="g" id="td-n">Następny dzień ›</button><label class="inl"><span class="sr">Wybierz datę</span><input type="date" id="td-d" value="${TW.day}" title="Plan w wybranym dniu"></label>`;
const onceBtns = () => `<button type="button" class="p" id="to-add">${ic('plus', 16)}Zajęcia jednorazowe</button><button type="button" class="g" id="to-bells">Dzwonki</button>`;
let DAYREG = [];
function dayView() {
  const ds = TW.day, wd = wdOf(ds), cls = Fl.c || '', own = ownWeek(monOf(ds));
  const regs = (wd >= 1 && wd <= 5 ? planFor(ds).filter(r => r.weekday === wd && (!cls || r.class_id === cls)) : []).sort((a, b) => a.lesson_no - b.lesson_no || lbl('classes', a.class_id).localeCompare(lbl('classes', b.class_id), 'pl'));
  DAYREG = regs;
  const ones = onceOn(ds).filter(onceVis);
  const evs = D.events.filter(e => e.date === ds && (!cls || !e.class_id || e.class_id === cls));
  const aps = (D.appeals || []).filter(a => a.hearing_date === ds && apOpen(a));
  const items = [
    ...regs.map((r, i) => ({no: r.lesson_no, st: lessonTime(r)[0] || '', h: (() => {
      const l = lessonOf(ds, r), rp = replacedBy(ds, r), t = rowTime(r);
      return `<tr class="${rp ? 'rpr' : ''}"><td>${r.lesson_no}</td><td>${esc(t)}</td><td><b>${esc(lbl('subjects', r.subject_id))}</b>${l && l.topic ? '<br><span class="mu">' + esc(cut(l.topic, 80)) + '</span>' : ''}</td><td>${esc(lbl('classes', r.class_id))}</td><td>${esc(r.teacher || (l && l.substitute) || '')}</td><td>${esc(r.room || '')}</td><td><span class="bd mu">lekcja regularna</span></td>
       <td style="white-space:normal">${rp ? `<span class="bd er">zastąpiona: ${esc(rp.title)}</span> ` : ''}${l && l.status !== 'odbyta' ? fmt(l.status) + (l.substitute ? ' ' + esc(l.substitute) : '') : (l ? fmt(l.status) : '')}${l && l.note ? '<br>' + esc(l.note) : ''}</td>
       <td class="np ra"><button class="e" data-dt="${i}">Temat / status</button><button class="e" data-dc="${i}">Odwołaj / zastępstwo</button></td></tr>`;
    })()})),
    ...ones.map(x => ({no: x.lesson_no || 99, st: x.start_time || (bellsOf()[x.lesson_no] || [''])[0] || '', h: `<tr class="${isSpecial(x) ? 'wsr' : 'wor'}"><td>${x.lesson_no || ''}</td><td>${esc(onceTime(x))}</td><td><b>${esc(x.title)}</b>${x.note ? '<br><span class="mu">' + esc(cut(x.note, 120)) + '</span>' : ''}</td><td>${esc(x.class_id ? lbl('classes', x.class_id) : 'wszystkie klasy')}</td><td>${esc(x.teacher || '')}</td><td>${esc(x.room || '')}</td><td>${fmt(x.kind)}</td>
       <td style="white-space:normal">${x.mode === ONCE_REPL ? `<span class="bd er">zamiast zwykłej lekcji</span> ${esc(onceRange(x))}` : '<span class="bd mu">dodatkowo</span>'}</td><td class="np ra"><button class="e" data-oe="${x.id}">Edytuj</button><button class="d" data-ox="${x.id}">Usuń</button></td></tr>`}))
  ].sort((a, b) => (a.no || 0) - (b.no || 0) || String(a.st).localeCompare(String(b.st)));
  const head = `<div class="wki"><b>${esc(WDN[wd])} ${esc(dmy(ds))}</b><span class="bd ${wd >= 1 && wd <= 5 ? (own ? 'wa' : 'mu') : 'mu'}">${wd >= 1 && wd <= 5 ? (own ? 'plan: własny plan tygodnia' : 'plan: domyślny') : 'weekend'}</span>${ds === today() ? '<span class="bd ok">dziś</span>' : ''}<button type="button" class="g sm np" data-wk="1">Pokaż cały tydzień</button></div>`;
  const tbl = items.length ? `<div class="w"><table class="dv"><tr><th>Nr</th><th>Godziny</th><th>Zajęcia</th><th>Klasa</th><th>Nauczyciel / opiekun</th><th>Sala / miejsce</th><th>Rodzaj</th><th>Stan</th><th class="np"></th></tr>${items.map(x => x.h).join('')}</table></div>` : '<div class="empty"><b>Brak zajęć w tym dniu</b><span>W planie stałym nie ma lekcji (np. weekend) i nie dodano zajęć jednorazowych. Dodaj je przyciskiem „Zajęcia jednorazowe”.</span></div>';
  const extra = (evs.length || aps.length) ? `<h4 class="ap-h">Terminarz i rozprawy tego dnia</h4><div class="w"><table>${evs.map(e => `<tr><td>${fmt(e.kind)}</td><td style="white-space:normal"><b>${esc(e.title)}</b> ${esc(e.class_id ? lbl('classes', e.class_id) : '')}</td><td class="np ra"><button class="e" data-ee="${e.id}">Edytuj</button></td></tr>`).join('')}${aps.map(a => `<tr><td><span class="bd er">⚖ rozprawa</span></td><td>${esc(lbl('students', a.student_id))} ${esc(a.case_no || '')}</td><td class="np ra"><button class="e" data-ac="${a.id}">Otwórz</button></td></tr>`).join('')}</table></div>` : '';
  return head + weekLegend() + tbl + extra;
}

/* ---------- Dzwonki (domyślne godziny lekcji według numeru) ---------- */
function bellsModal() {
  const b = bellsOf(), N = 10;
  const o = modal('Dzwonki: godziny lekcji', `<form id="bf" class="mf"><p class="em full hint">Godziny wpisane tutaj są używane, gdy lekcja nie ma własnych godzin. Nowa lekcja z danym numerem podpowiada je automatycznie.</p>
   <label>Początek 1. lekcji<input type="time" name="g0" value="${esc(tm5((b[1] || [])[0]) || '08:00')}"></label><label>Długość lekcji (min)<input type="number" name="gl" min="1" max="120" value="45"></label><label>Przerwa (min)<input type="number" name="gp" min="0" max="60" value="10"></label>
   <div class="full"><button type="button" class="g" id="gen">Wygeneruj godziny</button></div>
   ${Array.from({length: N}, (_, i) => `<label>Lekcja ${i + 1}: od<input type="time" name="s${i + 1}" value="${esc(tm5((b[i + 1] || [])[0]))}"></label><label>do<input type="time" name="e${i + 1}" value="${esc(tm5((b[i + 1] || [])[1]))}"></label>`).join('')}
   <div class="ma"><button type="button" class="g" id="cx">Anuluj</button><button type="button" class="d" id="clr">Wyczyść</button><button class="p">Zapisz</button></div></form>`);
  const f = o.querySelector('#bf'), pad = n => String(n).padStart(2, '0'), toM = s => { const [h, m] = s.split(':'); return +h * 60 + +m; }, fromM = n => pad(Math.floor(n / 60) % 24) + ':' + pad(n % 60);
  o.querySelector('#cx').onclick = () => closeM(o);
  o.querySelector('#gen').onclick = () => {
    if (!f.g0.value) return msg('Podaj początek 1. lekcji.');
    let t = toM(f.g0.value); const L = +f.gl.value || 45, P = +f.gp.value || 0;
    for (let i = 1; i <= N; i++) { f.elements['s' + i].value = fromM(t); f.elements['e' + i].value = fromM(t + L); t += L + P; }
  };
  o.querySelector('#clr').onclick = () => { for (let i = 1; i <= N; i++) { f.elements['s' + i].value = ''; f.elements['e' + i].value = ''; } };
  f.onsubmit = async e => {
    e.preventDefault();
    const obj = {};
    for (let i = 1; i <= N; i++) {
      const s = f.elements['s' + i].value, en = f.elements['e' + i].value;
      if (!s && !en) continue;
      if (s && en && en <= s) return msg('Lekcja ' + i + ': godzina zakończenia musi być późniejsza niż rozpoczęcia.');
      obj[i] = [s || '', en || ''];
    }
    if (!(await saveSet({bells: Object.keys(obj).length ? obj : null}))) return;
    closeM(o); view(); toast('Zapisano dzwonki.');
  };
}
// podpowiedź godzin w formularzach (plan stały i zajęcia jednorazowe) oraz wymóg numeru lekcji przy zastępowaniu
function ttFormHook(o, f, key, editing) {
  if (key === 'attendance') return attFormHook(o, f, editing);
  if (key !== 'timetable' && key !== 'tt_once') return;
  const fill = () => { const n = f.lesson_no && f.lesson_no.value, b = bellsOf()[n]; if (!b || !f.start_time || !f.end_time) return; if (!f.start_time.value && !f.end_time.value) { f.start_time.value = tm5(b[0]); f.end_time.value = tm5(b[1]); } };
  if (f.lesson_no) f.lesson_no.addEventListener('change', fill);
  if (!editing) fill();
  if (key === 'tt_once' && f.mode) {
    const req = () => { f.lesson_no.required = f.mode.value === ONCE_REPL; };
    f.mode.addEventListener('change', req); req();
  }
}
function bindTt2() {
  const go = d => { TW.day = d; view(); };
  if ($('#td-p')) $('#td-p').onclick = () => go(addDays(TW.day, -1));
  if ($('#td-n')) $('#td-n').onclick = () => go(addDays(TW.day, 1));
  if ($('#td-t')) $('#td-t').onclick = () => go(today());
  if ($('#td-d')) $('#td-d').onchange = e => { if (e.target.value) go(e.target.value); };
  if ($('#to-add')) $('#to-add').onclick = () => openForm('tt_once', null, {date: TW.mode === 'day' ? TW.day : (TW.mode === 'week' ? (monOf(today()) === TW.mon ? today() : TW.mon) : today()), class_id: Fl.c || undefined});
  if ($('#to-bells')) $('#to-bells').onclick = bellsModal;
  document.querySelectorAll('#gr th[data-dd]').forEach(th => th.onclick = () => { TW.day = th.dataset.dd; TW.mode = 'day'; ls('twmode', 'day'); view(); });
  document.querySelectorAll('#gr [data-wk]').forEach(b => b.onclick = () => { TW.mon = monOf(TW.day); TW.mode = 'week'; ls('twmode', 'week'); view(); });
  document.querySelectorAll('#gr [data-oe]').forEach(b => b.onclick = () => openForm('tt_once', b.dataset.oe));
  document.querySelectorAll('#gr [data-ox]').forEach(b => b.onclick = () => delRec('tt_once', b.dataset.ox));
  document.querySelectorAll('#gr [data-ac]').forEach(b => b.onclick = () => judgeModal(b.dataset.ac));
  document.querySelectorAll('#gr [data-ee]').forEach(b => b.onclick = () => openForm('events', b.dataset.ee));
  document.querySelectorAll('#gr [data-dt]').forEach(b => b.onclick = () => { const r = DAYREG[+b.dataset.dt], l = lessonOf(TW.day, r); l ? openForm('lessons', l.id) : openForm('lessons', null, {date: TW.day, class_id: r.class_id, subject_id: r.subject_id, lesson_no: r.lesson_no}); });
  document.querySelectorAll('#gr [data-dc]').forEach(b => b.onclick = () => { const r = DAYREG[+b.dataset.dc], l = lessonOf(TW.day, r); l ? openForm('changes', l.id) : openForm('changes', null, {date: TW.day, class_id: r.class_id, subject_id: r.subject_id, lesson_no: r.lesson_no, status: 'odwołana'}); });
}

/* =====================================================================
   FREKWENCJA, CZĘŚĆ 2 (v1.04.00): statusy „zwolniony”, „zwolniony z części lekcji” i „wycieczka”.
   Zwolnienie częściowe zapisuje dokładne godziny: lekcji, zwolnienia, a z nich czas zwolnienia i czas obecności.
   Dotychczasowe statusy (obecny, nieobecny, spóźniony, usprawiedliwiony) działają bez zmian.
   ===================================================================== */
const ST_FULL = 'zwolniony', ST_PART = 'zwolniony z części lekcji', ST_TRIP = 'wycieczka';
Object.assign(BDM, {'zwolniony': 'zw', 'zwolniony z części lekcji': 'zc', 'wycieczka': 'wy'});
PT.attendance[1] = 'Obecności, nieobecności, spóźnienia, zwolnienia (także z części lekcji) i wycieczki. Można wpisać całą klasę naraz lub przejrzeć cały dzień';
{
  const af = T.attendance.f, i = af.findIndex(x => x[0] === 'status'), isP = g => g('status') === ST_PART;
  af.splice(i + 1, 0,
    ['les_from', 'Lekcja trwa od (godz.)', 'otime', undefined, isP], ['les_to', 'Lekcja trwa do (godz.)', 'otime', undefined, isP],
    ['ex_from', 'Zwolniony od (godz.)', 'otime', undefined, isP], ['ex_to', 'Zwolniony do (godz.)', 'otime', undefined, isP]);
  af.find(x => x[0] === 'note')[1] = 'Uwaga / powód (nieobecności, zwolnienia, opis wycieczki)';
  T.attendance.x = [['Zwolnienie / zakres', r => attExStr(r)], ['Obecny na lekcji', r => attPresStr(r)]];
}
const toMin = s => { const [h, m] = String(s || '').split(':'); return (+h) * 60 + (+m || 0); };
const fmtMin = m => m >= 60 ? Math.floor(m / 60) + ' godz.' + (m % 60 ? ' ' + (m % 60) + ' min' : '') : m + ' min';
const attLessonStr = r => r.lesson_no ? 'lekcja ' + r.lesson_no : 'cały dzień';
// opis zwolnienia / zakresu dla wpisu frekwencji
const attExStr = r => r.status === ST_PART ? (r.ex_from && r.ex_to ? tm5(r.ex_from) + '–' + tm5(r.ex_to) + ' (' + (r.ex_min != null ? r.ex_min : toMin(r.ex_to) - toMin(r.ex_from)) + ' min)' : 'brak godzin')
  : r.status === ST_FULL ? (r.lesson_no ? 'cała lekcja ' + r.lesson_no : 'cały dzień') : r.status === ST_TRIP ? (r.lesson_no ? 'lekcja ' + r.lesson_no : 'cały dzień') : '';
// godziny i czas obecności na lekcji częściowo zwolnionej
function attPresStr(r) {
  if (r.status !== ST_PART || !r.les_from || !r.les_to || !r.ex_from || !r.ex_to) return '';
  const seg = [];
  if (toMin(r.ex_from) > toMin(r.les_from)) seg.push(tm5(r.les_from) + '–' + tm5(r.ex_from));
  if (toMin(r.les_to) > toMin(r.ex_to)) seg.push(tm5(r.ex_to) + '–' + tm5(r.les_to));
  const les = r.les_min != null ? r.les_min : toMin(r.les_to) - toMin(r.les_from), ex = r.ex_min != null ? r.ex_min : toMin(r.ex_to) - toMin(r.ex_from);
  return seg.join(' i ') + ' (' + (les - ex) + ' min z ' + les + ' min)';
}
// waga wpisu w frekwencji: [obecność, mianownik]. Zwolnienia i wycieczki nie są nieobecnością i nie obniżają frekwencji.
// Zwolnienie częściowe liczy się proporcjonalnie: tylko czas obecności, bez czasu zwolnienia.
const attW = r => {
  if (r.status === ST_FULL || r.status === ST_TRIP) return [0, 0];
  if (r.status === ST_PART) { const les = +r.les_min || 0; if (!(les > 0)) return [1, 1]; const p = (les - Math.min(+r.ex_min || 0, les)) / les; return [p, p]; }
  const pr = r.status === 'obecny' || r.status === 'spóźniony';
  return [pr ? 1 : 0, 1];
};
const attAgg = rows => {
  const o = {num: 0, den: 0, partN: 0, partEx: 0, partPres: 0, fullN: 0, tripN: 0};
  rows.forEach(r => {
    const w = attW(r); o.num += w[0]; o.den += w[1];
    if (r.status === ST_PART) { o.partN++; const les = +r.les_min || 0, ex = Math.min(+r.ex_min || 0, les); o.partEx += ex; o.partPres += les - ex; }
    else if (r.status === ST_FULL) o.fullN++; else if (r.status === ST_TRIP) o.tripN++;
  });
  return o;
};
const attHasExtra = a => a.ex.partN + a.ex.fullN + a.ex.tripN > 0;
const attExtra = a => attHasExtra(a) ? `<p class="mu">Zwolnienia z części lekcji: <b>${a.ex.partN}</b> (czas zwolnień: <b>${esc(fmtMin(a.ex.partEx))}</b>, czas obecności na tych lekcjach: <b>${esc(fmtMin(a.ex.partPres))}</b>). Zwolnienia z całej lekcji lub dnia: <b>${a.ex.fullN}</b>. Wycieczki: <b>${a.ex.tripN}</b>. Zwolnienia i wycieczki nie są liczone jako nieobecność i nie obniżają frekwencji, a zwolnienie częściowe rozlicza się proporcjonalnie (liczy się tylko czas obecności).</p>` : '';
const attTileExtra = a => attHasExtra(a) ? '; zwolnienia: ' + (a.ex.partN + a.ex.fullN) + (a.ex.partEx ? ' (części lekcji: ' + fmtMin(a.ex.partEx) + ')' : '') + ', wycieczki: ' + a.ex.tripN : '';
const attSpecialTb = (sid, nodes) => {
  const L = D.attendance.filter(r => r.student_id === sid && [ST_FULL, ST_PART, ST_TRIP].includes(r.status) && okSem(r)).sort((a, b) => a.date.localeCompare(b.date));
  return L.length ? tb(['Data', 'Zajęcia', 'Status', 'Zwolnienie / zakres', 'Obecny na lekcji', 'Powód / opis'], L.map(r => [r.date, attLessonStr(r), r.status, attExStr(r), attPresStr(r), r.note || ''])) : '';
};
// godziny lekcji z planu (albo z dzwonków) dla klasy, daty i numeru lekcji
function lessonSlot(classId, ds, no) {
  if (!ds || !no) return null;
  const wd = wdOf(ds), r = planFor(ds).find(x => x.class_id === classId && x.weekday === wd && x.lesson_no === no), rp = onceOn(ds).find(x => x.mode === ONCE_REPL && x.lesson_no === no && !x.lesson_to && (!x.class_id || x.class_id === classId) && x.start_time && x.end_time);
  const t = rp ? [rp.start_time, rp.end_time] : r ? lessonTime(r) : (bellsOf()[no] || ['', '']);
  if (!t[0] || !t[1]) return r ? {from: '', to: '', name: lbl('subjects', r.subject_id)} : null;
  return {from: tm5(t[0]), to: tm5(t[1]), name: rp ? rp.title : r ? lbl('subjects', r.subject_id) : 'wg dzwonków'};
}
// sprawdza i uzupełnia dane wpisu frekwencji; zwraca komunikat błędu albo ''
function attPrep(o, id) {
  const same = D.attendance.filter(r => r.id !== id && r.student_id === o.student_id && r.date === o.date && o.lesson_no && (r.lesson_no ?? null) === o.lesson_no);
  if (o.status !== ST_PART) {
    o.les_from = o.les_to = o.ex_from = o.ex_to = null; o.ex_min = null; o.les_min = null;
    const p = same.find(r => r.status === ST_PART);
    if (p) return 'Uczeń ma już zwolnienie z części tej lekcji (' + attExStr(p) + '). Zmień tamten wpis albo go usuń.';
    return '';
  }
  if (!o.lesson_no) return 'Przy zwolnieniu z części lekcji wskaż numer lekcji.';
  if (!o.les_from || !o.les_to) return 'Podaj godziny trwania lekcji (od–do).';
  if (!o.ex_from || !o.ex_to) return 'Podaj godzinę rozpoczęcia i zakończenia zwolnienia.';
  ['les_from', 'les_to', 'ex_from', 'ex_to'].forEach(k => { o[k] = tm5(o[k]); });
  const a = toMin(o.les_from), b = toMin(o.les_to), c = toMin(o.ex_from), d = toMin(o.ex_to);
  if (b <= a) return 'Lekcja musi kończyć się później, niż się zaczyna.';
  if (d <= c) return 'Zwolnienie musi kończyć się później, niż się zaczyna.';
  if (c < a || d > b) return 'Zwolnienie musi mieścić się w czasie trwania lekcji (' + o.les_from + '–' + o.les_to + ').';
  if (d - c >= b - a) return 'Zwolnienie obejmuje całą lekcję. Użyj statusu „zwolniony”.';
  o.les_min = b - a; o.ex_min = d - c;
  const bad = same.find(r => r.status !== ST_PART) || same.find(r => r.ex_from && r.ex_to && toMin(r.ex_from) < d && c < toMin(r.ex_to));
  if (bad) return bad.status !== ST_PART ? 'Dla tej lekcji uczeń ma już wpis „' + bad.status + '”. Zmień tamten wpis albo go usuń.' : 'Zwolnienie nakłada się na inne zwolnienie z tej lekcji (' + attExStr(bad) + ').';
  return '';
}
// formularz pojedynczego wpisu: podpowiedź godzin lekcji, automatyczne liczenie czasu zwolnienia
function attFormHook(o, f, editing) {
  if (!f.status || !f.ex_to) return;
  const p = document.createElement('div');
  p.className = 'em full hint'; p.id = 'exi';
  p.innerHTML = '<div class="exm"></div><div class="ex2"><button type="button" class="g sm" data-q="b">Od początku lekcji</button> <button type="button" class="g sm" data-q="e">Do końca lekcji</button> <span class="mu">Reszta lekcji to czas obecności ucznia.</span></div>';
  f.ex_to.closest('label').after(p);
  const cls = () => (D.students.find(s => s.id === f.student_id.value) || {}).class_id;
  const slot = () => f.lesson_no.value ? lessonSlot(cls(), f.date.value, +f.lesson_no.value) : null;
  const fill = () => {
    const s = slot();
    if (s && s.from && (!f.les_from.value || f.les_from.dataset.a) && (!f.les_to.value || f.les_to.dataset.a)) { f.les_from.value = s.from; f.les_to.value = s.to; f.les_from.dataset.a = '1'; f.les_to.dataset.a = '1'; }
  };
  const upd = () => {
    const part = f.status.value === ST_PART; p.hidden = !part;
    if (!part) return;
    const s = slot(), m = p.querySelector('.exm'), a = f.les_from.value, b = f.les_to.value, c = f.ex_from.value, d = f.ex_to.value;
    let t = s ? 'Lekcja z planu: ' + esc(s.name) + (s.from ? ' (' + s.from + '–' + s.to + ')' : ' (brak godzin w planie, wpisz je ręcznie)') + '. ' : (f.lesson_no.value ? '' : 'Wskaż numer lekcji. ');
    if (a && b && c && d) {
      const L = toMin(b) - toMin(a), E = toMin(d) - toMin(c);
      t += (E > 0 && L > 0 && toMin(c) >= toMin(a) && toMin(d) <= toMin(b) && E < L) ? '<b>Czas zwolnienia: ' + E + ' min. Czas obecności: ' + (L - E) + ' min z ' + L + ' min (' + Math.round(100 * (L - E) / L) + '%).</b>' : '<span style="color:var(--er)">Godziny są nieprawidłowe: zwolnienie musi się mieścić w lekcji i nie może jej w całości obejmować.</span>';
    }
    m.innerHTML = t;
  };
  ['les_from', 'les_to'].forEach(k => f[k].addEventListener('input', () => { delete f.les_from.dataset.a; delete f.les_to.dataset.a; }));
  p.querySelector('[data-q=b]').onclick = () => { if (f.les_from.value) { f.ex_from.value = f.les_from.value; upd(); } };
  p.querySelector('[data-q=e]').onclick = () => { if (f.les_to.value) { f.ex_to.value = f.les_to.value; upd(); } };
  const re = () => { if (!editing || f.les_from.dataset.a) fill(); upd(); };
  ['student_id', 'date', 'lesson_no', 'status'].forEach(k => f[k] && f[k].addEventListener('change', re));
  f.addEventListener('input', upd);
  re();
}

/* ---------- Seryjne wstawianie: zakres lekcji i godziny zwolnień ---------- */
const bulkLns = (f, ln) => { const to = f.ln2 && f.ln2.value ? +f.ln2.value : null; return (!ln || !to || to <= ln) ? [ln] : Array.from({length: Math.min(to - ln + 1, 12)}, (_, i) => ln + i); };
function bulkPart(f, tr, st, sid, d, ln, lns) {
  const clr = {les_from: null, les_to: null, ex_from: null, ex_to: null, ex_min: null, les_min: null};
  if (st !== ST_PART) return {fields: exr => exr && (exr.ex_min != null || exr.les_min != null) ? clr : {}};
  const who = tr.querySelector('td').textContent.replace('już wpisano', '').trim();
  if (!ln) return {err: 'Zwolnienie z części lekcji wymaga numeru lekcji.'};
  if (lns.length > 1) return {err: 'Zwolnienie z części lekcji dotyczy jednej lekcji. Wyczyść pole „Do lekcji nr”.'};
  const o = {student_id: sid, date: d, lesson_no: ln, status: st, les_from: f.ble_f.value, les_to: f.ble_t.value, ex_from: tr.querySelector('.xf').value, ex_to: tr.querySelector('.xe').value};
  const e = attPrep(o, tr.dataset.id || null);
  if (e) return {err: who + ': ' + e};
  return {fields: () => ({les_from: o.les_from, les_to: o.les_to, ex_from: o.ex_from, ex_to: o.ex_to, ex_min: o.ex_min, les_min: o.les_min})};
}
function bulkAttHook(o, f) {
  const rows = () => [...o.querySelectorAll('#bl tr[data-s]')];
  const slotSet = () => {
    const ln = f.ln.value ? +f.ln.value : null, s = ln ? lessonSlot(f.cls.value, f.date.value, ln) : null;
    if (s && s.from && (!f.ble_f.value || f.ble_f.dataset.a)) { f.ble_f.value = s.from; f.ble_t.value = s.to; f.ble_f.dataset.a = '1'; }
  };
  const sync = () => {
    let any = false;
    rows().forEach(tr => { const part = tr.querySelector('.st').value === ST_PART; any = any || part; const x = tr.querySelector('.xt'); if (x) x.hidden = !part; });
    o.querySelector('#bpt').hidden = !any;
    o.querySelector('#bpi').textContent = any ? 'Zwolnienie z części lekcji: wybierz jedną lekcję, wpisz godziny jej trwania (podpowiadają się z planu) oraz godziny zwolnienia każdego ucznia. Czas zwolnienia i obecności liczy się automatycznie.' : '';
    const ev = D.events.find(e => e.kind === 'wycieczka' && e.date === f.date.value && (!e.class_id || e.class_id === f.cls.value));
    if (f.all.value === ST_TRIP && ev && !f.note.value) f.note.value = ev.title;
  };
  const topEx = () => rows().forEach(tr => { if (tr.querySelector('.st').value !== ST_PART) return; const a = tr.querySelector('.xf'), b = tr.querySelector('.xe'); if (!a.value && f.bex_f.value) a.value = f.bex_f.value; if (!b.value && f.bex_t.value) b.value = f.bex_t.value; });
  ['cls', 'date', 'ln'].forEach(k => f[k].addEventListener('change', () => { slotSet(); sync(); }));
  f.all.addEventListener('change', () => { sync(); topEx(); });
  o.querySelector('#bl').addEventListener('change', sync);
  ['ble_f', 'ble_t'].forEach(k => f[k].addEventListener('input', () => { delete f.ble_f.dataset.a; }));
  ['bex_f', 'bex_t'].forEach(k => f[k].addEventListener('input', topEx));
  slotSet(); sync();
}

/* ---------- Widok dnia (frekwencja wszystkich uczniów klasy w wybranym dniu) ---------- */
function attDayModal(pre) {
  pre = pre || {};
  if (!D.classes.length) return msg('Najpierw dodaj klasę.');
  const o = modal('Frekwencja: widok dnia', `<span id="bl" hidden></span><div class="mf"><label>Klasa<select id="adc">${D.classes.slice().sort((a, b) => a.name.localeCompare(b.name, 'pl')).map(c => `<option value="${c.id}"${c.id === (pre.class_id || Fl.c) ? ' selected' : ''}>${esc(c.name)}</option>`).join('')}</select></label>
    <label>Data<input type="date" id="add" value="${esc(pre.date || today())}"></label></div><div id="adb"></div>
    <div class="ma"><button type="button" class="g" id="cl">Zamknij</button><button type="button" class="p" id="adbk">Wstawianie seryjne</button></div>`);
  const draw = () => {
    const cid = o.querySelector('#adc').value, ds = o.querySelector('#add').value, st = D.students.filter(s => s.class_id === cid).sort((a, b) => a.last_name.localeCompare(b.last_name, 'pl'));
    const rs = D.attendance.filter(r => r.date === ds && st.some(s => s.id === r.student_id));
    const agg = attAgg(rs), cnt = STAT.map(s => rs.filter(r => r.status === s).length);
    const sum = `<div class="apbar">${STAT.map((s, i) => `<span>${fmt(s)} <b>${cnt[i]}</b></span>`).join(' ')}</div>${agg.partN ? `<p class="mu">Zwolnienia z części lekcji: ${agg.partN}, czas zwolnień: ${esc(fmtMin(agg.partEx))}, czas obecności na tych lekcjach: ${esc(fmtMin(agg.partPres))}.</p>` : ''}`;
    const wd = wdOf(ds), plan = wd >= 1 && wd <= 5 ? planFor(ds).filter(r => r.class_id === cid && r.weekday === wd).sort((a, b) => a.lesson_no - b.lesson_no) : [];
    const pl = plan.length ? `<p class="mu">Lekcje: ${plan.map(r => esc(r.lesson_no + '. ' + lbl('subjects', r.subject_id) + (rowTime(r) ? ' ' + rowTime(r) : ''))).join(' · ')}</p>` : '';
    o.querySelector('#adb').innerHTML = sum + pl + (st.length ? `<div class="w"><table><tr><th>Uczeń</th><th>Wpisy z tego dnia</th><th class="np"></th></tr>${st.map(s => {
      const L = rs.filter(r => r.student_id === s.id).sort((a, b) => (a.lesson_no || 0) - (b.lesson_no || 0));
      return `<tr><td>${esc(s.last_name + ' ' + s.first_name)}</td><td style="white-space:normal">${L.length ? L.map(r => `<div class="apr">${fmt(r.status)} <span class="mu">${esc(attLessonStr(r))}</span>${attExStr(r) && r.status === ST_PART ? ' ' + esc(attExStr(r)) : ''}${attPresStr(r) ? '<br><span class="mu">obecny: ' + esc(attPresStr(r)) + '</span>' : ''}${r.note ? '<br>' + esc(r.note) : ''}<br>${r.status === 'nieobecny' ? `<button type="button" class="p sm" data-ex="${r.id}">Usprawiedliw</button> ` : ''}<button type="button" class="e sm" data-ae="${r.id}">Edytuj</button> <button type="button" class="d sm" data-ad="${r.id}">Usuń</button></div>`).join('') : '<span class="mu">brak wpisów</span>'}</td><td class="np ra"><button type="button" class="e" data-an="${s.id}">+ Wpis</button></td></tr>`;
    }).join('')}</table></div>` : '<div class="em">Brak uczniów w tej klasie.</div>');
    o.querySelectorAll('[data-ex]').forEach(b => b.onclick = () => { closeM(o); excuseAbs(b.dataset.ex, () => attDayModal({class_id: cid, date: ds})); });
    o.querySelectorAll('[data-ae]').forEach(b => b.onclick = () => { closeM(o); openForm('attendance', b.dataset.ae); });
    o.querySelectorAll('[data-ad]').forEach(b => b.onclick = () => { closeM(o); delRec('attendance', b.dataset.ad); });
    o.querySelectorAll('[data-an]').forEach(b => b.onclick = () => { closeM(o); openForm('attendance', null, {student_id: b.dataset.an, date: ds}); });
  };
  o.querySelector('#adc').onchange = draw; o.querySelector('#add').onchange = draw;
  o.querySelector('#cl').onclick = () => closeM(o);
  o.querySelector('#adbk').onclick = () => { closeM(o); bulkAtt(); };
  draw();
}

/* =====================================================================
   OCENIANIE, CZĘŚĆ 2 (v1.05.00): plusy (+), minusy (-), NB, NP oraz dobrowolna wymiana plusów i minusów na oceny.
   Oznaczenia są w osobnych tabelach (marks, mark_exchanges), więc NIGDY nie są traktowane jak oceny numeryczne
   i nie wchodzą do średniej. Wymiana wykonuje się w bazie jako jedna transakcja (funkcje mark_exchange itd.):
   plusy zostają zużyte i ocena zostaje wpisana razem, albo nic się nie zmienia.
   Plusy i minusy mają osobne liczniki dla każdego ucznia i przedmiotu (nie kompensują się).
   ===================================================================== */
['marks', 'mark_exchanges'].forEach(t => { if (!TABLES.includes(t)) TABLES.push(t); if (!BK.includes(t)) BK.push(t); });
DEP.students.push(['marks', 'student_id'], ['mark_exchanges', 'student_id']);
DEP.subjects.push(['marks', 'subject_id'], ['mark_exchanges', 'subject_id']);
Object.entries({'plus': 'ok', 'minus': 'er', 'NB': 'wa', 'NP': 'in', 'aktywny': 'in', 'wymieniony': 'mu', 'cofnięty': 'mu', 'uzupełniony': 'ok', 'cofnięta': 'mu', 'z aktywności': 'in'}).forEach(([k, v]) => { if (!(k in BDM)) BDM[k] = v; });
const MK_KINDS = ['plus', 'minus', 'NB', 'NP'];
const MK_NAME = {plus: 'Plus (+)', minus: 'Minus (−)', NB: 'NB (nieobecny na sprawdzianie)', NP: 'NP (nieprzygotowanie)'};
const EXCH = {plus: [[3, '5'], [5, '6']], minus: [[3, '1']]};
T.marks = {l: 'Aktywność i oznaczenia', s: ['date'], f: [['student_id', 'Uczeń', 'ref:students'], ['subject_id', 'Przedmiot', 'ref:subjects'], ['kind', 'Oznaczenie', 'sel:' + MK_KINDS, 'plus'], ['date', 'Data', 'date'], ['description', 'Opis', 'text'], ['given_by', 'Przyznał', 'text'], ['status', 'Status', 'text']]};
T.mark_exchanges = {l: 'Wymiany plusów i minusów', s: ['date'], f: [['student_id', 'Uczeń', 'ref:students'], ['subject_id', 'Przedmiot', 'ref:subjects'], ['kind', 'Oznaczenie', 'text'], ['used', 'Wykorzystane', 'number'], ['grade_value', 'Ocena', 'text'], ['date', 'Data wymiany', 'date'], ['status', 'Status', 'text']]};
T.grades.x.push(['Źródło', r => gradeSource(r)]);
ICONS.marks = 'M12 5v14M5 12h14M4 4h16v16H4z';
GROUPS[1][1].splice(GROUPS[1][1].indexOf('grades') + 1, 0, 'marks');
PT.marks = ['Aktywność i oznaczenia', 'Plusy i minusy za aktywność z dobrowolną wymianą na oceny oraz oznaczenia NB i NP. Nie wliczają się do średniej, dopóki nie zostaną wymienione na ocenę'];
let MKS = {c: '', s: '', all: false};
const mkBy = () => ls('mkby') || (D.settings && D.settings[0] && D.settings[0].judge_name) || 'Nauczyciel';
const mkOf = sid => (D.marks || []).filter(x => x.student_id === sid);
const mkCount = (sid, subj, kind) => (D.marks || []).filter(x => x.student_id === sid && (!subj || x.subject_id === subj) && x.kind === kind && x.status === 'aktywny').length;
// NB nadal do uzupełnienia (także gdy ocena, która je zastąpiła, została usunięta)
const nbOpen = x => x.kind === 'NB' && x.makeup !== false && (x.status === 'aktywny' || (x.status === 'uzupełniony' && !D.grades.some(g => g.id === x.grade_id)));
/* ---------- Nadrabianie (v1.10.07): przy dodawaniu NB i NP pytamy, czy uczeń musi to nadrobić ---------- */
const npOpen = x => x.kind === 'NP' && x.makeup === true && !x.makeup_done && x.status === 'aktywny';   // NP do nadrobienia
const mkMuText = x => x.makeup === false ? 'nie musi nadrabiać' : (x.makeup === true && x.kind === 'NP') ? (x.makeup_done ? 'nadrobione ' + dmy(x.makeup_done) : 'do nadrobienia' + (x.makeup_due ? ' do ' + dmy(x.makeup_due) : '')) : (x.makeup === true && x.kind === 'NB' && x.makeup_due && nbOpen(x)) ? 'do uzupełnienia do ' + dmy(x.makeup_due) : '';
const mkAskHtml = (kind, nm) => `<fieldset class="full mkq"><legend>${kind === 'NB' ? 'Czy uczeń musi napisać tę pracę (nadrobić zaległość)?' : 'Czy uczeń musi nadrobić to nieprzygotowanie (np. zadanie, materiały)?'}</legend><label class="ck"><input type="radio" name="${nm}" value="1" required> Tak, musi nadrobić</label> <label class="ck"><input type="radio" name="${nm}" value="0"> Nie musi</label></fieldset>`;
// zapis oznaczeń; jeśli baza nie ma jeszcze kolumn nadrabiania (schema_update_v18.sql), zapisuje bez nich
async function insMarks(rows) {
  let r = await sb.from('marks').insert(rows);
  if (r.error && /makeup/i.test(r.error.message || '')) {
    r = await sb.from('marks').insert(rows.map(x => { const { makeup, makeup_due, makeup_done, ...rest } = x; return rest; }));
    if (!r.error) r.noCol = true;
  }
  return r;
}
// jedno pytanie dla wielu uczniów naraz (seryjne wstawianie): cnt = {NB: n, NP: m}; go({NB: {m: true/false}, NP: {...}, due})
function mkAskBulk(cnt, go) {
  const o = modal('Czy uczniowie muszą to nadrobić?', `<form id="mqf" class="mf"><p class="full">Dotyczy: ${cnt.NB ? 'NB (' + cnt.NB + ')' : ''}${cnt.NB && cnt.NP ? ', ' : ''}${cnt.NP ? 'NP (' + cnt.NP + ')' : ''}. Odpowiedź obejmie wszystkich uczniów z tej grupy; pojedynczą odpowiedź zmienisz później w „Edytuj”.</p>
    ${cnt.NB ? mkAskHtml('NB', 'muNB') : ''}${cnt.NP ? mkAskHtml('NP', 'muNP') : ''}
    <label>Termin nadrobienia (opcjonalnie)<input type="date" name="due"></label>
    <div class="ma"><button type="button" class="g" id="cx">Anuluj</button><button class="p">Zapisz wpisy</button></div></form>`);
  o.querySelector('#cx').onclick = () => closeM(o);
  o.querySelector('#mqf').onsubmit = e => {
    e.preventDefault(); const f = e.target, a = {due: f.due.value || ''};
    if (cnt.NB) a.NB = {m: f.elements.muNB.value === '1'};
    if (cnt.NP) a.NP = {m: f.elements.muNP.value === '1'};
    closeM(o); go(a);
  };
}
async function markMakeup(id, done) {
  const x = D.marks.find(y => y.id === id); if (!x) return;
  const { error } = await sb.from('marks').update({makeup_done: done ? today() : null}).eq('id', id);
  if (error) return msg('Nie udało się zapisać: ' + error.message + '. Czy uruchomiono schema_update_v18.sql?');
  await load('marks'); view(); toast(done ? 'Oznaczono jako nadrobione.' : 'Cofnięto oznaczenie nadrobienia.');
}
const npoTable = L => !L.length ? '' : '<div class="w"><table>' + L.slice().sort(byDateDesc).slice(0, 8).map(x => `<tr><td><span class="bd in">NP</span> ${esc(dmy(x.date))}</td><td>${esc(lbl('students', x.student_id))}</td><td>${esc(lbl('subjects', x.subject_id))}</td><td style="white-space:normal">${esc(x.description || '')}${x.makeup_due ? `<br><span class="${x.makeup_due < today() ? 'bd er' : 'mu'}">termin: ${esc(dmy(x.makeup_due))}</span>` : ''}</td><td class="np ra">${mkBtn('mudone', 'Nadrobione', 'p', {id: x.id})}</td></tr>`).join('') + '</table></div>' + (L.length > 8 ? '<p class="mu">Pozostałe NP do nadrobienia w zakładce „Aktywność i oznaczenia”.</p>' : '');
const mkGrade = x => x.grade_id ? D.grades.find(g => g.id === x.grade_id) : null;
const exById = id => (D.mark_exchanges || []).find(e => e.id === id);
const plN = (n, a, b, c) => n === 1 ? a : (n % 10 >= 2 && n % 10 <= 4 && (n % 100 < 10 || n % 100 >= 20)) ? b : c;
const exLabel = e => e.used + ' ' + (e.kind === 'plus' ? plN(e.used, 'plus', 'plusy', 'plusów') : plN(e.used, 'minus', 'minusy', 'minusów')) + ' → ocena ' + e.grade_value;
const mkDates = ids => (ids || []).map(id => (D.marks || []).find(m => m.id === id)).filter(Boolean).map(m => dmy(m.date) + (m.given_by ? ' (' + m.given_by + ')' : '')).join(', ');
// skąd wzięła się ocena z aktywności lub po NB
function gradeSource(r) {
  if (r.from_activity) {
    const e = (D.mark_exchanges || []).find(x => x.id === r.exchange_id);
    return e ? 'z aktywności: ' + exLabel(e) + ' (' + dmy(e.date) + '; oznaczenia z dat: ' + mkDates(e.mark_ids) + ')' : 'z aktywności';
  }
  const nb = (D.marks || []).find(x => x.kind === 'NB' && x.grade_id === r.id);
  return nb ? 'po NB z ' + dmy(nb.date) + (nb.description ? ' (' + nb.description + ')' : '') : '';
}
// blokada usuwania ocen i oznaczeń powiązanych z wymianą (usuwa się je przez cofnięcie wymiany)
function delGuard(key, id) {
  if (key === 'grades') {
    const g = D.grades.find(x => x.id === id), e = g && g.exchange_id ? exById(g.exchange_id) : null;
    if (e && e.status === 'wykonana') return 'Ta ocena powstała z wymiany ' + exLabel(e) + '. Aby ją usunąć, cofnij wymianę w zakładce „Aktywność i oznaczenia”. Plusy lub minusy wrócą wtedy do puli.';
  }
  if (key === 'marks') {
    const m = D.marks.find(x => x.id === id);
    if (m && m.status === 'wymieniony') return 'To oznaczenie zostało wykorzystane w wymianie. Najpierw cofnij wymianę (zakładka „Aktywność i oznaczenia”, historia wymian).';
    if (m && m.kind === 'NB' && m.status === 'uzupełniony' && mkGrade(m)) return 'Ten NB został uzupełniony oceną. Najpierw cofnij uzupełnienie (przywróci NB), a ocenę możesz zachować lub usunąć osobno.';
  }
  return '';
}
const mkRpc = async (fn, args) => {
  const { data, error } = await sb.rpc(fn, args);
  if (error) { msg('Operacja nie została wykonana, nic się nie zmieniło: ' + error.message + '. Czy uruchomiono schema_update_v14.sql?'); return null; }
  return data === null ? {} : data;
};
const mkReload = async () => { await Promise.all(['grades', 'marks', 'mark_exchanges'].map(load)); view(); };
const mkStats = sid => {
  const ms = mkOf(sid), ok = x => x.status !== 'cofnięty';
  return {grades: D.grades.filter(g => g.student_id === sid && !g.annulled && okSem(g)).length, act: D.grades.filter(g => g.student_id === sid && !g.annulled && g.from_activity && okSem(g)).length,
    plus: ms.filter(x => x.kind === 'plus' && x.status === 'aktywny').length, minus: ms.filter(x => x.kind === 'minus' && x.status === 'aktywny').length,
    nb: ms.filter(x => x.kind === 'NB' && ok(x) && okSem(x)).length, nbOpen: ms.filter(x => nbOpen(x) && ok(x)).length, np: ms.filter(x => x.kind === 'NP' && ok(x) && okSem(x)).length, npo: ms.filter(npOpen).length,
    exch: (D.mark_exchanges || []).filter(e => e.student_id === sid && e.status === 'wykonana' && okSem(e)).length};
};
const mkSumHtml = sid => { const s = mkStats(sid); return tb(['Wszystkich ocen', 'Ocen z aktywności', 'Zgromadzone plusy', 'Zgromadzone minusy', 'NB (w tym do uzupełnienia)', 'NP (w tym do nadrobienia)', 'Wykonane wymiany'], [[s.grades, s.act, s.plus, s.minus, s.nb + ' (' + s.nbOpen + ')', s.np + ' (' + s.npo + ')', s.exch]]) + '<p class="mu">Plusy i minusy to liczniki niewymienionych oznaczeń (osobno dla każdego przedmiotu). Nie są ocenami i nie wchodzą do średniej. NB i NP również nie wchodzą do średniej.</p>'; };

/* ---------- Tabele historii ---------- */
const mkBtn = (act, label, cls, a) => `<button type="button" class="${cls} sm" data-mk="${act}"${Object.entries(a || {}).map(([k, v]) => ` data-${k}="${esc(v)}"`).join('')}>${label}</button>`;
function mkRows(list, showStudent) {
  if (!list.length) return '<div class="em">Brak wpisów.</div>';
  const row = x => {
    const e = x.exchange_id ? exById(x.exchange_id) : null, g = mkGrade(x);
    let rel = '';
    if (x.status === 'wymieniony' && e) rel = 'wymiana z ' + dmy(e.date) + ': ' + exLabel(e);
    else if (x.kind === 'NB' && x.status === 'uzupełniony') rel = g ? 'uzupełniony oceną ' + g.value + ' (' + dmy(x.resolved_date || g.date) + ')' : 'ocena usunięta, NB do uzupełnienia';
    else if (x.status === 'cofnięty') rel = 'cofnięto' + (x.undone_at ? ' ' + dmy(String(x.undone_at).slice(0, 10)) : '') + (x.undone_by ? ' (' + x.undone_by + ')' : '') + (x.undo_note ? ': ' + x.undo_note : '');
    { const mt = mkMuText(x); if (mt) rel += (rel ? ' · ' : '') + mt; }
    const A = [];
    if (x.status === 'wymieniony') { if (e && e.status === 'wykonana') A.push(mkBtn('exundo', 'Cofnij wymianę', 'g', {id: e.id})); }
    else if (x.kind === 'NB' && x.status === 'uzupełniony' && g) A.push(mkBtn('nbre', 'Cofnij uzupełnienie', 'g', {id: x.id}));
    else if (x.status === 'cofnięty') A.push(mkBtn('restore', 'Przywróć', 'g', {id: x.id}), mkBtn('del', 'Usuń', 'd', {id: x.id}));
    else { if (x.kind === 'NB') A.push(mkBtn('nbres', 'Wpisz ocenę', 'p', {id: x.id})); if (npOpen(x)) A.push(mkBtn('mudone', 'Nadrobione', 'p', {id: x.id})); else if (x.kind === 'NP' && x.makeup_done) A.push(mkBtn('muundo', 'Cofnij nadrobienie', 'g', {id: x.id})); A.push(mkBtn('undo', 'Cofnij', 'g', {id: x.id}), mkBtn('del', 'Usuń', 'd', {id: x.id})); }
    if (x.status !== 'cofnięty') A.push(mkBtn('edit', 'Edytuj', 'e', {id: x.id}));
    return `<tr><td>${esc(dmy(x.date))}</td>${showStudent ? `<td>${esc(lbl('students', x.student_id))}</td>` : ''}<td>${esc(lbl('subjects', x.subject_id))}</td><td>${fmt(x.kind)}</td><td>${fmt(nbOpen(x) && x.kind === 'NB' && x.status === 'uzupełniony' ? 'aktywny' : x.status)}</td><td>${esc(x.given_by || '')}</td><td style="white-space:normal">${esc(x.description || '')}${rel ? '<br><span class="mu">' + esc(rel) + '</span>' : ''}</td><td class="np ra">${A.join(' ')}</td></tr>`;
  };
  return `<div class="w"><table><tr><th>Data</th>${showStudent ? '<th>Uczeń</th>' : ''}<th>Przedmiot</th><th>Oznaczenie</th><th>Status</th><th>Przyznał</th><th>Opis / powiązanie</th><th class="np"></th></tr>${list.map(row).join('')}</table></div>`;
}
function exRows(list, showStudent) {
  if (!list.length) return '<div class="em">Brak wymian.</div>';
  return `<div class="w"><table><tr><th>Data wymiany</th>${showStudent ? '<th>Uczeń</th>' : ''}<th>Przedmiot</th><th>Wymiana</th><th>Ocena w dzienniku</th><th>Wykorzystane oznaczenia (daty, kto przyznał)</th><th>Status</th><th class="np"></th></tr>${list.map(e => {
    const g = D.grades.find(x => x.id === e.grade_id);
    return `<tr><td>${esc(dmy(e.date))}</td>${showStudent ? `<td>${esc(lbl('students', e.student_id))}</td>` : ''}<td>${esc(lbl('subjects', e.subject_id))}</td><td>${esc(exLabel(e))}${e.performed_by ? '<br><span class="mu">wykonał: ' + esc(e.performed_by) + '</span>' : ''}</td><td>${e.status === 'wykonana' ? (g ? fmt(g.value) + ' <span class="mu">' + esc(dmy(g.date)) + '</span>' : '<span class="mu">ocena usunięta</span>') : '<span class="mu">usunięta przy cofnięciu</span>'}</td><td style="white-space:normal">${esc(mkDates(e.mark_ids))}</td><td style="white-space:normal">${fmt(e.status)}${e.status === 'cofnięta' ? '<br><span class="mu">' + esc((e.undone_at ? dmy(String(e.undone_at).slice(0, 10)) : '') + (e.undone_by ? ', ' + e.undone_by : '') + (e.undo_note ? ': ' + e.undo_note : '')) + '</span>' : ''}</td><td class="np ra">${e.status === 'wykonana' ? mkBtn('exundo', 'Cofnij wymianę', 'g', {id: e.id}) : ''}</td></tr>`;
  }).join('')}</table></div>`;
}
const byDateDesc = (a, b) => String(b.date).localeCompare(String(a.date)) || byCr(b, a);
// podsumowanie ucznia z przyciskami (profil i okno historii)
function profMarks(sid, subj) {
  const subs = D.subjects.filter(s => mkOf(sid).some(x => x.subject_id === s.id)).sort((a, b) => a.name.localeCompare(b.name, 'pl'));
  const L = mkOf(sid).filter(x => !subj || x.subject_id === subj).sort(byDateDesc), E = (D.mark_exchanges || []).filter(e => e.student_id === sid && (!subj || e.subject_id === subj)).sort(byDateDesc);
  return mkSumHtml(sid)
    + (subs.length ? tb(['Przedmiot', 'Plusy', 'Minusy', 'NB do uzupełnienia', 'NP'], subs.map(s => [s.name, mkCount(sid, s.id, 'plus'), mkCount(sid, s.id, 'minus'), D.marks.filter(x => x.student_id === sid && x.subject_id === s.id && nbOpen(x) && x.status !== 'cofnięty').length, D.marks.filter(x => x.student_id === sid && x.subject_id === s.id && x.kind === 'NP' && x.status === 'aktywny').length])) : '')
    + '<h3>Wymiany plusów i minusów</h3>' + exRows(E, false) + '<h3>Historia oznaczeń</h3>' + mkRows(L, false);
}
// pasek w zakładce Oceny: oznaczenia widoczne w dzienniku ocen
function marksStrip() {
  const ids = new Set(D.students.filter(s => !Fl.c || s.class_id === Fl.c).map(s => s.id)), L = (D.marks || []).filter(x => ids.has(x.student_id) && x.status !== 'cofnięty');
  const p = L.filter(x => x.kind === 'plus' && x.status === 'aktywny').length, mi = L.filter(x => x.kind === 'minus' && x.status === 'aktywny').length, nb = L.filter(x => nbOpen(x)), np = L.filter(x => x.kind === 'NP' && okSem(x)).length, npo = L.filter(npOpen);
  return `<div class="mkstrip np"><b>Oznaczenia w dzienniku${Fl.c ? ' (klasa ' + esc(lbl('classes', Fl.c)) + ')' : ''}:</b> <span class="bd ok">plusy ${p}</span> <span class="bd er">minusy ${mi}</span> <span class="bd wa">NB do uzupełnienia ${nb.length}</span> <span class="bd in">NP ${np}</span>${npo.length ? ` <span class="bd wa">NP do nadrobienia ${npo.length}</span>` : ''}
   ${mkBtn('goto', 'Aktywność i oznaczenia', 'g', {})}${mkBtn('ex', 'Wymień plusy na ocenę', 'p', {k: 'plus'})}${mkBtn('add', '+ NB', 'g', {k: 'NB'})}${mkBtn('add', '+ NP', 'g', {k: 'NP'})}
   ${nb.length ? '<div class="w"><table>' + nb.sort(byDateDesc).slice(0, 8).map(x => `<tr><td><span class="bd wa">NB</span> ${esc(dmy(x.date))}</td><td>${esc(lbl('students', x.student_id))}</td><td>${esc(lbl('subjects', x.subject_id))}</td><td style="white-space:normal">${esc(x.description || '')}</td><td class="np ra">${mkBtn('nbres', 'Wpisz ocenę', 'p', {id: x.id})}</td></tr>`).join('') + '</table></div>' + (nb.length > 8 ? '<p class="mu">Pozostałe NB w zakładce „Aktywność i oznaczenia”.</p>' : '') : ''}${npoTable(npo)}</div>`;
}

/* ---------- Widok: zakładka „Aktywność i oznaczenia” ---------- */
function marksV(m) {
  if (!D.classes.length || !D.subjects.length) { m.innerHTML = '<div class="empty"><b>Najpierw dodaj klasę, uczniów i przedmioty</b></div>'; return; }
  if (!MKS.c || !D.classes.find(c => c.id === MKS.c)) MKS.c = D.classes[0].id;
  const subs = D.subjects.slice().sort((a, b) => a.name.localeCompare(b.name, 'pl'));
  if (!MKS.s || !subs.find(s => s.id === MKS.s)) MKS.s = subs[0].id;
  const st = D.students.filter(s => s.class_id === MKS.c).sort((a, b) => a.last_name.localeCompare(b.last_name, 'pl'));
  const ids = new Set(st.map(s => s.id)), P = st.reduce((t, s) => t + mkCount(s.id, MKS.s, 'plus'), 0), M = st.reduce((t, s) => t + mkCount(s.id, MKS.s, 'minus'), 0);
  const nbL = (D.marks || []).filter(x => ids.has(x.student_id) && nbOpen(x) && x.status !== 'cofnięty').sort(byDateDesc);
  const npN = (D.marks || []).filter(x => ids.has(x.student_id) && x.subject_id === MKS.s && x.kind === 'NP' && x.status === 'aktywny' && okSem(x)).length;
  const hist = (D.marks || []).filter(x => ids.has(x.student_id) && (MKS.all || x.subject_id === MKS.s)).sort(byDateDesc).slice(0, 150);
  const exh = (D.mark_exchanges || []).filter(e => ids.has(e.student_id) && (MKS.all || e.subject_id === MKS.s)).sort(byDateDesc);
  const tiles = [['Plusy (niewymienione)', P, 'klasa, wybrany przedmiot', ''], ['Minusy (niewymienione)', M, 'klasa, wybrany przedmiot', M ? 'er' : ''], ['NB do uzupełnienia', nbL.length, 'wszystkie przedmioty klasy', nbL.length ? 'wa' : ''], ['NP w okresie', npN, 'wybrany przedmiot', '']];
  m.innerHTML = `<div class="bar np"><div class="bl"><label class="inl">Klasa <select id="mkc">${D.classes.slice().sort((a, b) => a.name.localeCompare(b.name, 'pl')).map(c => `<option value="${c.id}"${c.id === MKS.c ? ' selected' : ''}>${esc(c.name)}</option>`).join('')}</select></label>
    <label class="inl">Przedmiot <select id="mks">${subs.map(s => `<option value="${s.id}"${s.id === MKS.s ? ' selected' : ''}>${esc(s.name)}</option>`).join('')}</select></label>
    <label class="inl">Przyznaje <input id="mkby" value="${esc(mkBy())}" maxlength="60" style="width:150px"></label></div>
   <div class="br">${mkBtn('ex', 'Wymień plusy na ocenę', 'p', {k: 'plus'})}${mkBtn('ex', 'Wymień minusy na ocenę 1', 'g', {k: 'minus'})}${mkBtn('add', 'Dodaj NB', 'g', {k: 'NB'})}${mkBtn('add', 'Dodaj NP', 'g', {k: 'NP'})}</div></div>
   <div class="fin np" style="background:var(--infs);border-color:var(--inf);color:var(--tx)">${ic('alert', 18)}<div>Wymiana jest <b>dobrowolna</b>: 3 plusy można wymienić na ocenę 5, 5 plusów na ocenę 6, a 3 minusy na ocenę 1. System niczego nie wymienia automatycznie. Plusy i minusy liczą się osobno i nie kompensują się.</div></div>
   <div class="stats s6">${tiles.map(c => `<div class="sc ${c[3]}"><div class="v">${c[1]}</div><div class="l">${c[0]}</div><div class="s">${c[2]}</div></div>`).join('')}</div>
   <h2>Uczniowie klasy ${esc(lbl('classes', MKS.c))}: ${esc(lbl('subjects', MKS.s))}</h2>
   ${st.length ? `<div class="w"><table><tr><th>Uczeń</th><th>Plusy</th><th>Minusy</th><th>NB do uzupełnienia</th><th>NP</th><th class="np">Szybkie akcje</th></tr>${st.map(s => {
     const p = mkCount(s.id, MKS.s, 'plus'), mi = mkCount(s.id, MKS.s, 'minus'), nb = mkOf(s.id).filter(x => x.subject_id === MKS.s && nbOpen(x) && x.status !== 'cofnięty').length, np = mkCount(s.id, MKS.s, 'NP');
     const hint = p >= 5 ? 'można wymienić na 6 (lub 3 na 5)' : p >= 3 ? 'można wymienić na 5 (lub zbierać do 5)' : '';
     return `<tr><td>${esc(s.last_name + ' ' + s.first_name)}</td><td><b>${p}</b>${hint ? '<br><span class="mu">' + hint + '</span>' : ''}</td><td><b>${mi}</b>${mi >= 3 ? '<br><span class="mu">można wymienić na 1</span>' : ''}</td><td>${nb || ''}</td><td>${np || ''}</td>
      <td class="np ra">${mkBtn('quick', '+ Plus', 'e', {k: 'plus', s: s.id})}${mkBtn('quick', '− Minus', 'e', {k: 'minus', s: s.id})}${mkBtn('add', 'NB', 'g', {k: 'NB', s: s.id})}${mkBtn('add', 'NP', 'g', {k: 'NP', s: s.id})}${p >= 3 ? mkBtn('ex', 'Wymień plusy', 'p', {k: 'plus', s: s.id}) : ''}${mi >= 3 ? mkBtn('ex', 'Wymień minusy', 'd', {k: 'minus', s: s.id}) : ''}${mkBtn('hist', 'Historia', 'g', {s: s.id})}</td></tr>`;
   }).join('')}</table></div>` : '<div class="em">Brak uczniów w tej klasie.</div>'}
   ${nbL.length ? '<h2>NB do uzupełnienia (nieobecność na sprawdzianie)</h2>' + mkRows(nbL, true) : ''}
   <h2>Historia wymian</h2>${exRows(exh, true)}
   <h2>Historia oznaczeń <label class="inl np" style="font-size:13px;font-weight:400"><input type="checkbox" id="mkall"${MKS.all ? ' checked' : ''}> wszystkie przedmioty</label></h2>${mkRows(hist, true)}`;
  $('#mkc').onchange = e => { MKS.c = e.target.value; marksV(m); };
  $('#mks').onchange = e => { MKS.s = e.target.value; marksV(m); };
  $('#mkby').onchange = e => { ls('mkby', e.target.value.trim()); };
  $('#mkall').onchange = e => { MKS.all = e.target.checked; marksV(m); };
}

/* ---------- Akcje ---------- */
document.addEventListener('click', e => {
  const b = e.target && e.target.closest && e.target.closest('[data-mk]');
  if (!b) return;
  e.preventDefault();
  const ov = b.closest('.ov'); if (ov) closeM(ov);
  mkAct(b.dataset);
});
async function mkQuick(kind, sid, subj, skipAbs) {
  if (!skipAbs && isAbsent(sid)) return absGuard([sid], kind === 'plus' ? 'plus' : 'minus', () => mkQuick(kind, sid, subj, true));
  const row = {student_id: sid, subject_id: subj, kind, date: today(), given_by: ($('#mkby') && $('#mkby').value.trim()) || mkBy(), description: null, status: 'aktywny'};
  const { error } = await sb.from('marks').insert(row);
  if (error) return msg('Nie udało się zapisać: ' + error.message + '. Czy uruchomiono schema_update_v14.sql?');
  await load('marks'); view();
  const n = mkCount(sid, subj, kind);
  toast((kind === 'plus' ? 'Plus' : 'Minus') + ' dla ' + lbl('students', sid) + ' (' + lbl('subjects', subj) + '). Razem: ' + n + '.' + (kind === 'plus' && n >= 3 ? ' Można wymienić na ocenę.' : kind === 'minus' && n >= 3 ? ' Można wymienić na ocenę 1.' : ''));
}
function mkAct(d) {
  const k = d.mk;
  if (k === 'quick') return mkQuick(d.k, d.s, MKS.s || (D.subjects[0] || {}).id);
  if (k === 'add') return markAddModal(d.k, {student_id: d.s});
  if (k === 'ex') return exchangeModal(d.k, d.s);
  if (k === 'exundo') return exchangeUndoModal(d.id);
  if (k === 'nbres') return nbResolveModal(d.id);
  if (k === 'nbre') return nbReopen(d.id);
  if (k === 'edit') return markEditModal(d.id);
  if (k === 'mudone') return markMakeup(d.id, true);
  if (k === 'muundo') return markMakeup(d.id, false);
  if (k === 'undo') return markUndo(d.id);
  if (k === 'restore') return markRestore(d.id);
  if (k === 'del') return markDelete(d.id);
  if (k === 'goto') { tab = 'marks'; Fl = flDefault(tab); view(); return; }
  if (k === 'hist') { const s = D.students.find(x => x.id === d.s); return modal('Historia oznaczeń: ' + esc(s ? s.last_name + ' ' + s.first_name : ''), '<span id="bl" hidden></span>' + profMarks(d.s, '') + '<div class="ma"><button type="button" class="p" id="cl">Zamknij</button></div>', null).querySelector('#cl').onclick = () => closeM(); }
}
const stOpts = sel => D.classes.slice().sort((a, b) => a.name.localeCompare(b.name, 'pl')).map(c => { const L = D.students.filter(s => s.class_id === c.id).sort((a, b) => a.last_name.localeCompare(b.last_name, 'pl')); return L.length ? `<optgroup label="${esc(c.name)}">${L.map(s => `<option value="${s.id}"${s.id === sel ? ' selected' : ''}>${esc(s.last_name + ' ' + s.first_name + absTag(s.id))}</option>`).join('')}</optgroup>` : ''; }).join('');
const subOpts = sel => D.subjects.slice().sort((a, b) => a.name.localeCompare(b.name, 'pl')).map(s => `<option value="${s.id}"${s.id === sel ? ' selected' : ''}>${esc(s.name)}</option>`).join('');
const catOpts = sel => D.grade_categories.map(c => `<option value="${c.id}"${c.id === sel ? ' selected' : ''}>${esc(c.name)} (waga ${c.weight})</option>`).join('');
const defCat = () => { const k = ls('mkcat'); return D.grade_categories.find(c => c.id === k) || D.grade_categories.find(c => /aktywn/i.test(c.name)) || D.grade_categories[0] || {}; };
function markAddModal(kind, pre) {
  pre = pre || {};
  if (!D.students.length || !D.subjects.length) return msg('Najpierw dodaj uczniów i przedmioty.');
  const nb = kind === 'NB';
  const o = modal('Dodaj: ' + MK_NAME[kind], `<form id="mf" class="mf"><label>Uczeń<select name="s" required><option value="">— wybierz —</option>${stOpts(pre.student_id)}</select></label>
   <label>Przedmiot<select name="j" required>${subOpts(pre.subject_id || MKS.s)}</select></label>
   <label>Data<input type="date" name="d" value="${today()}" required></label><label>Przyznaje<input name="by" value="${esc(mkBy())}"></label>
   <label class="full">${nb ? 'Jaka praca (np. sprawdzian z działu 3, kartkówka)' : kind === 'NP' ? 'Powód nieprzygotowania (np. brak zadania, brak materiałów)' : 'Za co (opcjonalnie)'}<textarea name="t" rows="2"${nb ? ' required' : ''}></textarea></label>
   ${nb ? `<label class="full">Oczekiwana kategoria oceny (opcjonalnie, ułatwia późniejsze uzupełnienie)<select name="c"><option value="">—</option>${catOpts('')}</select></label><p class="em full hint">NB nie jest oceną i nie obniża średniej. Po napisaniu zaległej pracy zastąpisz je oceną, a informacja o NB zostanie w historii.</p>` : kind === 'NP' ? '<p class="em full hint">NP nie jest oceną ani NB i nie obniża średniej. Wpisy NP są zapisywane w historii.</p>' : ''}
   ${nb || kind === 'NP' ? mkAskHtml(kind, 'mu') + '<label>Termin nadrobienia (opcjonalnie)<input type="date" name="mdue"></label>' : ''}
   <div class="ma"><button type="button" class="g" id="cx">Anuluj</button><button class="p">Zapisz</button></div></form>`);
  o.querySelector('#cx').onclick = () => closeM(o);
  if (!nb) absLive(o, o.querySelector('#mf'));
  o.querySelector('#mf').onsubmit = async e => {
    e.preventDefault();
    const f = e.target, by = f.by.value.trim();
    if (!nb && !f._absOk && isAbsent(f.s.value)) return absGuard([f.s.value], kind === 'plus' ? 'plus' : kind === 'minus' ? 'minus' : 'NP', () => absSubmit(f));
    ls('mkby', by);
    const row = {student_id: f.s.value, subject_id: f.j.value, kind, date: f.d.value, given_by: by || null, description: f.t.value.trim() || null, category_id: nb && f.c.value ? f.c.value : null, status: 'aktywny'};
    const mu = (nb || kind === 'NP') ? new FormData(f).get('mu') : null;
    if (mu !== null) { row.makeup = mu === '1'; if (row.makeup && f.mdue && f.mdue.value) row.makeup_due = f.mdue.value; }
    const { error, noCol } = await insMarks([row]);
    if (error) return msg('Nie udało się zapisać: ' + error.message + '. Czy uruchomiono schema_update_v14.sql?');
    closeM(o); await load('marks'); view(); toast('Zapisano: ' + kind + ' dla ' + lbl('students', f.s.value) + '.' + (row.makeup ? ' Uczeń musi to nadrobić.' : '') + (noCol ? ' Bez informacji o nadrobieniu: uruchom schema_update_v18.sql.' : ''));
  };
}
// dobrowolna wymiana plusów lub minusów na ocenę (atomowo w bazie)
function exchangeModal(kind, sid) {
  kind = kind || 'plus';
  if (!D.grade_categories.length) return msg('Najpierw dodaj kategorię ocen (zakładka Kategorie), bo wymiana wpisuje ocenę cząstkową z wagą.');
  const o = modal(kind === 'plus' ? 'Wymień plusy na ocenę' : 'Wymień minusy na ocenę 1', `<form id="xf" class="mf"><span id="bl" hidden></span>
   <label>Uczeń<select name="s" required><option value="">— wybierz —</option>${stOpts(sid)}</select></label><label>Przedmiot<select name="j" required>${subOpts(MKS.s)}</select></label>
   <div class="full" id="xo"></div>
   <label>Kategoria oceny (określa wagę)<select name="c">${catOpts(defCat().id)}</select></label><label>Data wymiany<input type="date" name="d" value="${today()}" required></label>
   <label>Wykonuje<input name="by" value="${esc(mkBy())}"></label><label>Uwaga (opcjonalnie)<input name="n"></label>
   <label class="ck full"><input type="checkbox" name="ok" required> Potwierdzam wymianę. Oznaczenia zostaną zużyte, a ocena wpisana do dziennika (do cofnięcia tylko przez „Cofnij wymianę”).</label>
   <div class="ma"><button type="button" class="g" id="cx">Anuluj</button><button class="p" id="xs">Wykonaj wymianę</button></div></form>`);
  const f = o.querySelector('#xf');
  const draw = () => {
    const n = f.s.value && f.j.value ? mkCount(f.s.value, f.j.value, kind) : 0, box = o.querySelector('#xo');
    box.innerHTML = f.s.value ? `<p>Zgromadzone ${kind === 'plus' ? 'plusy' : 'minusy'}: <b>${n}</b>. Wymiana jest dobrowolna: możesz też zbierać dalej.${kind === 'plus' ? ' (Plusy i minusy liczą się osobno.)' : ''}</p>` + EXCH[kind].map(([c, v], i) => `<label class="ck"><input type="radio" name="opt" value="${c}"${n >= c ? '' : ' disabled'}${n >= c && !EXCH[kind].some(([c2]) => c2 > c && n >= c2) ? ' checked' : ''}> <b>Wymień ${c} ${kind === 'plus' ? plN(c, 'plus', 'plusy', 'plusów') : 'minusy'} na ocenę ${v}</b>${n >= c ? ' <span class="mu">(zostanie ' + (n - c) + ')</span>' : ' <span class="mu">(brakuje ' + (c - n) + ')</span>'}</label>`).join('') : '<p class="mu">Wybierz ucznia i przedmiot.</p>';
    o.querySelector('#xs').disabled = !(f.s.value && EXCH[kind].some(([c]) => n >= c));
  };
  f.s.onchange = draw; f.j.onchange = draw; draw();
  absLive(o, f);
  o.querySelector('#cx').onclick = () => closeM(o);
  f.onsubmit = async e => {
    e.preventDefault();
    const opt = f.querySelector('input[name=opt]:checked');
    if (!opt) return msg('Wybierz, którą wymianę wykonać.');
    if (!f._absOk && isAbsent(f.s.value)) return absGuard([f.s.value], 'ocenę z wymiany', () => absSubmit(f));
    const c = +opt.value, cat = D.grade_categories.find(x => x.id === f.c.value);
    if (!cat) return msg('Wybierz kategorię oceny.');
    if (mkCount(f.s.value, f.j.value, kind) < c) return msg('Za mało oznaczeń do tej wymiany.');
    ls('mkcat', cat.id); ls('mkby', f.by.value.trim());
    const r = await mkRpc('mark_exchange', {p_student: f.s.value, p_subject: f.j.value, p_kind: kind, p_count: c, p_category: cat.id, p_weight: cat.weight, p_by: f.by.value.trim() || null, p_date: f.d.value, p_note: f.n.value.trim() || null});
    if (!r) return;
    closeM(o); await mkReload();
    toast('Wymieniono ' + c + ' na ocenę ' + r.value + '. Zostało: ' + mkCount(f.s.value, f.j.value, kind) + '.');
  };
}
function askNote(title, text, btn, cb) {
  const o = modal(title, `<form id="nf" class="mf"><p class="full">${esc(text)}</p><label class="full">Powód / uwaga (opcjonalnie)<textarea name="n" rows="2"></textarea></label><div class="ma"><button type="button" class="g" id="cx">Anuluj</button><button class="d">${esc(btn)}</button></div></form>`);
  o.querySelector('#cx').onclick = () => closeM(o);
  o.querySelector('#nf').onsubmit = async e => { e.preventDefault(); const n = e.target.n.value.trim(); closeM(o); await cb(n); };
}
function exchangeUndoModal(id) {
  const e = exById(id);
  if (!e || e.status !== 'wykonana') return msg('Ta wymiana została już cofnięta albo nie istnieje.');
  askNote('Cofnij wymianę', 'Cofnięcie wymiany (' + exLabel(e) + ') przywróci ' + e.used + ' wykorzystanych oznaczeń do puli ucznia i usunie ocenę wpisaną z tej wymiany. Wymiana zostanie w historii jako cofnięta. Operacja jest wykonywana w jednej transakcji.', 'Cofnij wymianę', async n => {
    const r = await mkRpc('mark_exchange_undo', {p_exchange: id, p_by: mkBy(), p_note: n || null});
    if (!r) return;
    await mkReload(); toast('Wymiana cofnięta. Przywrócono oznaczeń: ' + (r.restored || e.used) + '.');
  });
}
function nbResolveModal(id) {
  const x = D.marks.find(y => y.id === id);
  if (!x || !nbOpen(x)) return msg('Ten NB został już uzupełniony albo cofnięty.');
  const o = modal('Uzupełnij ocenę po NB', `<form id="rf" class="mf"><p class="full ap-t"><b>${esc(lbl('students', x.student_id))}</b>, ${esc(lbl('subjects', x.subject_id))}. NB z ${esc(dmy(x.date))}${x.description ? ': ' + esc(x.description) : ''}.</p>
   <label>Ocena z zaległej pracy<input name="v" required placeholder="np. 4, 3+, 5-"></label><label>Data oceny<input type="date" name="d" value="${today()}" required></label>
   <label class="full">Kategoria (waga)<select name="c" required>${catOpts(x.category_id || defCat().id)}</select></label><label class="full">Opis oceny<input name="t" value="${esc(x.description || '')}"></label>
   <p class="em full hint">Oznaczenie NB zostanie zachowane w historii jako uzupełnione, a ocena trafi do dziennika i do średniej.</p>
   <div class="ma"><button type="button" class="g" id="cx">Anuluj</button><button class="p">Wpisz ocenę</button></div></form>`);
  o.querySelector('#cx').onclick = () => closeM(o);
  o.querySelector('#rf').onsubmit = async e => {
    e.preventDefault();
    const f = e.target, v = f.v.value.trim(), cat = D.grade_categories.find(c => c.id === f.c.value);
    if (!f._absOk && isAbsent(x.student_id)) return absGuard([x.student_id], 'ocenę po NB', () => absSubmit(f));
    if (num(v) === null || num(v) < 1 || num(v) > 6.5) return msg('Podaj prawidłową ocenę (od 1 do 6, np. 4, 3+, 5-).');
    if (!cat) return msg('Wybierz kategorię oceny.');
    const r = await mkRpc('mark_nb_resolve', {p_mark: id, p_value: v, p_weight: cat.weight, p_category: cat.id, p_date: f.d.value, p_desc: f.t.value.trim() || null});
    if (!r) return;
    closeM(o); await mkReload(); toast('Wpisano ocenę ' + v + '. NB zostało zachowane w historii.');
  };
}
function nbReopen(id) {
  const x = D.marks.find(y => y.id === id);
  if (!x || x.kind !== 'NB' || x.status !== 'uzupełniony') return msg('Ten NB nie jest uzupełniony.');
  askNote('Cofnij uzupełnienie NB', 'Ocena wpisana po NB zostanie usunięta (jej kopia zostaje w historii NB), a oznaczenie NB wróci do stanu „do uzupełnienia”.', 'Cofnij uzupełnienie', async n => {
    const r = await mkRpc('mark_nb_reopen', {p_mark: id, p_by: mkBy(), p_note: n || null});
    if (!r) return;
    await mkReload(); toast('Uzupełnienie cofnięte. NB czeka na ocenę.');
  });
}
function markEditModal(id) {
  const x = D.marks.find(y => y.id === id);
  if (!x) return;
  const o = modal('Edytuj: ' + MK_NAME[x.kind], `<form id="ef" class="mf"><p class="full ap-t">${esc(lbl('students', x.student_id))}, ${esc(lbl('subjects', x.subject_id))}</p>
   <label>Data<input type="date" name="d" value="${esc(x.date)}" required></label><label>Przyznał<input name="by" value="${esc(x.given_by || '')}"></label>
   <label class="full">Opis<textarea name="t" rows="2">${esc(x.description || '')}</textarea></label>
   ${x.kind === 'NB' ? `<label class="full">Oczekiwana kategoria<select name="c"><option value="">—</option>${catOpts(x.category_id)}</select></label>` : ''}
   ${x.kind === 'NB' || x.kind === 'NP' ? `<label>Czy musi nadrobić<select name="mu"><option value=""${x.makeup == null ? ' selected' : ''}>nie określono</option><option value="1"${x.makeup === true ? ' selected' : ''}>Tak, musi nadrobić</option><option value="0"${x.makeup === false ? ' selected' : ''}>Nie musi</option></select></label><label>Termin nadrobienia<input type="date" name="mdue" value="${esc(x.makeup_due || '')}"></label>` : ''}
   <div class="ma"><button type="button" class="g" id="cx">Anuluj</button><button class="p">Zapisz</button></div></form>`);
  o.querySelector('#cx').onclick = () => closeM(o);
  o.querySelector('#ef').onsubmit = async e => {
    e.preventDefault();
    const f = e.target, p = {date: f.d.value, given_by: f.by.value.trim() || null, description: f.t.value.trim() || null};
    if (f.c) p.category_id = f.c.value || null;
    if (f.mu) { p.makeup = f.mu.value === '' ? null : f.mu.value === '1'; p.makeup_due = f.mdue.value || null; }
    await logH('marks', 'edycja', id, x);
    const { error } = await sb.from('marks').update(p).eq('id', id);
    if (error) return msg('Nie udało się zapisać: ' + error.message + (/makeup/i.test(error.message || '') ? '. Uruchom schema_update_v18.sql.' : ''));
    closeM(o); await Promise.all(['marks', 'history'].map(load)); view(); toast('Zapisano zmiany. Poprzednia wersja jest w „Historia i kosz”.');
  };
}
function markUndo(id) {
  const x = D.marks.find(y => y.id === id);
  if (!x || x.status !== 'aktywny') return msg(x && x.status === 'wymieniony' ? 'To oznaczenie jest wykorzystane w wymianie. Cofnij wymianę.' : 'Tego oznaczenia nie można cofnąć.');
  askNote('Cofnij oznaczenie', 'Oznaczenie (' + MK_NAME[x.kind] + ', ' + dmy(x.date) + ') zostanie wycofane z puli, ale zostanie w historii jako cofnięte.', 'Cofnij oznaczenie', async n => {
    const { error } = await sb.from('marks').update({status: 'cofnięty', undone_at: new Date().toISOString(), undone_by: mkBy(), undo_note: n || null}).eq('id', id).eq('status', 'aktywny');
    if (error) return msg('Nie udało się cofnąć: ' + error.message);
    await load('marks'); view(); toast('Oznaczenie cofnięte (zostaje w historii).');
  });
}
async function markRestore(id) {
  const x = D.marks.find(y => y.id === id);
  if (!x || x.status !== 'cofnięty') return;
  const { error } = await sb.from('marks').update({status: 'aktywny', undone_at: null, undone_by: null, undo_note: null}).eq('id', id).eq('status', 'cofnięty');
  if (error) return msg('Nie udało się przywrócić: ' + error.message);
  await load('marks'); view(); toast('Oznaczenie przywrócone.');
}
function markDelete(id) { const g = delGuard('marks', id); if (g) return msg(g); delRec('marks', id); }

/* =====================================================================
   SZYBSZE WPROWADZANIE DANYCH
   ===================================================================== */
let GN = [];   // nazwy grup w aktualnie rysowanej tabeli (zwijanie)
const flDefault = k => ({q: '', c: '', ...({lessons: {g: 'class_subject', s: 'date_asc'}, changes: {g: 'week', s: 'date'}}[k] || {})});

// numer kolejny tematu (osobno dla każdej pary klasa + przedmiot, tylko lekcje odbyte)
let SEQC = {src: null, map: {}};
function lessonSeq(r) {
  if (SEQC.src !== D.lessons) {
    SEQC = {src: D.lessons, map: {}};
    const g = {};
    D.lessons.filter(l => l.status === 'odbyta').forEach(l => (g[l.class_id + '|' + l.subject_id] ||= []).push(l));
    Object.values(g).forEach(a => { a.sort((x, y) => String(x.date).localeCompare(String(y.date)) || (x.lesson_no || 0) - (y.lesson_no || 0)); a.forEach((l, i) => { SEQC.map[l.id] = i + 1; }); });
  }
  return SEQC.map[r.id] || '';
}

// zapamiętywanie ostatnio użytych klas, przedmiotów i kategorii
const LASTK = {lessons: ['class_id', 'subject_id'], grades: ['subject_id', 'category_id'], timetable: ['class_id']};
const lastDef = key => { if (!LASTK[key]) return {}; try { return JSON.parse(ls('last:' + key) || '{}'); } catch (e) { return {}; } };
function rememberLast(key, o, ids, mk) {
  const ks = LASTK[key]; if (!ks) return;
  const v = {};
  ks.forEach(k => { if (k === mk) { const a = (ids || []).filter(Boolean); if (a.length) v[k] = a; } else if (o[k]) v[k] = o[k]; });
  ls('last:' + key, JSON.stringify(v));
}
// pola, które NIE są przenoszone do kolejnego wpisu po „Dodaj i następny”
const AGAIN_DROP = ['student_id', 'value', 'content', 'topic', 'title', 'text', 'last_name', 'first_name', 'name'];
// „Kopiuj”: nowy wpis na podstawie istniejącego
function copyRec(key, id) {
  const t = T[key].t || key, r = (D[t] || []).find(x => x.id === id);
  if (!r) return;
  const defs = {};
  T[key].f.forEach(([k]) => { if (r[k] !== undefined && r[k] !== null) defs[k] = r[k]; });
  openForm(key, null, defs);
}

// wiązanie zdarzeń w tabeli widoku: kopiowanie, zwijanie grup, plan tygodniowy
function bindDrawExtra() {
  bindTt2();
  document.querySelectorAll('#tb [data-cp]').forEach(b => b.onclick = () => copyRec(tab, b.dataset.cp));
  document.querySelectorAll('#tb tr.gh').forEach(tr => {
    const tg = () => {
      const i = tr.dataset.gh, n = GN[+i];
      if (COLL.has(n)) COLL.delete(n); else COLL.add(n);
      document.querySelectorAll('#tb tr[data-gi="' + i + '"]').forEach(x => { x.hidden = COLL.has(n); });
      const ar = tr.querySelector('.gar'); if (ar) ar.textContent = COLL.has(n) ? '▸' : '▾';
    };
    tr.onclick = tg;
    tr.onkeydown = e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); tg(); } };
  });
  if ($('#gx1')) $('#gx1').onclick = () => { COLL = new Set(GN); draw(); };
  if ($('#gx2')) $('#gx2').onclick = () => { COLL = new Set(); draw(); };
  document.querySelectorAll('#gr [data-tm]').forEach(b => b.onclick = () => { const pm = TW.mode; TW.mode = b.dataset.tm; ls('twmode', TW.mode); if (TW.mode === 'day' && pm === 'week' && monOf(TW.day) !== TW.mon) TW.day = TW.mon === monOf(today()) ? today() : TW.mon; if (TW.mode === 'week' && pm === 'day') TW.mon = monOf(TW.day); view(); });
  if ($('#tw-p')) $('#tw-p').onclick = () => { TW.mon = addDays(TW.mon, -7); view(); };
  if ($('#tw-n')) $('#tw-n').onclick = () => { TW.mon = addDays(TW.mon, 7); view(); };
  if ($('#tw-t')) $('#tw-t').onclick = () => { TW.mon = schoolMon(); view(); };
  if ($('#tw-d')) $('#tw-d').onchange = e => { if (e.target.value) { TW.mon = monOf(e.target.value); view(); } };
  if ($('#tw-c')) $('#tw-c').onclick = copyWeekModal;
  if ($('#tw-r')) $('#tw-r').onclick = resetWeek;
  document.querySelectorAll('#gr td[data-wn]').forEach(td => td.onclick = () => weekCell(+td.dataset.wd, +td.dataset.wn));
}

/* ---------- Szybkie odwołania i zastępstwa na okres (np. przerwa świąteczna) ---------- */
function quickChanges(pre) {
  pre = pre || {};
  if (!D.classes.length) return msg('Najpierw dodaj klasy i ułóż plan lekcji.');
  if (!D.timetable.length) return msg('Najpierw ułóż plan lekcji. Odwołania i zastępstwa są tworzone na jego podstawie.');
  const from = pre.from || today(), to = pre.to || from;
  const reasons = ['Święta Bożego Narodzenia', 'Przerwa wielkanocna', 'Ferie', 'Dzień wolny od zajęć', 'Wycieczka klasy', 'Choroba nauczyciela', 'Szkolenie / konferencja', 'Egzaminy', 'Wydarzenie szkolne'];
  const o = modal('Odwołania i zastępstwa na okres', `<form id="qcf" class="mf">
   <label class="full">Co zrobić<select name="mode"><option value="odwołana">Odwołaj lekcje</option><option value="zastępstwo">Zastępstwo (lekcje prowadzi ktoś inny)</option><option value="odbyta">Anuluj odwołania i zastępstwa (przywróć lekcje)</option></select></label>
   <label>Od<input type="date" name="from" value="${from}" required></label>
   <label>Do<input type="date" name="to" value="${to}" required></label>
   <div class="full pre-b np"><span class="mu">Szybki wybór okresu:</span><button type="button" class="g sm" data-pr="day">Dziś</button><button type="button" class="g sm" data-pr="week">Ten tydzień</button><button type="button" class="g sm" data-pr="nweek">Następny tydzień</button><button type="button" class="g sm" data-pr="xmas">Przerwa świąteczna 23–31.12</button><button type="button" class="g sm" data-pr="easter">Przerwa wielkanocna</button></div>
   <fieldset class="chk full"><legend>Klasy</legend><label class="ck"><input type="checkbox" id="qall" checked><b>Wszystkie klasy</b></label>${D.classes.slice().sort((a, b) => a.name.localeCompare(b.name, 'pl')).map(c => `<label class="ck"><input type="checkbox" name="qc" value="${c.id}" checked>${esc(c.name)}</label>`).join('')}</fieldset>
   <label>Tylko przedmiot<select name="subj"><option value="">Wszystkie przedmioty</option>${D.subjects.slice().sort((a, b) => a.name.localeCompare(b.name, 'pl')).map(s => `<option value="${s.id}">${esc(s.name)}</option>`).join('')}</select></label>
   <label>Lekcje od nr<input type="number" name="n1" min="1" placeholder="wszystkie"></label>
   <label>Lekcje do nr<input type="number" name="n2" min="1" placeholder="wszystkie"></label>
   <label class="full">Powód / notatka<input name="note" placeholder="np. Święta Bożego Narodzenia"></label>
   <div class="full pre-b np"><span class="mu">Powód:</span>${reasons.map((r, i) => `<button type="button" class="g sm" data-rs="${i}">${esc(r)}</button>`).join('')}</div>
   <label class="full" id="qsb">Nauczyciel zastępujący<input name="subst"></label>
   <p class="em full hint" id="qp"></p>
   <div class="ma"><button type="button" class="g" id="cx">Anuluj</button><button class="p">Zastosuj</button></div></form>`);
  const f = o.querySelector('#qcf');
  const cls = () => [...f.querySelectorAll('input[name=qc]:checked')].map(x => x.value);
  // zwraca lekcje, których dotyczy operacja
  const cands = () => {
    const a = f.from.value, b = f.to.value, mode = f.mode.value;
    if (!a || !b) return {items: [], err: 'Podaj daty „od” i „do”.'};
    if (b < a) return {items: [], err: 'Data „do” nie może być wcześniejsza niż „od”.'};
    if ((new Date(b) - new Date(a)) / 864e5 > 400) return {items: [], err: 'Okres może mieć najwyżej 400 dni.'};
    const cs = cls(), subj = f.subj.value, n1 = +f.n1.value || 0, n2 = +f.n2.value || 0, nrOk = n => (!n1 || n >= n1) && (!n2 || n <= n2);
    if (!cs.length) return {items: [], err: 'Zaznacz co najmniej jedną klasę.'};
    if (mode === 'odbyta') return {items: D.lessons.filter(l => l.status !== 'odbyta' && l.date >= a && l.date <= b && cs.includes(l.class_id) && (!subj || l.subject_id === subj) && nrOk(l.lesson_no || 0)).map(l => ({ex: l, date: l.date}))};
    const items = [];
    for (let ds = a; ds <= b; ds = addDays(ds, 1)) {
      const wd = wdOf(ds);
      if (wd === 0 || wd === 6) continue;
      planFor(ds).filter(r => r.weekday === wd && cs.includes(r.class_id) && (!subj || r.subject_id === subj) && nrOk(r.lesson_no)).forEach(r => items.push({date: ds, row: r, ex: D.lessons.find(l => l.date === ds && l.class_id === r.class_id && l.lesson_no === r.lesson_no && l.subject_id === r.subject_id)}));
    }
    return {items};
  };
  const pv = () => {
    const mode = f.mode.value, { items, err } = cands();
    o.querySelector('#qsb').hidden = mode !== 'zastępstwo';
    o.querySelectorAll('#qsb input').forEach(x => { x.disabled = mode !== 'zastępstwo'; });
    const p = o.querySelector('#qp');
    if (err) { p.textContent = err; return; }
    const days = new Set(items.map(i => i.date)).size;
    if (mode === 'odbyta') { const nt = items.filter(i => !i.ex.topic).length; p.textContent = 'Znaleziono odwołanych lub zastępstw: ' + items.length + ' (dni: ' + days + '). Wpisy bez tematu zostaną usunięte (' + nt + '), a z tematem wrócą jako „odbyta” (' + (items.length - nt) + ').'; }
    else { const nw = items.filter(i => !i.ex).length; p.textContent = 'Lekcji z planu w tym okresie: ' + items.length + ' (dni: ' + days + '). Nowych wpisów: ' + nw + ', do zaktualizowania: ' + (items.length - nw) + '. Operację można cofnąć opcją „Anuluj odwołania i zastępstwa”.'; }
  };
  f.addEventListener('input', pv); f.addEventListener('change', pv);
  o.querySelector('#qall').onchange = e => { f.querySelectorAll('input[name=qc]').forEach(x => { x.checked = e.target.checked; }); pv(); };
  f.querySelectorAll('input[name=qc]').forEach(x => x.addEventListener('change', () => { o.querySelector('#qall').checked = !f.querySelector('input[name=qc]:not(:checked)'); }));
  const setR = (a, b) => { f.from.value = a; f.to.value = b; pv(); };
  o.querySelectorAll('[data-pr]').forEach(b => b.onclick = () => {
    const k = b.dataset.pr, t0 = today(), y = new Date().getFullYear();
    if (k === 'day') setR(t0, t0);
    else if (k === 'week') setR(schoolMon(), addDays(schoolMon(), 4));
    else if (k === 'nweek') setR(addDays(schoolMon(), 7), addDays(schoolMon(), 11));
    else if (k === 'xmas') { const yy = new Date().getMonth() >= 6 ? y : y - 1; setR(yy + '-12-23', yy + '-12-31'); f.note.value = 'Święta Bożego Narodzenia'; pv(); }
    else { let e = easterDate(y); if (t0 > addDays(e, 7)) e = easterDate(y + 1); setR(addDays(e, -3), addDays(e, 2)); f.note.value = 'Przerwa wielkanocna'; pv(); }
  });
  o.querySelectorAll('[data-rs]').forEach(b => b.onclick = () => { f.note.value = reasons[+b.dataset.rs]; });
  pv();
  o.querySelector('#cx').onclick = () => closeM(o);
  f.onsubmit = async e => {
    e.preventDefault();
    const { items, err } = cands();
    if (err) return msg(err);
    if (!items.length) return msg('Nie znaleziono żadnych lekcji w tym okresie. Sprawdź plan lekcji, klasy i daty.');
    const mode = f.mode.value, go = async () => {
      let n = 0;
      if (mode === 'odbyta') {
        const del = items.filter(i => !i.ex.topic).map(i => i.ex.id), upd = items.filter(i => i.ex.topic).map(i => ({...clean(i.ex), status: 'odbyta', note: null, substitute: null}));
        for (let i = 0; i < del.length; i += 100) { const { error } = await sb.from('lessons').delete().in('id', del.slice(i, i + 100)); if (error) return msg('Nie udało się usunąć wpisów: ' + error.message); }
        for (let i = 0; i < upd.length; i += 300) { const { error } = await sb.from('lessons').upsert(upd.slice(i, i + 300), {onConflict: 'id'}); if (error) return msg('Nie udało się przywrócić lekcji: ' + error.message); }
        n = items.length;
      } else {
        const note = f.note.value.trim() || null, sub = mode === 'zastępstwo' ? (f.subst.value.trim() || null) : null, ins = [], upd = [];
        items.forEach(i => {
          if (i.ex) { if (i.ex.status === mode && (i.ex.note || null) === note && (i.ex.substitute || null) === sub) return; upd.push({...clean(i.ex), status: mode, note, substitute: sub}); }
          else ins.push({class_id: i.row.class_id, subject_id: i.row.subject_id, date: i.date, lesson_no: i.row.lesson_no, status: mode, note, substitute: sub});
        });
        for (let i = 0; i < ins.length; i += 300) { const { error } = await sb.from('lessons').insert(ins.slice(i, i + 300)); if (error) return msg('Nie udało się zapisać: ' + error.message); }
        for (let i = 0; i < upd.length; i += 300) { const { error } = await sb.from('lessons').upsert(upd.slice(i, i + 300), {onConflict: 'id'}); if (error) return msg('Nie udało się zaktualizować: ' + error.message); }
        n = ins.length + upd.length;
      }
      closeM(o); await load('lessons'); view();
      toast((mode === 'odbyta' ? 'Przywrócono lekcji: ' : mode === 'odwołana' ? 'Odwołano lekcji: ' : 'Zastępstw: ') + n + '.');
    };
    if (mode === 'odbyta' || items.length >= 40) ask((mode === 'odbyta' ? 'Przywrócić' : 'Zapisać') + ' lekcji: ' + items.length + '?', go, 'Tak, zapisz'); else await go();
  };
}

/* ---------- Tematy lekcji wpisywane na podstawie planu (jednego dnia) ---------- */
function topicsFromPlan(pre) {
  if (!D.timetable.length) return msg('Najpierw ułóż plan lekcji (zakładka „Plan lekcji”).');
  const o = modal('Tematy lekcji z planu', `<form id="tpf" class="mf"><label>Data<input type="date" name="d" value="${pre || today()}" required></label>
   <label>Klasa<select name="c"><option value="">Wszystkie klasy</option>${D.classes.map(c => `<option value="${c.id}">${esc(c.name)}</option>`).join('')}</select></label>
   <div class="w full" id="bl"></div><p class="em full hint" id="tph"></p>
   <div class="ma"><button type="button" class="g" id="cx">Anuluj</button><button class="p">Zapisz tematy</button></div></form>`);
  const f = o.querySelector('#tpf');
  let rows = [];
  const prevTopic = (r, ds) => { const p = D.lessons.filter(l => l.class_id === r.class_id && l.subject_id === r.subject_id && l.date < ds && l.topic).sort((a, b) => b.date.localeCompare(a.date))[0]; return p ? p.topic : ''; };
  const list = () => {
    const ds = f.d.value;
    if (!ds) return;
    const wd = wdOf(ds);
    rows = planFor(ds).filter(r => r.weekday === wd && !replacedBy(ds, r) && (!f.c.value || r.class_id === f.c.value)).sort((a, b) => a.lesson_no - b.lesson_no || lbl('classes', a.class_id).localeCompare(lbl('classes', b.class_id), 'pl'));
    o.querySelector('#bl').innerHTML = rows.length ? `<table><tr><th>Nr</th><th>Klasa</th><th>Przedmiot</th><th>Temat</th><th>Status</th><th>Powód / zastępca</th></tr>${rows.map((r, i) => {
      const ex = lessonOf(ds, r), pt = prevTopic(r, ds);
      return `<tr data-i="${i}"><td>${r.lesson_no}</td><td>${esc(lbl('classes', r.class_id))}</td><td>${esc(lbl('subjects', r.subject_id))}</td><td><input class="ti" value="${esc(ex ? ex.topic || '' : '')}" placeholder="${esc(pt ? 'poprzednio: ' + cut(pt, 60) : 'temat lekcji')}"></td><td><select class="ts">${LS.map(s => `<option${s === (ex ? ex.status : 'odbyta') ? ' selected' : ''}>${s}</option>`).join('')}</select></td><td><input class="tn" value="${esc(ex ? (ex.status === 'zastępstwo' ? ex.substitute || '' : ex.note || '') : '')}"></td></tr>`;
    }).join('')}</table>` : '<div class="em">Brak lekcji w planie na ten dzień (' + WDN[wd] + ').</div>';
    o.querySelector('#tph').textContent = rows.length ? 'Wpisz tematy. Puste wiersze ze statusem „odbyta” są pomijane, a istniejące wpisy zostaną zaktualizowane. Plan: ' + (ownWeek(monOf(ds)) ? 'własny plan tygodnia.' : 'plan domyślny.') : 'Sprawdź plan lekcji tego tygodnia.';
  };
  f.d.onchange = list; f.c.onchange = list; list();
  o.querySelector('#cx').onclick = () => closeM(o);
  f.onsubmit = async e => {
    e.preventDefault();
    const ds = f.d.value, ins = [], upd = [];
    o.querySelectorAll('#bl tr[data-i]').forEach(tr => {
      const r = rows[+tr.dataset.i], ex = lessonOf(ds, r), topic = tr.querySelector('.ti').value.trim(), st = tr.querySelector('.ts').value, extra = tr.querySelector('.tn').value.trim();
      if (!ex && !topic && st === 'odbyta' && !extra) return;
      const p = {class_id: r.class_id, subject_id: r.subject_id, date: ds, lesson_no: r.lesson_no, topic: topic || null, status: st, note: st === 'zastępstwo' ? (ex ? ex.note : null) : (extra || null), substitute: st === 'zastępstwo' ? (extra || null) : null};
      if (ex) upd.push({...clean(ex), ...p}); else ins.push(p);
    });
    if (!ins.length && !upd.length) return msg('Nie wpisano żadnych tematów.');
    if (ins.length) { const { error } = await sb.from('lessons').insert(ins); if (error) return msg('Nie udało się zapisać: ' + error.message); }
    if (upd.length) { const { error } = await sb.from('lessons').upsert(upd, {onConflict: 'id'}); if (error) return msg('Nie udało się zaktualizować: ' + error.message); }
    closeM(o); await load('lessons'); view(); toast('Zapisano lekcji: ' + (ins.length + upd.length) + '.');
  };
}

/* ---------- Szybkie dodawanie (przycisk „Dodaj” u góry, skrót Alt+N) ---------- */
function quickAdd() {
  if (!unlocked) return;
  const items = [
    ['grades', 'Ocena', () => openForm('grades')], ['grades', 'Oceny seryjnie', bulk], ['attendance', 'Frekwencja klasy', bulkAtt], ['attendance', 'Usprawiedliw masowo', () => massExcuse()],
    ['lessons', 'Temat lekcji', () => openForm('lessons')], ['timetable', 'Tematy z planu', () => topicsFromPlan()], ['changes', 'Odwołania / zastępstwa na okres', () => quickChanges()],
    ['notes', 'Uwaga / pochwała', () => openForm('notes')], ['discipline', 'Upomnienie / nagana', () => openForm('discipline')], ['penalties', 'Kary administracyjne', () => penaltyForm()], ['rewards', 'Nagroda', () => openForm('rewards')], ['documents', 'Dokument', () => docNew()],
    ['court', 'Pismo odwoławcze do Sądu', () => pismoForm()], ['events', 'Termin / wydarzenie', () => openForm('events')], ['students', 'Uczeń', () => openForm('students')]];
  const o = modal('Szybkie dodawanie', `<div class="qg">${items.map(([i, t], k) => `<button type="button" class="qb" data-q="${k}">${ic(i, 22)}<span>${esc(t)}</span></button>`).join('')}</div><p class="mu hint">Skrót klawiszowy: Alt+N</p>`);
  o.querySelectorAll('[data-q]').forEach(b => b.onclick = () => { closeM(o); items[+b.dataset.q][2](); });
}
document.addEventListener('keydown', e => {
  if (e.altKey && !e.ctrlKey && !e.metaKey && e.code === 'KeyN' && unlocked && !document.querySelector('.ov')) { e.preventDefault(); quickAdd(); }
});

/* =====================================================================
   v1.09.00 – DOKUMENTY: statut, zarządzenia dyrektora i inne prawo wewnętrzne wraz z nowelizacjami.
   Każdy dokument ma wersje (tekst pierwotny i kolejne nowelizacje). Wersja ma pełny tekst i/lub plik (PDF, Word itp.).
   Zmiany między wersjami są pokazywane jako porównanie (dodane, usunięte i zmienione akapity).
   Tabele: documents, document_versions, doc_files (schema_update_v16.sql). Pliki są trzymane w bazie (doc_files), bez Storage.
   ===================================================================== */
const DOC_KINDS = ['statut szkoły', 'rozporządzenie dyrektora szkoły', 'regulamin', 'zarządzenie dyrektora', 'uchwała rady pedagogicznej', 'procedura / instrukcja', 'inne prawo wewnętrzne'];
const DOC_ISSUERS = ['Dyrektor szkoły', 'Rada Pedagogiczna', 'Rada Rodziców', 'Samorząd Uczniowski', 'Organ prowadzący', 'Inny organ'];
const DV_ST = ['projekt', 'przyjęta', 'uchylona'];
const DOC_MAX = 4 * 1024 * 1024;   // limit pliku (4 MB)
const DOC_HEAD = /^(§\s*\d+[a-zA-Z]*\.?|Art\.\s*\d+[a-zA-Z]*\.?|Rozdział\s+[IVXLC\d]+\.?|Dział\s+[IVXLC\d]+\.?)/i;
let DOCS = {id: '', ver: '', a: '', b: '', q: '', dq: '', full: false, ln: '', addr: false};
['documents', 'document_versions'].forEach(t => { if (!TABLES.includes(t)) TABLES.push(t); if (!BK.includes(t)) BK.push(t); });
DEP.documents = [['document_versions', 'document_id']];
Object.entries({'obowiązuje': 'ok', 'zapowiedziana': 'wa', 'historyczna': 'mu', 'projekt': 'in', 'uchylona': 'er'}).forEach(([k, v]) => { if (!(k in BDM)) BDM[k] = v; });
ICONS.documents = 'M6 2h9l5 5v15H6zM14 2v6h6M9 13h6M9 17h6';
GROUPS.splice(GROUPS.findIndex(g => g[0] === 'Sąd Szkolny') + 1, 0, ['Dokumenty', ['documents']]);
PT.documents = ['Dokumenty', 'Statut szkoły, zarządzenia dyrektora i inne prawo wewnętrzne wraz z nowelizacjami: pełne wersje tekstu, pliki, historia zmian i porównania. Wymaga schema_update_v16.sql'];
OPT.push('number', 'legal_basis');
T.documents = {l: 'Dokumenty', asc: 1, s: ['title'], f: [['kind', 'Rodzaj', 'sel:' + DOC_KINDS, 'statut szkoły'], ['title', 'Tytuł', 'text'], ['number', 'Numer / sygnatura (np. Zarządzenie nr 3/2026)', 'text'], ['issuer', 'Organ wydający', 'sel:' + DOC_ISSUERS, 'Dyrektor szkoły'], ['note', 'Uwagi', 'area']]};
T.document_versions = {l: 'Wersje dokumentów', asc: 1, s: ['version_no'], f: [['document_id', 'Dokument', 'ref:documents'], ['version_no', 'Wersja', 'number'], ['change_title', 'Tytuł zmiany', 'text'], ['status', 'Status', 'sel:' + DV_ST], ['adopted_date', 'Data przyjęcia', 'odate'], ['effective_date', 'Wchodzi w życie', 'odate']]};
// opcjonalna podstawa prawna przy karach i wpisach dyscyplinarnych (nie jest wymagana)
T.penalties.f.push(['legal_basis', 'Podstawa prawna (opcjonalnie, z modułu Dokumenty)', 'text']);
T.discipline.f.push(['legal_basis', 'Podstawa prawna (opcjonalnie, z modułu Dokumenty)', 'text']);

/* ---------- Wersje i stan dokumentu ---------- */
const docVers = id => (D.document_versions || []).filter(v => v.document_id === id).sort((a, b) => a.version_no - b.version_no);
function docCurrent(doc) {
  const vs = docVers(doc.id), nd = vs.filter(v => v.status !== 'projekt');
  if (nd.length && nd[nd.length - 1].status === 'uchylona') return null;   // ostatnia decyzja: uchylenie
  return vs.filter(v => v.status === 'przyjęta' && (!v.effective_date || v.effective_date <= today())).pop() || null;
}
function docState(doc, v) {
  if (v.status === 'projekt') return 'projekt';
  if (v.status === 'uchylona') return 'uchylona';
  if (v.effective_date && v.effective_date > today()) return 'zapowiedziana';
  const cur = docCurrent(doc);
  return cur && cur.id === v.id ? 'obowiązuje' : 'historyczna';
}
const docBadge = s => `<span class="bd ${BDM[s] || 'in'}">${esc(s)}</span>`;
const docVLabel = (doc, v) => { const i = docVers(doc.id).findIndex(x => x.id === v.id); return (i <= 0 ? 'Tekst pierwotny' : 'Nowelizacja nr ' + i) + (v.change_title ? ' – ' + v.change_title : ''); };
const docTitle = doc => doc.title + (doc.number ? ' (' + doc.number + ')' : '');

/* ---------- Tekst: akapity, nagłówki, spis treści, wyróżnianie szukanej frazy ---------- */
function docRender(text, q) {
  const qq = (q || '').trim(), re = qq.length >= 2 ? new RegExp('(' + qq.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + ')', 'gi') : null;
  const hl = s => re ? s.split(re).map((p, i) => i % 2 ? '<mark>' + esc(p) + '</mark>' : esc(p)).join('') : esc(s);
  const P = docParse(text); let hn = 0;
  return (text || '').split('\n').map((l, i) => { const t = l.trim(); if (!t) return ''; const x = P[i]; return DOC_HEAD.test(t) ? `<h3 class="dh" id="dh-${hn++}" data-ln="${i}" data-c="${esc(x.c)}">${hl(t)}</h3>` : `<p class="d${x.lvl}" data-ln="${i}" data-c="${esc(x.c)}">${hl(l)}</p>`; }).join('');
}
const docHeads = text => (text || '').split('\n').map(l => l.trim()).filter(t => t && DOC_HEAD.test(t));

/* ---------- Porównanie wersji (różnice akapit po akapicie, a w zmienionych akapitach słowo po słowie) ---------- */
function dfSeq(a, b) {
  let s = 0; while (s < a.length && s < b.length && a[s] === b[s]) s++;
  let ea = a.length, eb = b.length; while (ea > s && eb > s && a[ea - 1] === b[eb - 1]) { ea--; eb--; }
  const A = a.slice(s, ea), B = b.slice(s, eb), n = A.length, m = B.length, ops = [];
  for (let i = 0; i < s; i++) ops.push({t: '=', a: a[i]});
  if (n * m > 4e6) { A.forEach(x => ops.push({t: '-', a: x})); B.forEach(x => ops.push({t: '+', b: x})); }
  else {
    const w = m + 1, L = new Uint16Array((n + 1) * w);
    for (let i = n - 1; i >= 0; i--) for (let j = m - 1; j >= 0; j--) L[i * w + j] = A[i] === B[j] ? L[(i + 1) * w + j + 1] + 1 : Math.max(L[(i + 1) * w + j], L[i * w + j + 1]);
    let i = 0, j = 0;
    while (i < n && j < m) { if (A[i] === B[j]) { ops.push({t: '=', a: A[i]}); i++; j++; } else if (L[(i + 1) * w + j] >= L[i * w + j + 1]) ops.push({t: '-', a: A[i++]}); else ops.push({t: '+', b: B[j++]}); }
    while (i < n) ops.push({t: '-', a: A[i++]});
    while (j < m) ops.push({t: '+', b: B[j++]});
  }
  for (let i = ea; i < a.length; i++) ops.push({t: '=', a: a[i]});
  return ops;
}
// zmieniony akapit: zwraca HTML z <del>/<ins> albo null, gdy akapity są zbyt różne, by pokazać je jako jedną zmianę
function dfWords(x, y) {
  if (!x.trim() || !y.trim()) return null;
  const ta = x.split(/(\s+)/).filter(t => t !== ''), tb2 = y.split(/(\s+)/).filter(t => t !== '');
  if (ta.length * tb2.length > 250000) return null;
  const ops = dfSeq(ta, tb2), same = ops.filter(o => o.t === '=' && o.a.trim()).length, tot = Math.max(ta.filter(t => t.trim()).length, tb2.filter(t => t.trim()).length);
  if (!tot || same / tot < 0.35) return null;
  let out = '', cur = '', buf = '';
  const flush = () => { if (buf) out += cur === '=' ? esc(buf) : `<${cur === '-' ? 'del' : 'ins'}>${esc(buf)}</${cur === '-' ? 'del' : 'ins'}>`; buf = ''; };
  ops.forEach(o => { if (o.t !== cur) { flush(); cur = o.t; } buf += o.t === '+' ? o.b : o.a; });
  flush();
  return out;
}
function docDiffHtml(aT, bT, full) {
  const ops = dfSeq((aT || '').split('\n'), (bT || '').split('\n')), items = [];
  let i = 0;
  while (i < ops.length) {
    if (ops[i].t === '=') { items.push({k: 'same', x: ops[i].a}); i++; continue; }
    const del = [], add = [];
    while (i < ops.length && ops[i].t !== '=') { if (ops[i].t === '-') del.push(ops[i].a); else add.push(ops[i].b); i++; }
    let di = 0, ai = 0;
    while (di < del.length && ai < add.length) { const h = dfWords(del[di], add[ai]); if (h !== null) { items.push({k: 'mod', h}); di++; ai++; } else items.push({k: 'del', x: del[di++]}); }
    while (di < del.length) items.push({k: 'del', x: del[di++]});
    while (ai < add.length) items.push({k: 'add', x: add[ai++]});
  }
  const cnt = k => items.filter(x => x.k === k).length, chg = items.map(x => x.k !== 'same');
  if (!chg.some(Boolean)) return '<div class="f"><span>Teksty są identyczne, brak zmian.</span></div>';
  let html = `<div class="f"><span>Dodano akapitów: <b>${cnt('add')}</b> · usunięto: <b>${cnt('del')}</b> · zmieniono: <b>${cnt('mod')}</b></span></div><div class="dtext dfv">`, hid = 0;
  const gap = () => { if (hid) html += `<div class="dgap">… niezmienione akapity: ${hid} …</div>`; hid = 0; };
  items.forEach((x, idx) => {
    const vis = full || chg[idx] || chg.slice(Math.max(0, idx - 2), idx + 3).some(Boolean);
    if (!vis) { if (x.x && x.x.trim()) hid++; return; }
    gap();
    if (x.k === 'same') html += x.x.trim() ? `<p class="dl">${esc(x.x)}</p>` : '';
    else if (x.k === 'del') html += `<p class="dl del">− ${esc(x.x)}</p>`;
    else if (x.k === 'add') html += `<p class="dl add">+ ${esc(x.x)}</p>`;
    else html += `<p class="dl mod">${x.h}</p>`;
  });
  gap();
  return html + '</div>';
}

/* ---------- Pliki ---------- */
const readB64 = file => new Promise((res, rej) => { const r = new FileReader(); r.onload = () => res(String(r.result).split(',')[1] || ''); r.onerror = () => rej(r.error); r.readAsDataURL(file); });
async function docFileSave(file) {
  const data = await readB64(file);
  const { data: r, error } = await sb.from('doc_files').insert({name: file.name, mime: file.type || 'application/octet-stream', size: file.size, data}).select('id').single();
  return error ? {err: error.message} : {id: r.id};
}
async function docFileGet(id) {
  const { data, error } = await sb.from('doc_files').select('name,mime,data').eq('id', id).single();
  if (error || !data) { msg('Nie udało się pobrać pliku: ' + (error ? error.message : 'brak pliku')); return null; }
  return data;
}
async function docFileOpen(id, open) {
  const f = await docFileGet(id); if (!f) return;
  const bin = atob(f.data), u = new Uint8Array(bin.length); for (let i = 0; i < bin.length; i++) u[i] = bin.charCodeAt(i);
  const url = URL.createObjectURL(new Blob([u], {type: f.mime || 'application/octet-stream'}));
  if (open) window.open(url, '_blank'); else { const a = document.createElement('a'); a.href = url; a.download = f.name; a.click(); }
  setTimeout(() => URL.revokeObjectURL(url), 60000);
}

/* ---------- Podstawa prawna przy karach (opcjonalna): podpowiedzi z paragrafów obowiązujących dokumentów ---------- */
function docBasisOptions() {
  const out = [];
  (D.documents || []).forEach(doc => {
    const c = docCurrent(doc); if (!c || !c.content) return;
    out.push(doc.title);
    docParse(c.content).forEach(x => { if (x.c && x.p.ust && out.length < 4000) out.push(doc.title + ', ' + x.c); });
    docHeads(c.content).forEach(h => { const m = h.match(DOC_HEAD); if (m && /^(§|Art)/i.test(m[1])) out.push(doc.title + ', ' + m[1].replace(/\s+/g, ' ').replace(/\.$/, '')); });
  });
  return [...new Set(out)];
}
function docBasisAttach(f) {
  if (!f || !f.querySelector('[name=legal_basis]')) return;
  const old = document.getElementById('dlbasis'); if (old) old.remove();
  const dlist = document.createElement('datalist'); dlist.id = 'dlbasis';
  dlist.innerHTML = docBasisOptions().map(x => `<option value="${esc(x)}">`).join('');
  f.appendChild(dlist);
  f.querySelectorAll('input[name=legal_basis]').forEach(i => i.setAttribute('list', 'dlbasis'));
}

/* ---------- Formularze: nowy dokument, wersja / nowelizacja ---------- */
function docVerFields(v, first, er) {
  return `<label>Tytuł zmiany (opcjonalnie)<input name="change_title" value="${esc(v.change_title || '')}" placeholder="np. Nowelizacja z 1.09.2026"></label>
  <label>Status wersji<select name="status">${DV_ST.map(s => `<option${s === v.status ? ' selected' : ''}>${s}</option>`).join('')}</select></label>
  <label>Data przyjęcia / podpisania<input type="date" name="adopted_date" value="${esc(v.adopted_date || '')}"></label>
  <label>Wchodzi w życie<input type="date" name="effective_date" value="${esc(v.effective_date || '')}"></label>
  <label class="full">Podstawa i opis zmian ${first ? '(opcjonalnie)' : '(wymagane)'}<textarea name="change_note" rows="3" placeholder="np. Zarządzenie Dyrektora nr 7/2026 z dnia 1.09.2026: zmiana § 12 ust. 2">${esc(v.change_note || '')}</textarea></label>
  <label class="full">Pełny tekst. Każdy akapit w osobnej linii, w układzie: paragraf „§ 1.”, ustęp „1.”, punkt „1)”, podpunkt „a)” (także „Art. 1.” i „Rozdział I”)<textarea name="content" rows="16" class="dtx">${esc(v.content || '')}</textarea></label>
  <label class="full">Plik (PDF, Word itp., do 4 MB)<input type="file" name="file" accept=".pdf,.doc,.docx,.odt,.rtf,.txt,.png,.jpg,.jpeg"></label>
  ${er && er.file_id ? `<label class="ck full"><input type="checkbox" name="rmfile"> Usuń dołączony plik „${esc(er.file_name || '')}”</label>` : ''}`;
}
// odczyt i sprawdzenie pól wersji; zwraca {err} albo {row, file, rm}
function docReadVer(f, ctx) {
  const E = f.elements, content = E.content.value.replace(/\r\n/g, '\n').replace(/\s+$/, ''), st = E.status.value, ad = E.adopted_date.value || null, ef = E.effective_date.value || null, note = E.change_note.value.trim();
  const file = E.file.files[0] || null, rm = !!(E.rmfile && E.rmfile.checked), keep = !!(ctx.er && ctx.er.file_id && !rm);
  if (!content && !file && !keep) return {err: 'Wpisz tekst dokumentu albo dołącz plik.'};
  if (!ctx.first && !ctx.er && !note) return {err: 'Opisz podstawę i zakres zmian (np. numer zarządzenia, zmieniane paragrafy).'};
  if (st === 'przyjęta' && (!ad || !ef)) return {err: 'Wersja przyjęta musi mieć datę przyjęcia i datę wejścia w życie.'};
  if (ad && ef && ef < ad) return {err: 'Data wejścia w życie nie może być wcześniejsza niż data przyjęcia.'};
  if (file && file.size > DOC_MAX) return {err: 'Plik jest za duży (limit 4 MB).'};
  if (ctx.cmpBase && !ctx.er && content && content === (ctx.cmpBase.content || '') && !file) return {err: 'Tekst jest taki sam jak w poprzedniej wersji. Nowelizacja musi coś zmieniać (tekst albo plik).'};
  return {row: {change_title: E.change_title.value.trim() || null, status: st, adopted_date: ad, effective_date: ef, change_note: note || null, content: content || null}, file, rm};
}
function docNew() {
  const o = modal('Nowy dokument', `<form id="dnf" class="mf">
    <p class="mtxt full">Dodajesz dokument razem z jego pierwszą wersją (tekstem pierwotnym). Późniejsze zmiany dodasz przyciskiem „Nowelizacja”.</p>
    <label>Rodzaj<select name="kind">${DOC_KINDS.map(k => `<option>${esc(k)}</option>`).join('')}</select></label>
    <label>Organ wydający<select name="issuer">${DOC_ISSUERS.map(k => `<option>${esc(k)}</option>`).join('')}</select></label>
    <label class="full">Tytuł<input name="title" required placeholder="np. Statut Szkoły Podstawowej nr 1"></label>
    <label class="full">Numer / sygnatura (opcjonalnie)<input name="number" placeholder="np. Zarządzenie nr 3/2026"></label>
    ${docVerFields({status: 'przyjęta', adopted_date: today(), effective_date: today()}, true, null)}
    <div class="ma"><button type="button" class="g" id="cx">Anuluj</button><button class="p">Dodaj dokument</button></div></form>`);
  o.querySelector('#cx').onclick = () => closeM(o);
  o.querySelector('#dnf').onsubmit = async e => {
    e.preventDefault();
    const f = e.target, E = f.elements, title = E.title.value.trim();
    if (!title) return msg('Podaj tytuł dokumentu.');
    const p = docReadVer(f, {first: true}); if (p.err) return msg(p.err);
    const { data: d, error } = await sb.from('documents').insert({kind: E.kind.value, title, number: E.number.value.trim() || null, issuer: E.issuer.value}).select('id').single();
    if (error) return msg('Nie udało się zapisać dokumentu: ' + error.message + '. Czy uruchomiono schema_update_v16.sql?');
    let fid = null;
    if (p.file) {
      const r = await docFileSave(p.file);
      if (r.err) { await sb.from('documents').delete().eq('id', d.id); return msg('Nie udało się zapisać pliku: ' + r.err); }
      fid = r.id; p.row.file_id = fid; p.row.file_name = p.file.name;
    }
    const { error: e2 } = await sb.from('document_versions').insert({...p.row, document_id: d.id, version_no: 1});
    if (e2) { if (fid) await sb.from('doc_files').delete().eq('id', fid); await sb.from('documents').delete().eq('id', d.id); return msg('Nie udało się zapisać wersji: ' + e2.message); }
    closeM(o);
    await Promise.all([load('documents'), load('document_versions')]);
    DOCS = {...DOCS, id: d.id, ver: '', a: '', b: ''}; view(); toast('Dodano dokument: ' + title + '.');
  };
}
function docVerForm(docId, verId, baseId) {
  const doc = D.documents.find(d => d.id === docId); if (!doc) return;
  const vs = docVers(docId), er = verId ? vs.find(v => v.id === verId) : null;
  const base = er ? null : (baseId ? vs.find(v => v.id === baseId) : (docCurrent(doc) || vs[vs.length - 1] || null));
  const first = !er && !vs.length, cmpBase = er ? vs[vs.indexOf(er) - 1] || null : base;
  const v = er || {status: 'projekt', content: base ? base.content : '', change_title: '', change_note: ''};
  const o = modal(er ? 'Edycja wersji dokumentu' : first ? 'Pierwsza wersja dokumentu' : 'Nowelizacja dokumentu', `<form id="dvf" class="mf">
    <p class="mtxt full"><b>${esc(docTitle(doc))}</b>. ${er ? 'Edytujesz: ' + esc(docVLabel(doc, er)) + '.' : base ? 'Pole tekstu zawiera kopię wersji „' + esc(docVLabel(doc, base)) + '”. Wprowadź w niej zmiany, a system pokaże, co się zmieniło.' : 'Wpisz tekst pierwotny.'}</p>
    ${docVerFields(v, first, er)}
    <div class="full np"><button type="button" class="g sm" id="dvp"${cmpBase ? '' : ' hidden'}>Podgląd zmian względem poprzedniej wersji</button></div>
    <div class="full dprev" id="dvpv" hidden></div>
    <div class="ma"><button type="button" class="g" id="cx">Anuluj</button><button class="p">${er ? 'Zapisz zmiany' : 'Zapisz wersję'}</button></div></form>`);
  const f = o.querySelector('#dvf');
  o.querySelector('#cx').onclick = () => closeM(o);
  o.querySelector('#dvp').onclick = () => { const b = o.querySelector('#dvpv'); b.hidden = false; b.innerHTML = '<h4 class="ap-h">Zmiany względem: ' + esc(docVLabel(doc, cmpBase)) + '</h4>' + docDiffHtml(cmpBase.content || '', f.elements.content.value.replace(/\r\n/g, '\n').replace(/\s+$/, ''), false); };
  f.onsubmit = async e => {
    e.preventDefault();
    const p = docReadVer(f, {first, er, cmpBase}); if (p.err) return msg(p.err);
    let fileId = er ? er.file_id : null, fileName = er ? er.file_name : null, oldFile = null, newFile = null;
    if (p.file) {
      const r = await docFileSave(p.file); if (r.err) return msg('Nie udało się zapisać pliku: ' + r.err);
      oldFile = fileId; fileId = newFile = r.id; fileName = p.file.name;
    } else if (p.rm) { oldFile = fileId; fileId = null; fileName = null; }
    const row = {...p.row, file_id: fileId, file_name: fileName};
    let error, newId = null;
    if (er) ({ error } = await sb.from('document_versions').update(row).eq('id', er.id));
    else {
      const no = vs.reduce((m, x) => Math.max(m, x.version_no), 0) + 1;
      const r = await sb.from('document_versions').insert({...row, document_id: docId, version_no: no}).select('id').single();
      error = r.error; newId = r.data && r.data.id;
    }
    if (error) { if (newFile) await sb.from('doc_files').delete().eq('id', newFile); return msg('Nie udało się zapisać: ' + error.message); }
    if (er) await logH('document_versions', 'edycja', er.id, er);
    if (oldFile) await sb.from('doc_files').delete().eq('id', oldFile);
    closeM(o);
    await Promise.all([load('document_versions'), load('history')]);
    DOCS.id = docId; DOCS.ver = er ? er.id : (newId || ''); view();
    toast(er ? 'Zapisano zmiany w wersji.' : first ? 'Dodano pierwszą wersję.' : 'Dodano nowelizację. Wprowadź ją w życie przyciskiem „Wprowadź w życie”, gdy zostanie przyjęta.');
  };
}
function docPromote(id) {
  const v = D.document_versions.find(x => x.id === id), doc = v && D.documents.find(d => d.id === v.document_id); if (!v || !doc) return;
  const o = modal('Wprowadź wersję w życie', `<form id="dpf" class="mf"><p class="mtxt full"><b>${esc(docTitle(doc))}</b>: ${esc(docVLabel(doc, v))}. Poprzednia wersja przestanie obowiązywać w dniu wejścia w życie tej wersji, a pozostanie w historii.</p>
    <label>Data przyjęcia / podpisania<input type="date" name="a" value="${esc(v.adopted_date || today())}" required></label>
    <label>Wchodzi w życie<input type="date" name="e" value="${esc(v.effective_date || today())}" required></label>
    <div class="ma"><button type="button" class="g" id="cx">Anuluj</button><button class="p">Wprowadź w życie</button></div></form>`);
  o.querySelector('#cx').onclick = () => closeM(o);
  o.querySelector('#dpf').onsubmit = async e => {
    e.preventDefault();
    const a = e.target.elements.a.value, ef = e.target.elements.e.value;
    if (ef < a) return msg('Data wejścia w życie nie może być wcześniejsza niż data przyjęcia.');
    const { error } = await sb.from('document_versions').update({status: 'przyjęta', adopted_date: a, effective_date: ef}).eq('id', id);
    if (error) return msg('Nie udało się zapisać: ' + error.message);
    await logH('document_versions', 'edycja', id, v);
    closeM(o); await Promise.all([load('document_versions'), load('history')]); DOCS.ver = id; view();
    toast(ef > today() ? 'Wersja zostanie wprowadzona w życie ' + dmy(ef) + '.' : 'Wersja obowiązuje od ' + dmy(ef) + '.');
  };
}
function docRepeal(id) {
  const v = D.document_versions.find(x => x.id === id), doc = v && D.documents.find(d => d.id === v.document_id); if (!v || !doc) return;
  ask('Uchylić dokument „' + docTitle(doc) + '”? Przestanie obowiązywać, ale cała historia wersji zostanie. Wersję oznaczysz jako „uchylona”.', async () => {
    const { error } = await sb.from('document_versions').update({status: 'uchylona'}).eq('id', id);
    if (error) return msg('Nie udało się zapisać: ' + error.message);
    await logH('document_versions', 'edycja', id, v);
    await Promise.all([load('document_versions'), load('history')]); view(); toast('Dokument uchylony.');
  }, 'Tak, uchyl');
}
function docDelVer(id) {
  const v = D.document_versions.find(x => x.id === id), doc = v && D.documents.find(d => d.id === v.document_id); if (!v || !doc) return;
  if (docVers(doc.id).length < 2) return msg('To jedyna wersja dokumentu. Aby ją usunąć, usuń cały dokument.');
  ask('Usunąć tę wersję („' + docVLabel(doc, v) + '”)? Tekst można przywrócić z zakładki „Historia i kosz”, ale dołączony plik zostanie usunięty bezpowrotnie.', async () => {
    const { error } = await sb.from('document_versions').delete().eq('id', id);
    if (error) return msg('Nie udało się usunąć: ' + error.message);
    await logH('document_versions', 'usunięto', id, {...v, file_id: null, file_name: null}, []);   // plik jest usuwany bezpowrotnie, więc nie zostaje w kopii do przywrócenia
    if (v.file_id) await sb.from('doc_files').delete().eq('id', v.file_id);
    DOCS.ver = ''; DOCS.a = ''; DOCS.b = '';
    await Promise.all([load('document_versions'), load('history')]); view(); toast('Wersja usunięta.');
  });
}
function docDelete(id) {
  const doc = D.documents.find(d => d.id === id); if (!doc) return;
  const vs = docVers(id);
  ask('Usunąć cały dokument „' + docTitle(doc) + '” razem z ' + vs.length + ' wersjami? Teksty można przywrócić z zakładki „Historia i kosz”, ale dołączone pliki zostaną usunięte bezpowrotnie.', async () => {
    const { error } = await sb.from('documents').delete().eq('id', id);
    if (error) return msg('Nie udało się usunąć: ' + error.message);
    await logH('documents', 'usunięto', id, doc, vs.map(v => ({t: 'document_versions', row: {...v, file_id: null, file_name: null}})));
    const fids = vs.map(v => v.file_id).filter(Boolean);
    if (fids.length) await sb.from('doc_files').delete().in('id', fids);
    DOCS = {...DOCS, id: '', ver: '', a: '', b: ''};
    await Promise.all([load('documents'), load('document_versions'), load('history')]); view(); toast('Dokument usunięty.');
  });
}
function docPrint(docId, verId) {
  const doc = D.documents.find(d => d.id === docId), v = D.document_versions.find(x => x.id === verId); if (!doc || !v) return;
  $('#pc').innerHTML = `<h1>${esc(doc.title)}</h1><p>${esc(doc.kind)}${doc.number ? ' · ' + esc(doc.number) : ''} · ${esc(doc.issuer || '')}<br>${esc(docVLabel(doc, v))} · stan: ${esc(docState(doc, v))}${v.adopted_date ? ' · przyjęta: ' + esc(dmy(v.adopted_date)) : ''}${v.effective_date ? ' · obowiązuje od: ' + esc(dmy(v.effective_date)) : ''}. Wydruk: ${today()}.</p>${v.change_note ? '<p><b>Podstawa i opis zmian:</b> ' + esc(v.change_note) + '</p>' : ''}<div class="dtext">${docRender(v.content, '')}</div>`;
  document.body.classList.add('pc');
  setTimeout(() => print(), 150);
}

/* ---------- Widok zakładki Dokumenty ---------- */
function docSearchHtml(q) { return ldHtml(ldSearch(q, 'now', '')); }
function docsV(m) {
  if (DOCS.id && !D.documents.find(d => d.id === DOCS.id)) DOCS.id = '';
  if (DOCS.id) return docOpenV(m);
  const rows = D.documents.slice().sort((a, b) => DOC_KINDS.indexOf(a.kind) - DOC_KINDS.indexOf(b.kind) || a.title.localeCompare(b.title, 'pl'));
  const soon = [];
  rows.forEach(doc => docVers(doc.id).forEach(v => { if (docState(doc, v) === 'zapowiedziana') soon.push([doc, v]); }));
  const recent = [];
  rows.forEach(doc => docVers(doc.id).forEach((v, i) => { if (i > 0 && v.status === 'przyjęta') recent.push([doc, v]); }));
  recent.sort((a, b) => String(b[1].adopted_date || '').localeCompare(String(a[1].adopted_date || '')));
  m.innerHTML = `<div class="f np"><span class="mu">Statut, regulaminy, zarządzenia dyrektora i inne prawo szkoły. Każda nowelizacja to pełna wersja tekstu z podglądem zmian.</span><button class="p" id="dnew">${ic('plus', 16)}Nowy dokument</button></div>
  ${soon.length ? `<div class="al" role="status">${ic('alert', 20)}<div><b>Zapowiedziane zmiany:</b> ${soon.map(([d, v]) => esc(docTitle(d)) + ' – ' + esc(docVLabel(d, v)) + ' od ' + esc(dmy(v.effective_date))).join('; ')}.</div></div>` : ''}
  <div class="f np"><label class="grow">Szukaj w treści obowiązujących dokumentów<input id="dq" value="${esc(DOCS.dq)}" placeholder="np. telefon, spóźnienie, nagana"></label></div><div id="dres">${DOCS.dq.trim() ? docSearchHtml(DOCS.dq) : ''}</div>
  ${DOC_HELP}<h2>Dokumenty</h2>
  ${rows.length ? `<div class="w"><table><tr><th>Dokument</th><th>Rodzaj</th><th>Organ</th><th>Stan</th><th>Obowiązuje od</th><th>Wersji</th><th class="np"></th></tr>${rows.map(doc => { const vs = docVers(doc.id), cur = docCurrent(doc), last = vs[vs.length - 1]; const st = cur ? 'obowiązuje' : last ? docState(doc, last) === 'uchylona' ? 'uchylona' : docState(doc, last) : '—'; return `<tr><td style="white-space:normal"><b>${esc(doc.title)}</b>${doc.number ? '<br><span class="mu">' + esc(doc.number) + '</span>' : ''}</td><td>${esc(doc.kind)}<br><span class="mu">ranga ${docRank(doc.kind)}</span></td><td>${esc(doc.issuer || '')}</td><td>${st === '—' ? '—' : docBadge(st)}</td><td>${cur && cur.effective_date ? esc(dmy(cur.effective_date)) : ''}</td><td>${vs.length}</td><td class="np ra"><button class="p sm" data-dopen="${doc.id}|">Otwórz</button></td></tr>`; }).join('')}</table></div>` : '<div class="w em">Brak dokumentów. Dodaj statut szkoły albo pierwsze zarządzenie dyrektora.</div>'}
  ${recent.length ? `<h2>Ostatnie nowelizacje</h2><div class="w"><table><tr><th>Dokument</th><th>Zmiana</th><th>Przyjęta</th><th>Obowiązuje od</th><th>Stan</th><th class="np"></th></tr>${recent.slice(0, 8).map(([d, v]) => `<tr><td style="white-space:normal">${esc(docTitle(d))}</td><td style="white-space:normal">${esc(docVLabel(d, v))}${v.change_note ? '<br><span class="mu">' + esc(v.change_note.slice(0, 120)) + '</span>' : ''}</td><td>${esc(dmy(v.adopted_date))}</td><td>${esc(dmy(v.effective_date))}</td><td>${docBadge(docState(d, v))}</td><td class="np ra"><button class="g sm" data-dcmp="${d.id}|${v.id}">Pokaż zmiany</button></td></tr>`).join('')}</table></div>` : ''}`;
  $('#dnew').onclick = docNew;
  $('#dq').oninput = e => { DOCS.dq = e.target.value; $('#dres').innerHTML = DOCS.dq.trim() ? docSearchHtml(DOCS.dq) : ''; bindDocs(m); };
  bindDocs(m);
}
function bindDocs(m) {
  m.querySelectorAll('[data-dopen]').forEach(b => b.onclick = () => { const [d, v] = b.dataset.dopen.split('|'); DOCS = {...DOCS, id: d, ver: v, a: '', b: '', q: DOCS.dq}; scrollTo(0, 0); view(); });
  m.querySelectorAll('[data-dcmp]').forEach(b => b.onclick = () => { const [d, v] = b.dataset.dcmp.split('|'), vs = docVers(d), i = vs.findIndex(x => x.id === v); DOCS = {...DOCS, id: d, ver: v, a: i > 0 ? vs[i - 1].id : '', b: v, q: ''}; view(); setTimeout(() => { const el = document.getElementById('dcmp'); if (el) el.scrollIntoView({behavior: 'smooth', block: 'start'}); }, 50); });
}
function docOpenV(m) {
  const doc = D.documents.find(d => d.id === DOCS.id), vs = docVers(doc.id), cur = docCurrent(doc);
  if (!DOCS.ver || !vs.find(v => v.id === DOCS.ver)) DOCS.ver = (cur || vs[vs.length - 1] || {}).id || '';
  const v = vs.find(x => x.id === DOCS.ver), vi = v ? vs.indexOf(v) : -1;
  if (!DOCS.b || !vs.find(x => x.id === DOCS.b)) DOCS.b = v ? v.id : '';
  if (!DOCS.a || !vs.find(x => x.id === DOCS.a)) DOCS.a = vi > 0 ? vs[vi - 1].id : (vs[0] ? vs[0].id : '');
  const A = vs.find(x => x.id === DOCS.a), B = vs.find(x => x.id === DOCS.b);
  const heads = v ? docHeads(v.content) : [], opt = sel => vs.map(x => `<option value="${x.id}"${x.id === sel ? ' selected' : ''}>${esc(docVLabel(doc, x))} (${esc(docState(doc, x))})</option>`).join('');
  const fileBtns = x => x.file_id ? `${/\.docx?$/i.test(x.file_name || '') ? `<button class="g sm" data-dfp="${x.file_id}">Podgląd Word</button>` : ''}<button class="g sm" data-dfo="${x.file_id}">Otwórz plik</button><button class="g sm" data-dfd="${x.file_id}">Pobierz „${esc(x.file_name || 'plik')}”</button>` : '';
  m.innerHTML = `<div class="np"><button class="g sm" id="dback">← Wróć do listy dokumentów</button></div>
  <div class="card"><h2>${esc(doc.title)}</h2><p class="mu">${esc(doc.kind)} (ranga aktu: ${docRank(doc.kind)} z 4)${doc.number ? ' · ' + esc(doc.number) : ''} · organ wydający: ${esc(doc.issuer || '—')} · wersji: ${vs.length} · obowiązuje: ${cur ? esc(docVLabel(doc, cur)) + (cur.effective_date ? ' od ' + esc(dmy(cur.effective_date)) : '') : '<b>brak obowiązującej wersji</b>'}</p>${doc.note ? `<p>${esc(doc.note)}</p>` : ''}
   <div class="pf-a np"><button class="p sm" id="dnov">Nowelizacja (nowa wersja)</button><button class="g sm" id="dedit">Edytuj dane dokumentu</button><button class="d" id="ddel">Usuń dokument</button></div></div>
  ${v ? `<section class="sec"><div class="sh"><h2>Tekst: ${esc(docVLabel(doc, v))}</h2><span>${docBadge(docState(doc, v))}</span></div>
   <p class="mu">Przyjęta: ${esc(dmy(v.adopted_date)) || '—'} · wchodzi w życie: ${esc(dmy(v.effective_date)) || '—'}${v.change_note ? '<br>Podstawa i zakres zmian: ' + esc(v.change_note) : ''}</p>
   <div class="pf-a np"><label class="grow">Wersja<select id="dvs">${opt(v.id)}</select></label>${fileBtns(v)}${v.content ? '<button class="g sm" id="dprint">Drukuj / PDF</button><button class="g sm" id="dtxt">Pobierz tekst (.txt)</button>' : ''}<button class="g sm" id="dvedit">Edytuj wersję</button>${v.status === 'projekt' ? '<button class="p sm" id="dprom">Wprowadź w życie</button>' : ''}${v.status === 'przyjęta' ? '<button class="d" id="drep">Uchyl dokument</button>' : ''}</div>
   ${v.content ? `<div class="f np"><label class="grow">Szukaj w tym dokumencie<input id="dtq" value="${esc(DOCS.q)}" placeholder="Wpisz frazę i naciśnij Enter"></label><label class="ck"><input type="checkbox" id="dadr"${DOCS.addr ? ' checked' : ''}> Pokaż adresy (§ ust. pkt lit.)</label></div>
   ${heads.length ? `<details class="dtoc np"><summary>Spis treści (${heads.length})</summary><ol>${heads.map((h, i) => `<li><a href="#" data-dh="${i}">${esc(h)}</a></li>`).join('')}</ol></details>` : ''}
   <div class="dtext${DOCS.addr ? ' showc' : ''}">${docRender(v.content, DOCS.q)}</div>` : '<div class="w em">Ta wersja ma tylko załączony plik (bez tekstu). Użyj przycisków powyżej, aby go otworzyć.</div>'}</section>` : '<div class="w em">Ten dokument nie ma jeszcze żadnej wersji. Użyj przycisku „Nowelizacja (nowa wersja)”.</div>'}
  <section class="sec"><div class="sh"><h2>Historia wersji i nowelizacji</h2></div>${vs.length ? `<div class="w"><table><tr><th>#</th><th>Wersja</th><th>Stan</th><th>Przyjęta</th><th>Obowiązuje od</th><th>Podstawa i zmiany</th><th>Plik</th><th class="np"></th></tr>${vs.map((x, i) => `<tr><td>${i + 1}</td><td style="white-space:normal">${esc(docVLabel(doc, x))}</td><td>${docBadge(docState(doc, x))}</td><td>${esc(dmy(x.adopted_date))}</td><td>${esc(dmy(x.effective_date))}</td><td style="white-space:normal">${esc((x.change_note || '').slice(0, 140))}</td><td>${x.file_id ? esc(x.file_name || 'plik') : ''}</td><td class="np ra"><button class="p sm" data-dvshow="${x.id}">Pokaż</button>${i > 0 ? `<button class="g sm" data-dvcmp="${x.id}">Zmiany</button>` : ''}<button class="e" data-dvedit="${x.id}">Edytuj</button><button class="d" data-dvdel="${x.id}">Usuń</button></td></tr>`).join('')}</table></div>` : '<div class="w em">Brak wersji.</div>'}</section>
  ${vs.length > 1 ? `<section class="sec" id="dcmp"><div class="sh"><h2>Porównanie wersji: co się zmieniło</h2></div>
   <div class="f np"><label class="grow">Starsza<select id="dca">${opt(DOCS.a)}</select></label><label class="grow">Nowsza<select id="dcb">${opt(DOCS.b)}</select></label><button class="g sm" id="dcs">Zamień miejscami</button><label class="ck"><input type="checkbox" id="dcf"${DOCS.full ? ' checked' : ''}> Pokaż cały tekst</label></div>
   ${A && B ? (A.content && B.content ? docDiffHtml(A.content, B.content, DOCS.full) : '<div class="w em">Jedna z wybranych wersji nie ma tekstu (tylko plik), więc nie da się jej porównać.</div>') : ''}</section>` : ''}`;
  $('#dback').onclick = () => { DOCS.id = ''; DOCS.q = ''; view(); };
  $('#dnov').onclick = () => docVerForm(doc.id, null, v ? v.id : null);
  $('#dedit').onclick = () => openForm('documents', doc.id);
  $('#ddel').onclick = () => docDelete(doc.id);
  if ($('#dvs')) $('#dvs').onchange = e => { DOCS.ver = e.target.value; DOCS.b = e.target.value; DOCS.a = ''; view(); };
  if ($('#dprint')) $('#dprint').onclick = () => docPrint(doc.id, v.id);
  if ($('#dtxt')) $('#dtxt').onclick = () => dl(doc.title.replace(/[^\wąćęłńóśźżĄĆĘŁŃÓŚŹŻ-]+/g, '_') + '_' + (vi + 1) + '.txt', v.content, 'text/plain');
  if ($('#dvedit')) $('#dvedit').onclick = () => docVerForm(doc.id, v.id);
  if ($('#dprom')) $('#dprom').onclick = () => docPromote(v.id);
  if ($('#drep')) $('#drep').onclick = () => docRepeal(v.id);
  if ($('#dtq')) $('#dtq').onchange = e => { DOCS.q = e.target.value; view(); };
  if ($('#dadr')) $('#dadr').onchange = e => { DOCS.addr = e.target.checked; const dt = m.querySelector('.dtext'); if (dt) dt.classList.toggle('showc', DOCS.addr); };
  if (DOCS.ln !== '') { const ln = DOCS.ln; DOCS.ln = ''; setTimeout(() => { const el = m.querySelector('[data-ln="' + ln + '"]'); if (el) { el.scrollIntoView({behavior: 'smooth', block: 'center'}); el.classList.add('dflash'); } }, 80); }
  m.querySelectorAll('[data-dh]').forEach(a => a.onclick = e => { e.preventDefault(); const el = document.getElementById('dh-' + a.dataset.dh); if (el) el.scrollIntoView({behavior: 'smooth', block: 'start'}); });
  m.querySelectorAll('[data-dfo]').forEach(b => b.onclick = () => docFileOpen(b.dataset.dfo, true));
  m.querySelectorAll('[data-dfd]').forEach(b => b.onclick = () => docFileOpen(b.dataset.dfd, false));
  m.querySelectorAll('[data-dfp]').forEach(b => b.onclick = () => docFilePreview(b.dataset.dfp));
  m.querySelectorAll('[data-dvshow]').forEach(b => b.onclick = () => { DOCS.ver = b.dataset.dvshow; DOCS.b = b.dataset.dvshow; DOCS.a = ''; scrollTo(0, 0); view(); });
  m.querySelectorAll('[data-dvcmp]').forEach(b => b.onclick = () => { const i = vs.findIndex(x => x.id === b.dataset.dvcmp); DOCS.a = vs[i - 1].id; DOCS.b = vs[i].id; view(); setTimeout(() => { const el = document.getElementById('dcmp'); if (el) el.scrollIntoView({behavior: 'smooth', block: 'start'}); }, 50); });
  m.querySelectorAll('[data-dvedit]').forEach(b => b.onclick = () => docVerForm(doc.id, b.dataset.dvedit));
  m.querySelectorAll('[data-dvdel]').forEach(b => b.onclick = () => docDelVer(b.dataset.dvdel));
  if ($('#dca')) { $('#dca').onchange = e => { DOCS.a = e.target.value; view(); }; $('#dcb').onchange = e => { DOCS.b = e.target.value; view(); }; $('#dcs').onclick = () => { const t = DOCS.a; DOCS.a = DOCS.b; DOCS.b = t; view(); }; $('#dcf').onchange = e => { DOCS.full = e.target.checked; view(); }; }
}

/* =====================================================================
   v1.10.00 – HIERARCHIA AKTÓW, UKŁAD § → ust. → pkt → lit. ORAZ ASYSTENT PRAWA SZKOŁY
   Układ każdego dokumentu: paragraf („§ 1.”, „Art. 1.”), ustęp („1.”), punkt („1)”), podpunkt / litera („a)”).
   Hierarchia: 1 statut szkoły → 2 rozporządzenie dyrektora szkoły (niższe niż statut) → 3 regulaminy i uchwały → 4 procedury i inne.
   Asystent prawa to LOKALNA wyszukiwarka (bez sztucznej inteligencji i bez wysyłania danych): pływający panel widoczny na każdym ekranie,
   także nad oknami rozpraw w Sądzie Szkolnym. Szuka słów (z odmianą), fraz w cudzysłowie i adresów („§ 12 ust. 2 pkt 3 lit. a”).
   ===================================================================== */
const DOC_RANK = {'statut szkoły': 1, 'rozporządzenie dyrektora szkoły': 2, 'zarządzenie dyrektora': 2, 'uchwała rady pedagogicznej': 3, 'regulamin': 3, 'procedura / instrukcja': 4, 'inne prawo wewnętrzne': 4};
const docRank = k => DOC_RANK[k] || 4;
const DOC_HELP = `<details class="dtoc np"><summary>Hierarchia aktów, układ tekstu i jak działają nowelizacje</summary>
  <p><b>Hierarchia (od najwyższego):</b> 1) statut szkoły, 2) rozporządzenie dyrektora szkoły (jest niższe niż statut i nie może mu przeczyć), 3) regulaminy i uchwały, 4) procedury i inne akty. Przy sprzeczności stosuje się akt wyższej rangi.</p>
  <p><b>Układ tekstu (w tej kolejności):</b> paragraf („§ 1.”) → ustęp („1.”) → punkt („1)”) → podpunkt / litera („a)”). Adres to np. <i>§ 12 ust. 2 pkt 3 lit. a</i>.</p>
  <p><b>Nowelizacja</b> to nowa, pełna wersja tekstu (zmieniasz wybrane § / ust. / pkt / lit., dodajesz np. § 5a albo skreślasz ustęp). Ma status: projekt → przyjęta (data przyjęcia i data wejścia w życie) → ewentualnie uchylona. Stary tekst zostaje jako historyczny. Zmiana działa od dnia wejścia w życie, a nie wstecz: sprawę ocenia się według przepisów obowiązujących w dniu zdarzenia (w Asystencie prawa wybierz „Stan na dzień…”). Nowelizacja aktu niższego nie może łamać aktu wyższego, a po zmianie statutu trzeba sprawdzić, czy rozporządzenia dyrektora nadal są z nim zgodne.</p></details>`;

/* ---------- Parser układu: każda linia dostaje poziom i adres ---------- */
const DOC_SEC = /^(§|Art\.)\s*(\d+[a-zA-Z]*)\.?\s*(.*)$/i;
function docCite(s) { return ((s.par ? s.pk + ' ' + s.par : '') + (s.ust ? ' ust. ' + s.ust : '') + (s.pkt ? ' pkt ' + s.pkt : '') + (s.lit ? ' lit. ' + s.lit : '')).trim(); }
// zwraca tablicę równoległą do linii tekstu: {t, lvl (0 rozdział, 1 §, 2 ust., 3 pkt, 4 lit., -1 pusta), c: adres, p: {pk, par, ust, pkt, lit}}
function docParse(text) {
  const out = []; let s = {ch: '', pk: '', par: '', ust: '', pkt: '', lit: ''}, prev = 1;
  (text || '').split('\n').forEach(l => {
    const t = l.trim(); let lvl = prev, m;
    if (!t) { out.push({t, lvl: -1, c: docCite(s), p: {...s}}); return; }
    if ((m = t.match(/^(Rozdział|Dział)\s+/i))) { s = {ch: t, pk: '', par: '', ust: '', pkt: '', lit: ''}; lvl = 0; }
    else if ((m = t.match(DOC_SEC))) { s = {ch: s.ch, pk: /^art/i.test(m[1]) ? 'Art.' : '§', par: m[2], ust: '', pkt: '', lit: ''}; lvl = 1; const u = m[3].match(/^(\d+[a-zA-Z]?)\.\s/); if (u) s.ust = u[1]; }
    else if ((m = t.match(/^(\d+[a-zA-Z]?)\.\s+\S/))) { s.ust = m[1]; s.pkt = ''; s.lit = ''; lvl = 2; }
    else if ((m = t.match(/^(\d+[a-zA-Z]?)\)\s+\S/))) { s.pkt = m[1]; s.lit = ''; lvl = 3; }
    else if ((m = t.match(/^([a-zęóąśłżźćń])\)\s+\S/i))) { s.lit = m[1].toLowerCase(); lvl = 4; }
    out.push({t, lvl, c: docCite(s), p: {...s}}); prev = lvl;
  });
  return out;
}

/* ---------- Silnik wyszukiwania ---------- */
const LD = {open: false, q: '', scope: 'now', date: '', last: null, ck: '', rows: [], reg: new Map(), ftext: new Map(), fbad: new Set(), fbusy: false, fdone: 0, fall: 0, fwhy: new Map(), idb: null, kind: '', docId: '', sort: 'rank', hist: [], useF: false, lastRes: null};
// tekst wersji: wpisana treść albo (jeśli jej brak) tekst odczytany z dołączonego pliku Word (.docx)
const ldContent = v => v.content || (v.file_id && LD.ftext.get(v.file_id)) || '';
// wersja do przeszukania w zakresie „obowiązujące”: obowiązująca, a gdy jej nie ma lub nie ma tekstu: ostatnia z tekstem (jak w starej wyszukiwarce)
function ldPick(doc) {
  const vs = docVers(doc.id), cur = docCurrent(doc);
  if (cur && ldContent(cur)) return cur;
  return vs.filter(v => v.status !== 'projekt' && ldContent(v)).pop() || vs.filter(v => ldContent(v)).pop() || null;
}
/* ---------- Odczyt tekstu z plików dołączonych do wersji (Word .docx, OpenDocument .odt, PDF, TXT/MD/CSV, HTML, RTF) ---------- */
const LD_PDFJS = 'https://cdn.jsdelivr.net/npm/pdfjs-dist@3.11.174/build/';
function ldFileKind(name) {
  const e = ((name || '').match(/\.([a-z0-9]+)$/i) || [])[1]; if (!e) return '';
  const x = e.toLowerCase();
  return x === 'docx' ? 'docx' : x === 'odt' ? 'odt' : x === 'pdf' ? 'pdf' : /^(txt|md|csv|log)$/.test(x) ? 'txt' : /^html?$/.test(x) ? 'html' : x === 'rtf' ? 'rtf' : '';
}
function ldDecode(u8) { try { return new TextDecoder('utf-8', {fatal: true}).decode(u8); } catch (e) { return new TextDecoder('windows-1250').decode(u8); } }
async function odtText(u8) {
  const z = await zipRead(u8), b = await z.get('content.xml'); if (!b) throw new Error('to nie jest dokument ODT');
  const x = new DOMParser().parseFromString(new TextDecoder('utf-8').decode(b), 'application/xml'), out = [];
  const walk = n => { let t = ''; n.childNodes.forEach(c => { if (c.nodeType === 3) t += c.nodeValue; else if (c.nodeName === 'text:tab') t += '\t'; else if (c.nodeName === 'text:line-break') t += '\n'; else if (c.nodeName === 'text:s') t += ' '.repeat(+(c.getAttribute('text:c') || 1)); else t += walk(c); }); return t; };
  const blocks = n => n.childNodes.forEach(c => { if (c.nodeName === 'text:p' || c.nodeName === 'text:h') out.push(walk(c)); else if (c.nodeType === 1) blocks(c); });
  blocks(x.documentElement); return out.join('\n').trim();
}
function htmlText(s) {
  const d = new DOMParser().parseFromString(s.replace(/<(script|style)[\s\S]*?<\/\1>/gi, '').replace(/<\/(p|div|li|h\d|tr|table|section|article)\s*>|<br\s*\/?>/gi, '\n'), 'text/html');
  return (d.body ? d.body.textContent : '').replace(/\n{3,}/g, '\n\n').trim();
}
function rtfText(s) {
  const cp = h => new TextDecoder('windows-1250').decode(Uint8Array.of(parseInt(h, 16)));
  return s.replace(/\{\\(\*\\)?(fonttbl|colortbl|stylesheet|info|pict|header|footer)\b(?:[^{}]|\{[^{}]*\})*\}/gi, '')
    .replace(/\\'([0-9a-f]{2})/gi, (m, h) => cp(h)).replace(/\\u(-?\d+)\??/g, (m, n) => String.fromCharCode(+n < 0 ? +n + 65536 : +n))
    .replace(/\\par[d]?\b ?/g, '\n').replace(/\\tab\b ?/g, '\t').replace(/\\line\b ?/g, '\n').replace(/\\[a-z]+-?\d* ?/gi, '').replace(/[{}]/g, '').replace(/\n{3,}/g, '\n\n').trim();
}
let LD_PDF = null;
function ldPdfLib() {   // czytnik PDF (pdf.js) pobierany z sieci dopiero przy pierwszym PDF-ie
  if (LD_PDF) return LD_PDF;
  LD_PDF = (async () => {
    if (!window.pdfjsLib) await new Promise((ok, no) => { const s = document.createElement('script'); s.src = LD_PDFJS + 'pdf.min.js'; s.onload = ok; s.onerror = () => no(new Error('nie udało się pobrać czytnika PDF (brak internetu?)')); document.head.appendChild(s); });
    const lib = window.pdfjsLib; if (!lib) throw new Error('czytnik PDF nie załadował się');
    try { const r = await fetch(LD_PDFJS + 'pdf.worker.min.js'); lib.GlobalWorkerOptions.workerSrc = URL.createObjectURL(new Blob([await r.text()], {type: 'text/javascript'})); } catch (e) { lib.GlobalWorkerOptions.workerSrc = LD_PDFJS + 'pdf.worker.min.js'; }
    return lib;
  })();
  LD_PDF.catch(() => { LD_PDF = null; });
  return LD_PDF;
}
async function pdfText(u8, lib) {
  const pdf = await lib.getDocument({data: u8}).promise, out = [];
  for (let p = 1; p <= Math.min(pdf.numPages, 300); p++) {
    const tc = await (await pdf.getPage(p)).getTextContent(); let y = null, line = '';
    tc.items.forEach(it => {
      if (!it.str && !it.hasEOL) return;
      const yy = it.transform ? it.transform[5] : 0;
      if (y !== null && Math.abs(yy - y) > 3) { out.push(line); line = ''; }
      line += it.str; y = yy; if (it.hasEOL) { out.push(line); line = ''; y = null; }
    });
    if (line) out.push(line); out.push('');
  }
  return out.join('\n').replace(/\n{3,}/g, '\n\n').trim();
}
async function ldExtract(kind, u8) {
  if (kind === 'docx') return (await docxRender(u8)).text;
  if (kind === 'odt') return odtText(u8);
  if (kind === 'pdf') return pdfText(u8, await ldPdfLib());
  const s = ldDecode(u8); return kind === 'html' ? htmlText(s) : kind === 'rtf' ? rtfText(s) : s.trim();
}
/* pamięć podręczna odczytanych tekstów (IndexedDB): pliki nie są pobierane i czytane przy każdym otwarciu panelu */
function ldIdb() {
  if (LD.idb) return LD.idb;
  LD.idb = new Promise((ok, no) => { try { const q = indexedDB.open('ed_ftext', 1); q.onupgradeneeded = () => q.result.createObjectStore('t'); q.onsuccess = () => ok(q.result); q.onerror = () => no(q.error); } catch (e) { no(e); } });
  return LD.idb;
}
async function ldIdbGet(id) { try { const db = await ldIdb(); return await new Promise(ok => { const r = db.transaction('t').objectStore('t').get(id); r.onsuccess = () => ok(r.result === undefined ? null : r.result); r.onerror = () => ok(null); }); } catch (e) { return null; } }
async function ldIdbSet(id, t) { try { const db = await ldIdb(); db.transaction('t', 'readwrite').objectStore('t').put(t, id); } catch (e) {} }
async function ldIndexFiles() {
  if (LD.fbusy) return;
  const todo = (D.document_versions || []).filter(v => v.file_id && !v.content && !LD.ftext.has(v.file_id) && !LD.fbad.has(v.file_id) && ldFileKind(v.file_name));
  if (!todo.length) return;
  LD.fbusy = true; LD.fall = todo.length; LD.fdone = 0; ldRun();
  for (const v of todo) {
    try {
      let t = await ldIdbGet(v.file_id);
      if (t === null) {
        const { data: row, error } = await sb.from('doc_files').select('data').eq('id', v.file_id).single();
        if (error || !row) throw new Error('brak pliku w bazie');
        const bin = atob(row.data), u = new Uint8Array(bin.length); for (let i = 0; i < bin.length; i++) u[i] = bin.charCodeAt(i);
        t = await ldExtract(ldFileKind(v.file_name), u); if (t) ldIdbSet(v.file_id, t);
      }
      LD.ftext.set(v.file_id, t || '');
      if (!t) LD.fwhy.set(v.file_id, 'plik nie zawiera tekstu (np. skan lub obraz)');
    } catch (e) { LD.fbad.add(v.file_id); LD.fwhy.set(v.file_id, e.message || 'błąd odczytu'); }
    LD.fdone++; if (LD.fdone % 3 === 0) ldRun();
  }
  LD.fbusy = false; ldRun();
}
// czy dokument przechodzi filtry panelu (rodzaj aktu, wybrany dokument); filtry działają tylko w panelu
const ldPass = doc => !LD.useF || ((!LD.kind || doc.kind === LD.kind) && (!LD.docId || doc.id === LD.docId));
function ldWhySkipped(doc) {
  const vs = docVers(doc.id); if (!vs.length) return 'brak wersji';
  if (LD.scope === 'date') return 'brak wersji obowiązującej w tym dniu';
  const v = vs[vs.length - 1];
  if (v.content) return 'brak tekstu';
  if (!v.file_id) return 'brak treści: wklej tekst w polu „Pełny tekst” albo dołącz plik';
  if (LD.fwhy.has(v.file_id)) return LD.fwhy.get(v.file_id);
  if (!ldFileKind(v.file_name)) return 'format pliku (' + esc((v.file_name || '').split('.').pop()) + ') nie jest czytany: zapisz jako .docx lub .pdf albo wklej tekst';
  return LD.fbusy ? 'trwa odczyt pliku…' : 'oczekuje na odczyt pliku';
}
function ldStatus() {
  const docs = (D.documents || []).filter(ldPass);
  if (!(D.documents || []).length) return '<div class="w em">Brak dokumentów w bazie. Dodaj je w zakładce Dokumenty.</div>';
  const rows = ldRows(LD.scope, LD.scope === 'date' ? (LD.date || today()) : ''), ids = new Set(rows.map(r => r.doc.id)), no = docs.filter(d => !ids.has(d.id));
  const sc = {now: 'aktualne przepisy', date: 'stan na ' + (LD.date || today()), all: 'wszystkie wersje'}[LD.scope];
  return `<details class="ldcov"><summary><span class="ldcov-t">Przeszukiwane: <b>${ids.size}</b> z ${docs.length} dokumentów · <b>${rows.length}</b> akapitów · ${sc}</span>${LD.fbusy ? `<span class="ldspin">Odczytuję pliki ${LD.fdone}/${LD.fall}…</span>` : ''}</summary>`
    + `<ul>${docs.map(d => ids.has(d.id) ? `<li class="ok"><b>${esc(d.title)}</b> <span class="mu">${rows.filter(r => r.doc.id === d.id).length} akapitów</span></li>` : `<li class="skip"><b>${esc(d.title)}</b> <span class="mu">pominięty: ${ldWhySkipped(d)}</span></li>`).join('')}</ul></details>`;
}
const LD_STOP = new Set('i,w,z,na,do,sie,o,ze,oraz,lub,albo,ma,maja,czy,jak,co,to,jest,sa,by,od,po,za,przez,dla,ktory,ktora,ktore,moze,moga,ten,ta,te,tym,go,mu,ich,jego,bedzie,byc,gdy,jezeli,ile,kto,kiedy,gdzie,jaki,jaka,jakie,czyli,tez,tylko,np,ust,pkt,lit'.split(','));
const ldFold = s => String(s || '').toLowerCase().replace(/[^\u0000-\u007f]/g, c => c === 'ł' ? 'l' : (c.normalize('NFD')[0] || c));   // bez polskich znaków, ta sama długość
function ldToks(q) {
  const seen = new Set(), out = [];
  (ldFold(q).match(/[a-z0-9]+/g) || []).forEach(w => {
    if (w.length < 2 || LD_STOP.has(w) || seen.has(w)) return; seen.add(w);
    const n = w.length, s = n <= 3 ? w : n <= 5 ? w.slice(0, n - 1) : n === 6 ? w.slice(0, 4) : w.slice(0, n - 3);
    out.push(/^uczn|^uczen/.test(w) ? ['uczen', 'uczn'] : [s]);
  });
  return out;
}
function ldAt(doc, date) {
  if (!date) return docCurrent(doc);
  if (date >= today() && !docCurrent(doc)) return null;
  return docVers(doc.id).filter(v => v.status === 'przyjęta' && (!v.effective_date || v.effective_date <= date)).pop() || null;
}
function ldRows(scope, date) {
  const key = scope + '|' + date + '|' + (LD.useF ? LD.kind + '|' + LD.docId : '') + '|' + today() + '|' + (D.documents || []).length + '|' + (D.document_versions || []).map(v => v.id + v.status + (v.effective_date || '') + ldContent(v).length).join(',');
  if (LD.ck === key) return LD.rows;
  const rows = [];
  (D.documents || []).forEach(doc => {
    if (!ldPass(doc)) return;
    const vs = scope === 'all' ? docVers(doc.id) : [scope === 'date' ? ldAt(doc, date) : ldPick(doc)].filter(Boolean);
    vs.forEach(v => {
      const txt = ldContent(v); if (!txt) return;
      const st = docState(doc, v);
      docParse(txt).forEach((x, i) => { if (!x.t) return; rows.push({doc, v, st, i, t: x.t, c: x.c, p: x.p, lvl: x.lvl, f: ' ' + (ldFold(x.t).match(/[a-z0-9]+/g) || []).join(' ') + ' ', rk: docRank(doc.kind)}); });
    });
  });
  LD.ck = key; LD.rows = rows; return rows;
}
function ldSearch(q, scope, date, useAI) {
  q = (q || '').trim(); if (q.length < 2) return null;
  const rows = ldRows(scope, date), am = q.match(/(§|\bart\.?)\s*(\d+[a-z]?)(?:\s*,?\s*ust\.?\s*(\d+[a-z]?))?(?:\s*,?\s*pkt\.?\s*(\d+[a-z]?))?(?:\s*,?\s*lit\.?\s*([a-z]))?/i);
  let hits = [], mode = 'text', stems = [];
  if (am) {
    mode = 'addr';
    const k = /^art/i.test(am[1]) ? 'Art.' : '§', eq = (a, b) => !b || String(a).toLowerCase() === b.toLowerCase();
    hits = rows.filter(r => r.p.pk === k && eq(r.p.par, am[2]) && eq(r.p.ust, am[3]) && eq(r.p.pkt, am[4]) && eq(r.p.lit, am[5])).map(r => ({r, s: 1}));
  } else {
    const phrase = q.match(/^["„”](.+)["„”]$/), tk = ldToks((phrase ? phrase[1] : q).replace(/["„”]/g, ' '));
    stems = tk.flat();
    if (!tk.length) return {mode, groups: [], total: 0, stems, q};
    const ok = (r, alts) => alts.some(a => r.f.includes(' ' + a)), df = tk.map(a => rows.filter(r => ok(r, a)).length), N = rows.length || 1;
    const need = phrase ? tk.length : Math.ceil(tk.length * 0.6), pf = phrase ? ' ' + (ldFold(phrase[1]).match(/[a-z0-9]+/g) || []).join(' ') : '';
    rows.forEach(r => {
      if (phrase && !r.f.includes(pf)) return;
      let n = 0, s = 0; tk.forEach((a, i) => { if (ok(r, a)) { n++; s += Math.log(1 + N / (1 + df[i])); } });
      if (n >= need) hits.push({r, s});
    });
    if (useAI && !phrase && AI.ready) aiAugment(q, rows, hits);   // mini AI: pojęcia pokrewne i podobieństwo znaczeniowe
  }
  const g = new Map();
  hits.forEach(h => { const k = h.r.v.id; if (!g.has(k)) g.set(k, {doc: h.r.doc, v: h.r.v, st: h.r.st, rk: h.r.rk, hits: []}); g.get(k).hits.push(h); });
  const groups = [...g.values()];
  groups.forEach(x => { x.n = x.hits.length; x.best = Math.max(...x.hits.map(h => h.s)); if (mode === 'text') x.hits.sort((a, b) => b.s - a.s || a.r.i - b.r.i); });
  groups.sort((a, b) => (LD.useF && LD.sort === 'rel') ? b.best - a.best : a.rk - b.rk || b.best - a.best);
  return {mode, groups, total: hits.length, stems, q};
}
function ldMark(text, stems) {
  if (!stems.length) return esc(text);
  const f = ldFold(text), re = /[a-z0-9]+/g; let out = '', last = 0, m;
  while ((m = re.exec(f))) if (stems.some(s => m[0].startsWith(s))) { out += esc(text.slice(last, m.index)) + '<mark>' + esc(text.slice(m.index, m.index + m[0].length)) + '</mark>'; last = m.index + m[0].length; }
  return out + esc(text.slice(last));
}
const ldCite = r => r.doc.title + (r.c ? ', ' + r.c : '') + (r.st !== 'obowiązuje' ? ' (' + docVLabel(r.doc, r.v) + ')' : '');
const ldRk = k => `<span class="bd ldrk ldrk${k}" title="Ranga aktu ${k} z 4 (1 = najwyższa: statut szkoły)">ranga ${k}</span>`;
const ldCut = (t, n) => t.length > n ? t.slice(0, n) + '…' : t;
function ldBtns(id) {
  return `<div class="ldb np"><button type="button" class="p sm" data-ld="ins|${id}">Wstaw adres</button><button type="button" class="g sm" data-ld="insq|${id}">Wstaw z cytatem</button><button type="button" class="g sm" data-ld="ctx|${id}">Kontekst</button><button type="button" class="g sm" data-ld="cp|${id}">Kopiuj</button><button type="button" class="g sm" data-ld="open|${id}">Otwórz</button></div><div class="ldx" hidden></div>`;
}
function ldHitHtml(h, res) {
  const r = h.r, id = r.v.id + '|' + r.i; LD.reg.set(id, r);
  return `<article class="ldh${h.ai ? ' ldh-ai' : ''}"><header class="ldhh"><span class="ldcite">${esc(r.c || 'bez adresu')}</span>${h.ai ? `<span class="bd ldai" title="Dopasowanie znaczeniowe (mini AI)">AI ${Math.round(100 * (h.conf || 0))}%</span>` : ''}</header>`
    + `<p class="ldt">${ldMark(ldCut(r.t, 320), res.stems)}</p>${h.why ? `<p class="ldwhy">Mini AI: ${esc(h.why)}</p>` : ''}${ldBtns(id)}</article>`;
}
function ldGroupHtml(g, res) {
  const shown = g.hits.slice(0, 5), rest = g.hits.slice(5, 40);
  return `<details class="ldg" open><summary class="ldgs"><span class="ldgt">${esc(docTitle(g.doc))}</span>${ldRk(g.rk)}${docBadge(g.st)}<span class="mu ldgv">${esc(docVLabel(g.doc, g.v))}</span><span class="ldn" title="Liczba trafień w tym dokumencie">${g.n}</span></summary><div class="ldgb">`
    + shown.map(h => ldHitHtml(h, res)).join('')
    + (rest.length ? `<button type="button" class="g sm ldmorebtn np" data-ldmore="1" data-l="Pokaż kolejne (${rest.length})">Pokaż kolejne (${rest.length})</button><div class="ldmore" hidden>${rest.map(h => ldHitHtml(h, res)).join('')}</div>` : '')
    + (g.n > 40 ? `<p class="mu">…i ${g.n - 40} dalszych akapitów. Zawęź zapytanie lub filtry.</p>` : '') + '</div></details>';
}
function ldBestCard(h, label, extra) {
  const r = h.r, id = r.v.id + '|' + r.i; LD.reg.set(id, r);
  return `<div class="ldbest${extra ? ' ' + extra : ''}"><span class="ldlab">${label}</span><div class="ldbh"><span class="ldcite">${esc(r.c || 'bez adresu')}</span><span class="mu">${esc(r.doc.title)}</span>${ldRk(r.rk)}</div><p class="ldt">${esc(ldCut(r.t, 220))}</p>`
    + `<div class="ldb np"><button type="button" class="p sm" data-ld="ins|${id}">Wstaw adres</button><button type="button" class="g sm" data-ld="insq|${id}">Z cytatem</button><button type="button" class="g sm" data-ld="open|${id}">Otwórz</button></div></div>`;
}
function ldHtml(res) {
  if (!res) return '<div class="ldr"><p class="mu">Wpisz co najmniej 2 znaki: słowa (np. „telefon na lekcji”), frazę w cudzysłowie albo adres (np. „§ 12 ust. 2 pkt 3”).</p></div>';
  if (!res.groups.length) return '<div class="ldr"><div class="ldempty"><b>Nic nie znaleziono</b><span>Spróbuj innych słów (bez końcówek), włącz mini AI albo zmień zakres na „Wszystkie wersje”.</span></div></div>';
  LD.lastRes = res;
  const all = res.groups.flatMap(g => g.hits), ranks = new Set(res.groups.map(g => g.rk));
  const best = all.slice().sort((a, b) => b.s - a.s)[0], rk = Math.min(...ranks), topr = all.filter(h => h.r.rk === rk).sort((a, b) => b.s - a.s)[0];
  const cards = res.mode === 'addr' ? '' : ldBestCard(best, 'Najtrafniejszy przepis') + (topr && topr !== best ? ldBestCard(topr, 'Z aktu najwyższej rangi (' + rk + ')', 'ldbest2') : '');
  return `<div class="ldr"><div class="ldsum"><div class="ldstat"><span><b>${res.total}</b> ${res.mode === 'addr' ? 'akapitów pod tym adresem' : 'trafień'}</span><span><b>${res.groups.length}</b> ${res.groups.length === 1 ? 'dokument' : 'dokumentów'}</span><button type="button" class="g sm np" data-ld="cpall">Kopiuj wszystkie adresy</button></div>`
    + `<div class="ldchips2">${res.groups.map(g => `<button type="button" class="ldchip2" data-ldf="${esc(g.doc.id)}" title="Pokaż tylko ten dokument">${esc(g.doc.title)} <b>${g.n}</b></button>`).join('')}</div></div>`
    + (cards ? `<div class="ldtop">${cards}</div>` : '')
    + (ranks.size > 1 ? '<p class="ldnote"><b>Uwaga:</b> trafienia pochodzą z aktów różnej rangi. Przy sprzeczności przepisów pierwszeństwo ma akt wyższej rangi: statut szkoły, potem rozporządzenie dyrektora szkoły, potem pozostałe.</p>' : '')
    + res.groups.map(g => ldGroupHtml(g, res)).join('') + '</div>';
}
function ldEmpty() {
  const h = LD.hist || [];
  return `<div class="ldr"><div class="ldempty"><b>Czego szukasz w przepisach szkoły?</b><span>Przeszukuję wszystkie dokumenty (także pliki Word, ODT, PDF), wersje i numery §, ust., pkt, lit.</span></div>`
    + (h.length ? `<p class="ldlab">Ostatnie wyszukiwania</p><div class="ldchips2">${h.map(x => `<button type="button" class="ldchip2" data-ldh="${esc(x)}">${esc(x)}</button>`).join('')}<button type="button" class="ldchip2 ldclr" data-ldclr="1">Wyczyść</button></div>` : '')
    + `<p class="ldlab">Przykłady</p><div class="ldchips2">${['telefon na lekcji', '„spóźnienie”', '§ 12 ust. 2', 'kara za agresję', 'usprawiedliwienie nieobecności'].map(x => `<button type="button" class="ldchip2" data-ldh="${esc(x)}">${esc(x)}</button>`).join('')}</div></div>`;
}

/* ---------- Akcje na wynikach: kontekst, wstawianie do pola (np. uzasadnienie wyroku), kopiowanie, otwieranie ---------- */
function ldInsert(txt) {
  const f = LD.last;
  if (f && f.isConnected && !f.disabled && !f.readOnly) {
    try {
      const a = f.selectionStart == null ? f.value.length : f.selectionStart, b = f.selectionEnd == null ? a : f.selectionEnd;
      f.value = f.value.slice(0, a) + txt + f.value.slice(b);
      try { f.setSelectionRange(a + txt.length, a + txt.length); } catch (e) {}
      f.dispatchEvent(new Event('input', {bubbles: true})); toast('Wstawiono do pola.'); return;
    } catch (e) {}
  }
  ldCopy(txt, true);
}
function ldCopy(txt, noField) {
  const done = () => toast(noField ? 'Brak aktywnego pola, skopiowano do schowka.' : 'Skopiowano do schowka.');
  if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(txt).then(done, () => msg(txt)); else msg(txt);
}
function ldAct(b) {
  if (b.dataset.ld === 'cpall') { const r = LD.lastRes; if (r) ldCopy([...new Set(r.groups.flatMap(g => g.hits.map(h => ldCite(h.r))))].join('; ')); return; }
  const [act, vid, i] = b.dataset.ld.split('|'), r = LD.reg.get(vid + '|' + i); if (!r) return;
  const quote = r.t.length > 220 ? r.t.slice(0, 220) + '…' : r.t;
  if (act === 'ins') ldInsert(ldCite(r));
  else if (act === 'insq') ldInsert(ldCite(r) + ': „' + quote + '”');
  else if (act === 'cp') ldCopy(ldCite(r) + ': „' + quote + '”');
  else if (act === 'ctx') {
    const x = b.closest('.ldh').querySelector('.ldx'); if (!x.hidden) { x.hidden = true; return; }
    const P = docParse(ldContent(r.v)).map((p, j) => ({p, j})).filter(({p}) => p.t && (r.p.par ? p.p.par === r.p.par && p.p.pk === r.p.pk : Math.abs(p.j - r.i) <= 3)).slice(0, 40);
    x.innerHTML = P.map(({p, j}) => `<p class="d${p.lvl}${j === +i ? ' ldhit' : ''}">${esc(p.t)}</p>`).join(''); x.hidden = false;
  } else if (act === 'open') {
    if (document.querySelector('.ov')) return toast('Okno jest otwarte: użyj „Kontekst”, aby nie utracić wpisanego tekstu.', 'er');
    tab = 'documents'; Fl = flDefault(tab); COLL = new Set(); DOCS = {...DOCS, id: r.doc.id, ver: r.v.id, a: '', b: '', q: '', ln: String(r.i)};
    document.body.classList.remove('nav-open'); scrollTo(0, 0); view();
  }
}

/* ---------- Stały panel „Asystent prawa szkoły” (na każdym ekranie, także nad oknami rozpraw) ---------- */
function ldBadge() {
  const b = document.getElementById('lbadge'); if (!b) return;
  b.textContent = !LD.ai ? 'AI wyłączone' : AI.busy ? 'AI uczy się… ' + AI.prog + '%' : AI.ready ? 'AI gotowe' : 'AI';
  b.className = 'bd ldbadge' + (!LD.ai ? '' : AI.busy ? ' busy' : AI.ready ? ' on' : '');
}
function ldHistAdd(q) {
  q = (q || '').trim(); if (q.length < 3) return;
  LD.hist = [q].concat((LD.hist || []).filter(x => x.toLowerCase() !== q.toLowerCase())).slice(0, 8);
  try { localStorage.setItem('ed_ld_hist', JSON.stringify(LD.hist)); } catch (e) {}
}
function ldFill() {   // listy rozwijane filtrów: rodzaj aktu i konkretny dokument
  const k = document.getElementById('lkind'), d = document.getElementById('ldoc'); if (!k || !d) return;
  const docs = D.documents || [], ks = [...new Set(docs.map(x => x.kind))].sort((a, b) => docRank(a) - docRank(b));
  const kh = '<option value="">Wszystkie rodzaje aktów</option>' + ks.map(x => `<option value="${esc(x)}">${esc(x)} (ranga ${docRank(x)})</option>`).join('');
  if (k.dataset.h !== kh) { k.innerHTML = kh; k.dataset.h = kh; }
  k.value = LD.kind;
  const dh = '<option value="">Wszystkie dokumenty</option>' + docs.filter(x => !LD.kind || x.kind === LD.kind).map(x => `<option value="${esc(x.id)}">${esc(x.title)}</option>`).join('');
  if (d.dataset.h !== dh) { d.innerHTML = dh; d.dataset.h = dh; }
  d.value = LD.docId; if (d.value !== LD.docId) { LD.docId = ''; d.value = ''; }
  document.getElementById('lsc').value = LD.scope; document.getElementById('lsort').value = LD.sort;
  const dt = document.getElementById('ld'); dt.hidden = LD.scope !== 'date'; if (LD.scope === 'date' && !dt.value) dt.value = LD.date = LD.date || today();
  const n = (LD.kind ? 1 : 0) + (LD.docId ? 1 : 0) + (LD.scope !== 'now' ? 1 : 0), fs = document.getElementById('lfn'); if (fs) fs.textContent = n ? ' (' + n + ')' : '';
}
function ldRun() {
  const el = document.getElementById('lres'); if (!el) return;
  if (!LD.fbusy) ldIndexFiles();
  ldFill(); ldBadge(); LD.useF = true;
  try {
    if (LD.ai && !AI.busy && (!AI.ready || AI.sig !== aiSig())) aiEnsure();
    const res = ldSearch(LD.q, LD.scope, LD.scope === 'date' ? (LD.date || today()) : '', LD.ai);
    let h = ldStatus();
    if (!res) h += ldEmpty();
    else {
      h += aiChips(LD.q) + ldHtml(res);
      if (!res.total && LD.scope === 'now') {
        const r2 = ldSearch(LD.q, 'all', '', LD.ai);
        if (r2 && r2.total) h += `<div class="ldhint">W aktualnych przepisach nic nie ma, ale w starszych wersjach i projektach jest <b>${r2.total}</b> trafień. <button type="button" class="p sm" data-ldscope="all">Pokaż wszystkie wersje</button></div>`;
      }
    }
    el.innerHTML = h;
  } catch (e) { console.error(e); el.innerHTML = '<div class="w er">Błąd wyszukiwania: ' + esc(e.message) + '</div>'; }
  finally { LD.useF = false; }
  aiUi();
}
function ldToggle(open) {
  LD.open = open == null ? !LD.open : open;
  const p = document.getElementById('lpan'); if (!p) return;
  p.hidden = !LD.open; document.getElementById('lfab').setAttribute('aria-expanded', String(LD.open));
  if (LD.open) { ldRun(); document.getElementById('lq').focus(); }
}
function ldSetQ(q) { const i = document.getElementById('lq'); if (i) i.value = q; LD.q = q; ldRun(); }
function ldExtraClick(e) {   // przyciski w wynikach: kolejne trafienia, filtr dokumentu, zakres, historia
  const t = e.target; if (!t || !t.closest) return; let b;
  if ((b = t.closest('[data-ldmore]'))) { const m = b.nextElementSibling; if (m) { m.hidden = !m.hidden; b.textContent = m.hidden ? b.dataset.l : 'Zwiń'; } return; }
  if ((b = t.closest('[data-ldf]'))) { LD.docId = b.dataset.ldf; ldRun(); return; }
  if ((b = t.closest('[data-ldscope]'))) { LD.scope = b.dataset.ldscope; ldRun(); return; }
  if ((b = t.closest('[data-ldh]'))) { ldSetQ(b.dataset.ldh); return; }
  if ((b = t.closest('[data-ldclr]'))) { LD.hist = []; try { localStorage.removeItem('ed_ld_hist'); } catch (x) {} ldRun(); }
}
function ldockInit() {
  if (document.getElementById('ldock')) return;
  try { LD.hist = JSON.parse(localStorage.getItem('ed_ld_hist') || '[]'); } catch (e) { LD.hist = []; }
  const d = document.createElement('div'); d.id = 'ldock'; d.className = 'np'; d.hidden = true;
  d.innerHTML = `<section id="lpan" class="ldpan" role="dialog" aria-label="Asystent prawa szkoły" hidden>
    <div class="lph"><div class="ldtt"><b>Asystent prawa szkoły</b><span id="lbadge" class="bd ldbadge">AI</span></div><span class="mu ldkey">Alt+P</span>
      <button type="button" class="icb" id="lbig" aria-label="Powiększ panel" title="Powiększ / zmniejsz">&#x2922;</button><button type="button" class="icb" id="lmin" aria-label="Zwiń panel">${ic('x', 18)}</button></div>
    <div class="lpf"><input id="lq" type="search" autocomplete="off" aria-label="Szukaj w dokumentach" placeholder="Szukaj: telefon na lekcji, „spóźnienie”, § 12 ust. 2 pkt 3">
     <details class="ldfil"><summary>Filtry<span id="lfn"></span></summary><div class="ldfg">
      <label>Zakres<select id="lsc" aria-label="Zakres"><option value="now">Aktualne przepisy (lub ostatnia wersja)</option><option value="date">Stan na dzień…</option><option value="all">Wszystkie wersje (także historyczne i projekty)</option></select></label>
      <input type="date" id="ld" aria-label="Stan prawny na dzień" hidden>
      <label>Rodzaj aktu<select id="lkind" aria-label="Rodzaj aktu"></select></label>
      <label>Dokument<select id="ldoc" aria-label="Dokument"></select></label>
      <label>Sortuj dokumenty<select id="lsort" aria-label="Sortowanie"><option value="rank">wg rangi aktu (statut najpierw)</option><option value="rel">wg trafności</option></select></label></div></details>
     <div class="lpa"><label class="ck"><input type="checkbox" id="lai"> Mini AI (znaczenie, nie tylko słowa)</label><button type="button" class="g sm" id="lait" title="Wytrenuj model od nowa na aktualnych dokumentach">Trenuj ponownie</button><span id="lais" class="mu"></span></div></div>
    <div id="lres" class="lres"></div>
    <p class="mu lpn">Szuka lokalnie w Twoich dokumentach (nic nie jest wysyłane). Mini AI i wyszukiwarka tylko wskazują przepisy: nie oceniają spraw i mogą się mylić. „Wstaw” trafia do ostatnio klikniętego pola (np. uzasadnienie wyroku).</p></section>
   <button type="button" id="lfab" aria-expanded="false" aria-controls="lpan" title="Szukaj w prawie szkoły (Alt+P)">${ic('court', 20)}<span>Prawo szkoły</span></button>`;
  document.body.appendChild(d);
  let tm = null;
  d.querySelector('#lfab').onclick = () => ldToggle();
  d.querySelector('#lmin').onclick = () => ldToggle(false);
  d.querySelector('#lbig').onclick = () => d.querySelector('#lpan').classList.toggle('big');
  d.querySelector('#lq').oninput = e => { LD.q = e.target.value; clearTimeout(tm); tm = setTimeout(() => { ldRun(); const r = LD.lastRes; if (r && r.total) ldHistAdd(LD.q); }, 200); };
  d.querySelector('#lq').onkeydown = e => { if (e.key === 'Enter') { clearTimeout(tm); ldRun(); ldHistAdd(LD.q); } };
  d.querySelector('#lsc').onchange = e => { LD.scope = e.target.value; ldRun(); };
  d.querySelector('#ld').onchange = e => { LD.date = e.target.value; ldRun(); };
  d.querySelector('#lkind').onchange = e => { LD.kind = e.target.value; LD.docId = ''; ldRun(); };
  d.querySelector('#ldoc').onchange = e => { LD.docId = e.target.value; ldRun(); };
  d.querySelector('#lsort').onchange = e => { LD.sort = e.target.value; ldRun(); };
  const aic = d.querySelector('#lai'); aic.checked = LD.ai;
  aic.onchange = e => { LD.ai = e.target.checked; try { localStorage.setItem('ed_ld_ai', LD.ai ? '1' : '0'); } catch (x) {} if (LD.ai) aiEnsure(); aiUi(); ldRun(); };
  d.querySelector('#lait').onclick = () => { AI.ready = false; AI.failSig = ''; try { localStorage.removeItem(LD_AI.key); } catch (x) {} aiTrain(); };
  document.addEventListener('click', e => { const c = e.target.closest && e.target.closest('[data-ldq]'); if (c) { const q = d.querySelector('#lq'); q.value = (q.value + ' ' + c.dataset.ldq).trim(); LD.q = q.value; ldRun(); } });
  document.addEventListener('focusin', e => { const t = e.target; if (t && t.tagName && /^(INPUT|TEXTAREA)$/.test(t.tagName) && !['file', 'checkbox', 'radio', 'button'].includes(t.type) && !(t.closest && t.closest('#ldock'))) LD.last = t; });
  document.addEventListener('click', e => { const b = e.target.closest && e.target.closest('[data-ld]'); if (b) ldAct(b); });
  document.addEventListener('click', ldExtraClick);
  document.addEventListener('keydown', e => {
    if (e.altKey && !e.ctrlKey && !e.metaKey && e.code === 'KeyP' && unlocked) { e.preventDefault(); ldToggle(true); }
    else if (e.key === 'Escape' && LD.open && document.activeElement && document.activeElement.closest && document.activeElement.closest('#ldock') && !document.querySelector('.ov')) ldToggle(false);
  });
  setInterval(() => { d.hidden = !unlocked; }, 700);
  aiUi();
}

/* =====================================================================
   v1.10.02 – MINI AI W ASYSTENCIE PRAWA I PODGLĄD PLIKÓW WORD (.docx)
   Mini AI (od v1.10.04) = mały model neuronowy w stylu fastText, napisany w czystym JavaScript: słowo to średnia wektorów jego n-gramów liter
   (2048 × 48) + wektory wyjściowe do 2000 pojęć (× 48), razem do ok. 194 000 parametrów. Trenuje się w przeglądarce na Twoich dokumentach
   (skip-gram z negatywnym próbkowaniem + wbudowane grupy pojęć szkolnych), zapamiętuje wagi lokalnie. Rozumie odmianę, literówki i słowa spoza słownika.
   Przy szukaniu rozszerza zapytanie o synonimy i pojęcia bliskie wg modelu oraz liczy podobieństwo znaczeniowe zdań. To nie jest czat. Nic nie jest wysyłane w internet.
   ===================================================================== */
const LD_AI = {dim: 48, buckets: 2048, maxV: 2000, minC: 2, win: 4, neg: 5, lr: 0.05, budget: 1.6e6, minEp: 8, maxEp: 60, ng: [3, 4, 5], key: 'ed_miniai_v2', semMin: 0.65};
const LD_SYN = [
  'telefon komórka smartfon urządzenie elektroniczne słuchawki', 'spóźnienie nieobecność absencja wagary spóźniać',
  'kara nagana upomnienie sankcja konsekwencja', 'nagroda pochwała wyróżnienie stypendium', 'uczeń uczennica wychowanek',
  'rodzic opiekun prawny', 'nauczyciel wychowawca pedagog', 'dyrektor kierownik', 'ocena stopień zachowanie klasyfikacja',
  'usprawiedliwienie zwolnienie zaświadczenie', 'przemoc agresja bójka bicie wulgaryzmy', 'papierosy alkohol narkotyki używki substancje',
  'wycieczka wyjście zajęcia pozalekcyjne', 'egzamin sprawdzian kartkówka test', 'odwołanie skarga zażalenie apelacja',
  'sąd rozprawa sędzia wyrok orzeczenie', 'statut regulamin rozporządzenie zarządzenie uchwała przepisy',
  'mundurek strój wygląd ubiór', 'zniszczenie uszkodzenie mienie szkoda naprawienie kradzież', 'lekcja lekcje przedmiot',
  'kradzież zabór przywłaszczenie okradanie', 'oszustwo ściąganie plagiat nieuczciwość', 'cyberprzemoc nagrywanie filmowanie zdjęcia internet',
  'obowiązki powinności uprawnienia', 'wydalenie wyrzucenie przeniesienie skreślenie usunięcie oddalenie', 'zwolnienie lekarskie choroba chory'];
const AI = {ready: false, busy: false, prog: 0, V: 0, dim: LD_AI.dim, win: null, words: [], widx: new Map(), disp: [], idf: null, idfMax: 1, mu: null, vv: null, wv: new Map(), gc: new Map(), sig: '', failSig: '', S: 0, info: '', gen: 0, E: 0};
LD.ai = (() => { try { return localStorage.getItem('ed_ld_ai') !== '0'; } catch (e) { return true; } })();
function ldStemOf(w) { return /^uczn|^uczen/.test(w) ? 'uczn' : w.slice(0, 5); }   // rdzeń: pierwsze 5 liter (te same dla odmian słowa)
function aiSig() {
  let h = 5381; const vs = D.document_versions || [], s = LD_AI.key + LD_AI.dim + '|' + LD_AI.buckets + '|' + vs.map(v => v.id + ':' + ldContent(v).length).join(',');
  for (let i = 0; i < s.length; i++) h = ((h << 5) + h + s.charCodeAt(i)) | 0;
  return h + ':' + vs.length;
}
/* ---------- Model: słowo = średnia wektorów jego n-gramów liter (jak w fastText), dzięki temu rozumie odmianę, literówki i słowa spoza słownika ---------- */
function aiH(s) { let h = 2166136261; for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return (h >>> 0) % LD_AI.buckets; }
function aiGrams(w) {
  let g = AI.gc.get(w); if (g) return g;
  const t = '<' + w + '>', out = new Set([aiH(t)]);
  LD_AI.ng.forEach(n => { for (let i = 0; i + n <= t.length; i++) out.add(aiH(t.slice(i, i + n))); });
  g = Int32Array.from(out); AI.gc.set(w, g); return g;
}
function aiRaw(w) {
  const g = aiGrams(w), d = AI.dim, v = new Float32Array(d);
  for (let k = 0; k < g.length; k++) { const o = g[k] * d; for (let m = 0; m < d; m++) v[m] += AI.win[o + m]; }
  for (let m = 0; m < d; m++) v[m] /= g.length; return v;
}
function aiWV(w) {   // wektor słowa: wyśrodkowany i znormalizowany
  let v = AI.wv.get(w); if (v) return v;
  v = aiRaw(w); let n = 0; for (let m = 0; m < AI.dim; m++) { v[m] -= AI.mu[m]; n += v[m] * v[m]; }
  n = Math.sqrt(n) || 1; for (let m = 0; m < AI.dim; m++) v[m] /= n; AI.wv.set(w, v); return v;
}
function aiRebuild() { AI.wv = new Map(); AI.vv = new Float32Array(AI.V * AI.dim); AI.words.forEach((w, i) => AI.vv.set(aiWV(w), i * AI.dim)); }
const aiCos = (a, b) => { let s = 0; for (let k = 0; k < a.length; k++) s += a[k] * b[k]; return s; };
const aiToks = s => (ldFold(s).match(/[a-z0-9]+/g) || []).filter(w => w.length >= 2 && !LD_STOP.has(w) && !/^\d+$/.test(w));
const aiIdf = w => AI.widx.has(w) ? AI.idf[AI.widx.get(w)] : AI.idfMax;
function aiVecOf(toks) {
  if (!toks.length) return null; const d = AI.dim, v = new Float32Array(d);
  toks.forEach(w => { const x = aiWV(w), i = aiIdf(w); for (let k = 0; k < d; k++) v[k] += i * x[k]; });
  let n = 0; for (let k = 0; k < d; k++) n += v[k] * v[k]; n = Math.sqrt(n) || 1; for (let k = 0; k < d; k++) v[k] /= n; return v;
}
function aiRowVec(r) { if (r.vg !== AI.gen) { r.vg = AI.gen; r.vec = aiVecOf(aiToks(r.f)); } return r.vec; }
/* ---------- Wiedza wbudowana: grupy pojęć (synonimy) ---------- */
let AI_SYN = null;
function aiSynInit() {
  if (AI_SYN) return AI_SYN; AI_SYN = {pre: new Map(), groups: [], disp: new Map()};
  LD_SYN.forEach((g, gi) => {
    const ws = g.toLowerCase().match(/[a-ząćęłńóśźż]+/g) || [], fw = ws.map(ldFold); AI_SYN.groups.push(fw);
    ws.forEach((w, i) => { AI_SYN.disp.set(fw[i], w); const p = ldStemOf(fw[i]); if (!AI_SYN.pre.has(p)) AI_SYN.pre.set(p, new Set()); AI_SYN.pre.get(p).add(gi); });
  });
  return AI_SYN;
}
function aiSynOf(w) {   // grupy, w których jest słowo podobne do w (wspólny początek, więc działa dla odmian i literówek); zwraca pozostałych członków
  const S = aiSynInit(), out = new Set(), same = (x, y) => { let k = 0; while (k < x.length && k < y.length && x[k] === y[k]) k++; const m = Math.min(x.length, y.length); return k >= Math.max(3, m - (m >= 7 ? 2 : 1)); };
  if (w.length < 3) return [];
  S.groups.forEach(g => { if (g.some(x => same(w, x))) g.forEach(x => { if (!same(w, x)) out.add(x); }); });
  return [...out];
}
function aiDisp(w) { return AI.widx.has(w) ? AI.disp[AI.widx.get(w)] : (aiSynInit().disp.get(w) || w); }
function aiNear(word, k) {   // najbliższe słowa słownika wg modelu
  if (!AI.ready) return []; const q = aiWV(word), d = AI.dim, p = ldStemOf(word), out = [];
  for (let j = 0; j < AI.V; j++) { const x = AI.words[j]; if (ldStemOf(x) === p) continue; let s = 0; for (let m = 0; m < d; m++) s += q[m] * AI.vv[j * d + m]; out.push([x, s]); }
  return out.sort((a, b) => b[1] - a[1]).slice(0, k);
}
function aiRelated(w) {   // pojęcia powiązane ze słowem: synonimy z grup (0,9) + najbliższe wg modelu (do 0,85)
  const m = new Map(); aiSynOf(w).forEach(x => m.set(x, 0.9));
  if (AI.ready) aiNear(w, 5).forEach(([x, s]) => { if (s >= 0.7 && x.length >= 3 && !LD_STOP.has(x) && !m.has(x) && aiIdf(x) >= 1.5) m.set(x, Math.min(0.85, s)); });
  return [...m.entries()].map(([x, s]) => ({w: x, s}));
}
/* ---------- Trening ---------- */
function aiCorpus() {
  const sents = [], surf = new Map();
  const add = l => {
    const f = ldFold(l), re = /[a-z0-9]+/g, t = []; let m;
    while ((m = re.exec(f))) {
      const w = m[0]; if (w.length < 2 || LD_STOP.has(w) || /^\d+$/.test(w)) continue;
      t.push(w); let o = surf.get(w); if (!o) surf.set(w, o = new Map());
      const sw = l.slice(m.index, m.index + w.length).toLowerCase(); o.set(sw, (o.get(sw) || 0) + 1);
    }
    if (t.length >= 2) sents.push(t);
  };
  (D.document_versions || []).forEach(v => ldContent(v).split('\n').forEach(add));
  const real = sents.length;
  LD_SYN.forEach(g => { for (let k = 0; k < 10; k++) add(g); });
  return {sents, real, surf};
}
function aiUi() {
  const s = document.getElementById('lais'), b = document.getElementById('lait'); ldBadge(); if (!s) return;
  s.textContent = !LD.ai ? 'Mini AI wyłączone: szukam tylko słów.' : AI.busy ? 'Mini AI: trenowanie na Twoich dokumentach… ' + AI.prog + '%' + (AI.E ? ' (epok: ' + AI.E + ')' : '')
    : AI.ready ? `Mini AI gotowe: ${((LD_AI.buckets + AI.V) * AI.dim).toLocaleString('pl-PL')} parametrów (${LD_AI.buckets} n-gramów liter + ${AI.V} pojęć, × ${AI.dim} wymiarów), wytrenowane lokalnie na ${AI.S} akapitach. Rozumie odmianę, literówki i synonimy.`
    : (AI.info || 'Mini AI uruchomi się po otwarciu panelu.');
  if (b) b.hidden = !LD.ai || AI.busy;
}
function aiSave() {
  try {
    let sc = 0; for (let i = 0; i < AI.win.length; i++) { const a = Math.abs(AI.win[i]); if (a > sc) sc = a; } sc = sc || 1;
    const q = new Int8Array(AI.win.length); for (let i = 0; i < q.length; i++) q[i] = Math.round(AI.win[i] / sc * 127);
    const u = new Uint8Array(q.buffer); let b = ''; for (let i = 0; i < u.length; i += 8192) b += String.fromCharCode.apply(null, u.subarray(i, i + 8192));
    localStorage.setItem(LD_AI.key, JSON.stringify({sig: AI.sig, V: AI.V, dim: AI.dim, B: LD_AI.buckets, S: AI.S, sc, words: AI.words, disp: AI.disp, idf: Array.from(AI.idf, x => Math.round(x * 100) / 100), idfMax: AI.idfMax, mu: Array.from(AI.mu, x => Math.round(x * 1e5) / 1e5), w: btoa(b)}));
    localStorage.removeItem('ed_miniai_v1');
  } catch (e) {}
}
function aiLoad() {
  try {
    const j = JSON.parse(localStorage.getItem(LD_AI.key) || 'null'); if (!j || j.sig !== aiSig() || j.dim !== LD_AI.dim || j.B !== LD_AI.buckets) return false;
    const bin = atob(j.w), q = new Int8Array(bin.length); for (let i = 0; i < bin.length; i++) q[i] = bin.charCodeAt(i) << 24 >> 24;
    AI.win = Float32Array.from(q, x => x * j.sc / 127); AI.V = j.V; AI.dim = j.dim; AI.S = j.S; AI.words = j.words; AI.disp = j.disp; AI.idf = Float32Array.from(j.idf); AI.idfMax = j.idfMax; AI.mu = Float32Array.from(j.mu);
    AI.widx = new Map(j.words.map((w, i) => [w, i])); AI.gc = new Map(); aiRebuild(); AI.sig = j.sig; AI.ready = true; AI.gen++; return true;
  } catch (e) { return false; }
}
function aiEnsure() {
  if (AI.busy) return; const sig = aiSig();
  if (AI.ready && AI.sig === sig) return;
  if (AI.failSig === sig) return;
  if (aiLoad()) { aiUi(); return; }
  aiTrain();
}
function aiTrain() {
  if (AI.busy) return; AI.busy = true; AI.prog = 0; AI.ready = false; aiUi();
  const {sents, real, surf} = aiCorpus(), cnt = new Map();
  sents.forEach(s => s.forEach(w => cnt.set(w, (cnt.get(w) || 0) + 1)));
  const words = [...cnt.entries()].filter(e => e[1] >= LD_AI.minC).sort((a, b) => b[1] - a[1]).slice(0, LD_AI.maxV);
  if (words.length < 20) { AI.busy = false; AI.failSig = aiSig(); AI.info = 'Za mało tekstu, aby wytrenować mini AI (dodaj dokumenty).'; aiUi(); return; }
  const V = words.length, dim = LD_AI.dim, B = LD_AI.buckets, widx = new Map(words.map((e, i) => [e[0], i]));
  AI.gc = new Map(); AI.dim = dim;
  const data = sents.map(s => ({g: s.map(aiGrams), o: s.map(w => widx.has(w) ? widx.get(w) : -1)}));
  let seed = 12345; const rnd = () => { seed = (seed + 0x6D2B79F5) | 0; let t = Math.imul(seed ^ (seed >>> 15), 1 | seed); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
  const win = new Float32Array(B * dim), wout = new Float32Array(V * dim);
  for (let i = 0; i < win.length; i++) win[i] = (rnd() * 2 - 1) / dim;
  const NT = 20000, neg = new Int32Array(NT), pw = words.map(e => Math.pow(e[1], 0.75)), tot = pw.reduce((a, b) => a + b, 0);
  { let i = 0, acc = pw[0] / tot; for (let k = 0; k < NT; k++) { neg[k] = i; if (k / NT > acc && i < V - 1) acc += pw[++i] / tot; } }
  const pairs = data.reduce((a, s) => a + s.g.length * 5, 0) || 1, E = Math.max(LD_AI.minEp, Math.min(LD_AI.maxEp, Math.round(LD_AI.budget / pairs))), total = E * data.length;
  AI.E = E; const h = new Float32Array(dim), neu = new Float32Array(dim); let done = 0, ep = 0, si = 0;
  const finish = () => {
    AI.win = win; AI.V = V; AI.words = words.map(e => e[0]); AI.widx = widx; AI.S = real;
    AI.disp = words.map(e => { const o = surf.get(e[0]); let best = e[0], bc = 0; if (o) o.forEach((c, w) => { if (c > bc) { bc = c; best = w; } }); return best; });
    const mu = new Float32Array(dim); AI.words.forEach(w => { const r = aiRaw(w); for (let k = 0; k < dim; k++) mu[k] += r[k] / V; }); AI.mu = mu;
    const df = new Float32Array(V); data.forEach(s => new Set(s.o.filter(x => x >= 0)).forEach(i => df[i]++));
    AI.idf = Float32Array.from(df, x => Math.log(1 + data.length / (1 + x))); AI.idfMax = Math.log(1 + data.length);
    aiRebuild(); AI.ready = true; AI.busy = false; AI.gen++; AI.sig = aiSig(); AI.info = '';
    aiSave(); aiUi(); ldRun();
  };
  const step = () => {
    const t0 = Date.now();
    while (ep < E && Date.now() - t0 < 30) {
      const s = data[si], lr = Math.max(0.0001, LD_AI.lr * (1 - done / total));
      for (let i = 0; i < s.g.length; i++) {
        const gr = s.g[i], ng = gr.length, b = 1 + Math.floor(rnd() * LD_AI.win); h.fill(0);
        for (let a = 0; a < ng; a++) { const o = gr[a] * dim; for (let k = 0; k < dim; k++) h[k] += win[o + k]; }
        for (let k = 0; k < dim; k++) h[k] /= ng;
        for (let j = Math.max(0, i - b); j <= Math.min(s.g.length - 1, i + b); j++) {
          const o = s.o[j]; if (j === i || o < 0) continue; neu.fill(0);
          for (let d = 0; d <= LD_AI.neg; d++) {
            let t = o, lab = 1; if (d) { t = neg[Math.floor(rnd() * NT)]; if (t === o) continue; lab = 0; }
            const to = t * dim; let dot = 0; for (let k = 0; k < dim; k++) dot += h[k] * wout[to + k];
            const g = (lab - 1 / (1 + Math.exp(-Math.max(-6, Math.min(6, dot))))) * lr;
            for (let k = 0; k < dim; k++) { neu[k] += g * wout[to + k]; wout[to + k] += g * h[k]; }
          }
          for (let a = 0; a < ng; a++) { const o2 = gr[a] * dim; for (let k = 0; k < dim; k++) win[o2 + k] += neu[k] / ng; }
        }
      }
      done++; if (++si >= data.length) { si = 0; ep++; }
    }
    AI.prog = Math.min(100, Math.round(100 * done / total));
    if (ep < E) { aiUi(); setTimeout(step, 0); } else finish();
  };
  setTimeout(step, 0);
}
/* ---------- Szukanie z mini AI: rozszerzanie zapytania o pojęcia pokrewne + podobieństwo znaczeniowe zdań ---------- */
function aiAugment(q, rows, hits) {
  const qt = [...new Set(ldFold(q).match(/[a-z0-9]+/g) || [])].filter(w => w.length >= 2 && !LD_STOP.has(w));
  if (!qt.length) return;
  const rel = qt.map(aiRelated), qv = aiVecOf(qt), pre = w => w.length <= 3 ? w : w.length <= 5 ? w.slice(0, w.length - 1) : w.length <= 8 ? w.slice(0, 5) : w.slice(0, w.length - 4);
  const N = rows.length || 1, dfm = new Map();   // waga słowa = rzadkość w Twoich dokumentach (ogólne słowa jak „szkoły” liczą się mało)
  const idfr = p => { let d = dfm.get(p); if (d === undefined) { d = 0; rows.forEach(r => { if (r.f.includes(' ' + p)) d++; }); dfm.set(p, d); } return Math.log(1 + N / (1 + d)); };
  const wq = qt.map((w, i) => Math.max(idfr(pre(w)), ...rel[i].map(x => idfr(pre(x.w))))), wsum = wq.reduce((a, b) => a + b, 0) || 1;
  const have = new Map(hits.map(h => [h.r, h])), extra = [], need = Math.ceil(qt.length / 2);
  rows.forEach(r => {
    const rv = aiRowVec(r), sem = qv && rv ? Math.max(0, aiCos(qv, rv)) : 0;
    let m = 0, tot = 0, why = '';
    qt.forEach((w, i) => {
      if (r.f.includes(' ' + pre(w))) { m++; tot += idfr(pre(w)); return; }
      let best = null; rel[i].forEach(x => { if (r.f.includes(' ' + pre(x.w)) && (!best || x.s > best.s)) best = x; });
      if (best) { m++; tot += idfr(pre(best.w)) * best.s; if (!why) why = aiDisp(w) + ' ≈ ' + aiDisp(best.w); }
    });
    const ev = Math.min(1, tot / wsum), h = have.get(r);
    if (h) { h.s += 1.5 * ev + 0.4 * sem; if (why) h.why = why; return; }
    if (m >= need || sem >= LD_AI.semMin) extra.push({r, s: 2.4 * ev + 0.4 * sem, ai: true, why: why || 'zbliżone znaczeniowo', conf: Math.min(0.99, 0.75 * ev + 0.3 * sem)});
  });
  extra.sort((a, b) => b.s - a.s).slice(0, 30).forEach(h => hits.push(h));
}
function aiChips(q) {
  if (!LD.ai || !q) return '';
  const seen = new Set(); let h = '';
  (ldFold(q).match(/[a-z0-9]+/g) || []).filter(w => w.length >= 3 && !LD_STOP.has(w)).forEach(w => {
    const st = ldStemOf(w); if (seen.has(st)) return; seen.add(st);
    aiRelated(w).sort((a, b) => b.s - a.s).slice(0, 4).forEach(x => { h += `<button type="button" class="chip" data-ldq="${esc(aiDisp(x.w))}">${esc(aiDisp(x.w))}</button>`; });
  });
  return h ? `<p class="mu ldnote">Mini AI: pojęcia bliskie znaczeniowo (kliknij, aby dodać do wyszukiwania):</p><div class="ldchips">${h}</div>` : '';
}

/* ---------- Podgląd plików Word (.docx): czytnik ZIP + XML bez bibliotek zewnętrznych ---------- */
async function zipRead(u8) {
  const dv = new DataView(u8.buffer, u8.byteOffset, u8.byteLength); let e = u8.length - 22;
  while (e >= 0 && dv.getUint32(e, true) !== 0x06054b50) e--;
  if (e < 0) throw new Error('to nie jest plik .docx (brak struktury ZIP)');
  const n = dv.getUint16(e + 10, true); let p = dv.getUint32(e + 16, true); const files = {};
  for (let i = 0; i < n; i++) {
    if (dv.getUint32(p, true) !== 0x02014b50) break;
    const method = dv.getUint16(p + 10, true), csize = dv.getUint32(p + 20, true), nl = dv.getUint16(p + 28, true), el = dv.getUint16(p + 30, true), cl = dv.getUint16(p + 32, true), off = dv.getUint32(p + 42, true);
    files[new TextDecoder().decode(u8.subarray(p + 46, p + 46 + nl))] = {method, csize, off}; p += 46 + nl + el + cl;
  }
  return {files, async get(name) {
    const f = files[name]; if (!f) return null;
    const ds = f.off + 30 + dv.getUint16(f.off + 26, true) + dv.getUint16(f.off + 28, true), raw = u8.subarray(ds, ds + f.csize);
    if (f.method === 0) return raw;
    if (f.method !== 8) throw new Error('nieobsługiwana kompresja w pliku');
    if (typeof DecompressionStream === 'undefined') throw new Error('ta przeglądarka nie obsługuje podglądu Worda (zaktualizuj ją)');
    return new Uint8Array(await new Response(new Blob([raw]).stream().pipeThrough(new DecompressionStream('deflate-raw'))).arrayBuffer());
  }};
}
function dxNum(n, fmt) {
  if (fmt === 'bullet') return '•';
  if (fmt === 'lowerLetter' || fmt === 'upperLetter') { let s = '', k = n; while (k > 0) { s = String.fromCharCode(97 + (k - 1) % 26) + s; k = Math.floor((k - 1) / 26); } return fmt === 'upperLetter' ? s.toUpperCase() : s; }
  if (fmt === 'lowerRoman' || fmt === 'upperRoman') { const R = [[1000, 'm'], [900, 'cm'], [500, 'd'], [400, 'cd'], [100, 'c'], [90, 'xc'], [50, 'l'], [40, 'xl'], [10, 'x'], [9, 'ix'], [5, 'v'], [4, 'iv'], [1, 'i']]; let s = '', k = n; R.forEach(([v, r]) => { while (k >= v) { s += r; k -= v; } }); return fmt === 'upperRoman' ? s.toUpperCase() : s; }
  return String(n);
}
const dxOn = (el, tag) => { const x = el && el.getElementsByTagName(tag)[0]; if (!x) return false; const v = x.getAttribute('w:val'); return !(v === '0' || v === 'false' || v === 'none'); };
async function docxRender(u8) {
  const z = await zipRead(u8), dec = b => b ? new TextDecoder('utf-8').decode(b) : '', P = new DOMParser();
  const docX = dec(await z.get('word/document.xml')); if (!docX) throw new Error('brak word/document.xml (to nie jest dokument Word .docx)');
  const xml = P.parseFromString(docX, 'application/xml'); if (xml.getElementsByTagName('parsererror').length) throw new Error('nie udało się odczytać treści dokumentu');
  const styles = {}, styleNum = {}, stx = dec(await z.get('word/styles.xml'));
  if (stx) [...P.parseFromString(stx, 'application/xml').getElementsByTagName('w:style')].forEach(s => { const n = s.getElementsByTagName('w:name')[0]; styles[s.getAttribute('w:styleId')] = n ? n.getAttribute('w:val') : ''; const np = s.getElementsByTagName('w:numPr')[0]; if (np) { const a = np.getElementsByTagName('w:ilvl')[0], b = np.getElementsByTagName('w:numId')[0]; if (b) styleNum[s.getAttribute('w:styleId')] = {nid: b.getAttribute('w:val'), il: a ? +a.getAttribute('w:val') : 0}; } });
  const nums = {}, abs = {}, nmx = dec(await z.get('word/numbering.xml'));
  if (nmx) {
    const nd = P.parseFromString(nmx, 'application/xml');
    [...nd.getElementsByTagName('w:abstractNum')].forEach(a => { const lv = {}; [...a.getElementsByTagName('w:lvl')].forEach(l => { const f = l.getElementsByTagName('w:numFmt')[0], t = l.getElementsByTagName('w:lvlText')[0]; lv[l.getAttribute('w:ilvl')] = {fmt: f ? f.getAttribute('w:val') : 'decimal', txt: t ? t.getAttribute('w:val') : '%1.'}; }); abs[a.getAttribute('w:abstractNumId')] = lv; });
    [...nd.getElementsByTagName('w:num')].forEach(n => { const a = n.getElementsByTagName('w:abstractNumId')[0]; nums[n.getAttribute('w:numId')] = a ? a.getAttribute('w:val') : ''; });
  }
  const cnt = {}, text = [];
  const marker = (nid, il) => {
    const L = abs[nums[nid]] || {}, lv = L[il]; if (!lv) return ''; const c = cnt[nid] || (cnt[nid] = []);
    c[il] = (c[il] || 0) + 1; for (let k = il + 1; k < 10; k++) c[k] = 0;
    if (lv.fmt === 'bullet') return '•';
    return lv.txt.replace(/%(\d)/g, (m, d) => { const k = +d - 1, l2 = L[k]; return dxNum(c[k] || 1, l2 ? l2.fmt : 'decimal'); });
  };
  const runs = el => {
    let h = '', t = '';
    [...el.childNodes].forEach(n => {
      const tg = n.nodeName;
      if (tg === 'w:r') {
        const rp = [...n.childNodes].find(c => c.nodeName === 'w:rPr'); let s = '';
        [...n.childNodes].forEach(c => { const cn = c.nodeName; if (cn === 'w:t') s += c.textContent; else if (cn === 'w:tab') s += '\t'; else if (cn === 'w:br' || cn === 'w:cr') s += '\n'; else if (cn === 'w:drawing' || cn === 'w:pict') s += '[obraz]'; });
        t += s; let x = esc(s).replace(/\t/g, '&emsp;').replace(/\n/g, '<br>');
        if (rp) {
          const va = rp.getElementsByTagName('w:vertAlign')[0], vv = va ? va.getAttribute('w:val') : '';
          if (dxOn(rp, 'w:b')) x = '<b>' + x + '</b>'; if (dxOn(rp, 'w:i')) x = '<i>' + x + '</i>'; if (dxOn(rp, 'w:u')) x = '<u>' + x + '</u>'; if (dxOn(rp, 'w:strike')) x = '<s>' + x + '</s>';
          if (vv === 'superscript') x = '<sup>' + x + '</sup>'; else if (vv === 'subscript') x = '<sub>' + x + '</sub>';
        }
        h += x;
      } else if (/^w:(hyperlink|ins|smartTag|sdtContent|fldSimple)$/.test(tg)) { const r = runs(n); h += r.h; t += r.t; }
    });
    return {h, t};
  };
  const para = p => {
    const pp = [...p.childNodes].find(c => c.nodeName === 'w:pPr'); let sid = '', jc = '', il = 0, nid = '', left = 0;
    if (pp) {
      const ps = pp.getElementsByTagName('w:pStyle')[0], j = pp.getElementsByTagName('w:jc')[0], np = pp.getElementsByTagName('w:numPr')[0], ind = pp.getElementsByTagName('w:ind')[0];
      sid = ps ? ps.getAttribute('w:val') : ''; jc = j ? j.getAttribute('w:val') : '';
      if (np) { const a = np.getElementsByTagName('w:ilvl')[0], b = np.getElementsByTagName('w:numId')[0]; il = a ? +a.getAttribute('w:val') : 0; nid = b ? b.getAttribute('w:val') : ''; }
      if (ind) left = +(ind.getAttribute('w:left') || ind.getAttribute('w:start') || 0);
    }
    if (!nid && styleNum[sid]) { nid = styleNum[sid].nid; il = styleNum[sid].il; }
    const r = runs(p), nm = styles[sid] || sid || '', hm = nm.match(/^(heading|nagłówek|title|tytuł)\s*(\d)?/i), mk = nid && nid !== '0' ? marker(nid, il) : '';
    text.push((mk ? mk + ' ' : '') + r.t);
    const tag = hm ? 'h' + Math.min(4, 2 + (hm[2] ? +hm[2] - 1 : 0)) : 'p', ml = Math.max(il * 22, Math.round(left / 20 * 0.6)),
      al = jc === 'center' ? 'text-align:center;' : jc === 'right' ? 'text-align:right;' : jc === 'both' ? 'text-align:justify;' : '';
    return `<${tag} class="dxp" style="${al}${ml ? 'margin-left:' + ml + 'px' : ''}">${mk ? `<span class="dxn">${esc(mk)}</span> ` : ''}${r.h || '<br>'}</${tag}>`;
  };
  const tbl = t => {
    let h = '<div class="w"><table class="dxt">';
    [...t.childNodes].filter(n => n.nodeName === 'w:tr').forEach(tr => {
      h += '<tr>';
      [...tr.childNodes].filter(n => n.nodeName === 'w:tc').forEach(tc => { const pr = [...tc.childNodes].find(c => c.nodeName === 'w:tcPr'), gs = pr && pr.getElementsByTagName('w:gridSpan')[0]; h += `<td${gs ? ' colspan="' + gs.getAttribute('w:val') + '"' : ''}>` + blocks(tc) + '</td>'; });
      h += '</tr>';
    });
    text.push(''); return h + '</table></div>';
  };
  const blocks = el => [...el.childNodes].map(n => n.nodeName === 'w:p' ? para(n) : n.nodeName === 'w:tbl' ? tbl(n) : n.nodeName === 'w:sdt' ? blocks([...n.childNodes].find(c => c.nodeName === 'w:sdtContent') || n) : '').join('');
  const body = xml.getElementsByTagName('w:body')[0]; if (!body) throw new Error('dokument nie ma treści');
  return {html: blocks(body), text: text.join('\n').replace(/\n{3,}/g, '\n\n').trim()};
}
async function docFilePreview(id) {
  const f = await docFileGet(id); if (!f) return;
  if (!/\.docx$/i.test(f.name || '') && !/wordprocessingml/.test(f.mime || '')) return msg(/\.doc$/i.test(f.name || '') ? 'Podgląd działa dla plików .docx. Starszy format .doc otwórz przyciskiem „Otwórz plik” albo zapisz go w Wordzie jako .docx.' : 'Podgląd jest dostępny tylko dla plików Word (.docx).');
  try {
    const bin = atob(f.data), u = new Uint8Array(bin.length); for (let i = 0; i < bin.length; i++) u[i] = bin.charCodeAt(i);
    const r = await docxRender(u);
    const o = modal('Podgląd Word: ' + esc(f.name), `<div class="np ma"><button type="button" class="g sm" id="dxcp">Kopiuj tekst</button></div><div class="dxdoc">${r.html || '<p class="mu">Dokument nie zawiera tekstu.</p>'}</div>`);
    o.querySelector('.md').classList.add('lg'); o.querySelector('#dxcp').onclick = () => ldCopy(r.text);
  } catch (e) { msg('Nie udało się utworzyć podglądu: ' + e.message); }
}

/* ---------- Wersja aplikacji i lista zmian ---------- */
function aboutModal() {
  const o = modal('E-dziennik ' + APP_VERSION, `<p class="mtxt">Numeracja wersji: <b>v1.xx.xx</b> (kolejno: funkcje, poprawki). Aktualna wersja: <b>${esc(APP_VERSION)}</b>.</p><br>
   ${CHANGELOG.map(c => `<h4 class="ap-h">${esc(c.v)} <span class="mu">(${esc(c.d)})</span></h4><ul class="cl">${c.items.map(x => `<li>${esc(x)}</li>`).join('')}</ul>`).join('')}
   <div class="ma"><button class="g" id="cl">Zamknij</button></div>`);
  o.querySelector('#cl').onclick = () => closeM(o);
}


if ('serviceWorker' in navigator && (location.protocol === 'https:' || location.hostname === 'localhost')) navigator.serviceWorker.register('./sw.js').catch(() => {});
ldockInit();
pinView();
