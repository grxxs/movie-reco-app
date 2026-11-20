# movie-reco-app

Aplikacja webowa do tworzenia osobistej biblioteki obejrzanych filmów i seriali oraz do rekomendacji kolejnych tytułów algorytmem content-based filtering. Projekt realizowany w ramach pracy inżynierskiej (Politechnika Lubelska).

> Status: implementacja w toku. Gotowa jest biblioteka użytkownika, a rekomendacje działają lokalnie (serwis rekomendacji nie jest jeszcze wdrożony). Roboczą nazwą projektu jest `movie-reco-app`.

## Cel projektu

Większość serwisów z filmami i serialami nie oferuje przejrzystych, spersonalizowanych rekomendacji albo chowa je za płatnym planem. Celem projektu jest darmowa aplikacja, która:

- łączy filmy i seriale w jednej bibliotece,
- pozwala oceniać tytuły i oznaczać status oglądania (w planach / w trakcie / obejrzane),
- poleca tytuły na podstawie cech wysoko ocenionych przez użytkownika produkcji.

## Stan realizacji

Zrobione:

- wyszukiwanie filmów i seriali po tytule (dane z TMDB, 10 najpopularniejszych wyników z plakatem, typem i rokiem; obsługa pustej frazy, braku wyników i błędu TMDB),
- strona szczegółów tytułu (`/title/{movie|tv}/{id}`): tło, plakat, tytuł, typ, rok, gatunki i opis, z obsługą braku plakatu, tła i opisu,
- obsługa błędów: strona "nie znaleziono" dla nieistniejących tytułów i niepoprawnych adresów oraz wspólna strona błędu dla awarii serwisu zewnętrznego,
- stopka z wymaganą atrybucją TMDB,
- walidacja zmiennych środowiskowych przy starcie,
- baza danych (PostgreSQL na Supabase, ORM Prisma): schemat, migracje, włączone RLS,
- konta użytkowników i autoryzacja (Supabase Auth, e-mail i hasło): rejestracja, logowanie, wylogowanie, odświeżanie sesji,
- nagłówek zależny od stanu logowania,
- dodawanie tytułów do listy wraz z zapisem produkcji, gatunków i słów kluczowych w bazie,
- oceny w skali 1-5 (ocenienie tytułu oznacza go jako obejrzany i w razie potrzeby dodaje do listy),
- biblioteka użytkownika: podgląd z sekcjami i licznikami (`/list`) oraz pełne widoki (`/list/{recent|planned|watching|watched|rated}`) ze zmianą oceny i statusu oraz usuwaniem tytułów,
- wdrożenie na Vercelu,
- serwis rekomendacji w Pythonie (FastAPI, katalog `reco-service/`) z algorytmem content-based w pierwszej wersji, chroniony kluczem API,
- panel rekomendacji na `/list`: generowanie po kliknięciu, 5 tytułów z oznaczeniem miejsc 1-3, komunikaty przy braku ocen i niedostępności serwisu.

Planowane:

- rozwój algorytmu rekomendacji i testy serwisu,
- zmiana i usuwanie konta,
- panel administratora,
- responsywny interfejs,
- wdrożenie serwisu rekomendacji (Railway) i konfiguracja produkcyjna.

## Stos technologiczny

- Next.js (App Router), React, TypeScript
- Tailwind CSS
- Zod (walidacja formularzy i parametrów adresu)
- Supabase: PostgreSQL i Supabase Auth
- Prisma ORM 7
- TMDB API jako źródło danych o filmach i serialach
- react-icons (ikony)
- serwis rekomendacji: Python 3.10+, FastAPI, psycopg 3 (z pulą połączeń), Pydantic

## Uruchomienie lokalne

Do pełnego działania potrzebne są dwa procesy: aplikacja Next.js (port 3000) i serwis rekomendacji (port 8000), każdy w osobnym terminalu. Bez serwisu aplikacja działa, tylko panel rekomendacji pokazuje komunikat o błędzie.

### Aplikacja Next.js

1. Skopiuj `.env.example` do `.env` i uzupełnij wartości (opis poniżej).
2. Zainstaluj zależności:

```bash
   npm install
```

Po instalacji automatycznie uruchamia się `prisma generate` (skrypt `postinstall`), który wymaga ustawionych zmiennych `DATABASE_URL` i `DIRECT_URL`.

3. Zastosuj migracje bazy danych:

```bash
   npx prisma migrate deploy
```

4. Uruchom serwer deweloperski:

```bash
   npm run dev
```

Aplikacja będzie dostępna pod adresem http://localhost:3000.

Po zmianie plików `.env*` lub `next.config.ts` zrestartuj serwer deweloperski.

Podczas pracy nad schematem bazy używaj `npx prisma migrate dev --name <nazwa>`, a następnie ręcznie `npx prisma generate` (w Prismie 7 `migrate dev` nie generuje klienta).

W trybie deweloperskim terminal wypisuje każde zapytanie `fetch` wykonane po stronie serwera (pełny adres, czas i stan cache), co pozwala sprawdzić, czy zapytanie do TMDB rzeczywiście zostało wysłane.

### Serwis rekomendacji (`reco-service/`)

Wymagany Python 3.10 lub nowszy. Wszystkie polecenia wykonuje się w katalogu `reco-service`.

1. Utwórz środowisko wirtualne (jednorazowo):

```bash
   python -m venv .venv
```

2. Aktywuj je (w każdym nowym terminalu):

   - Windows (PowerShell): `.\.venv\Scripts\Activate.ps1`
   - Linux / macOS: `source .venv/bin/activate`

   Jeśli PowerShell blokuje skrypt, jednorazowo: `Set-ExecutionPolicy -Scope CurrentUser -ExecutionPolicy RemoteSigned`.

3. Zainstaluj zależności (jednorazowo i po zmianie `requirements.txt`):

```bash
   pip install -r requirements.txt
```

4. Skopiuj `reco-service/.env.example` do `reco-service/.env` i uzupełnij `DIRECT_URL` oraz `API_KEY` (opis poniżej).

5. Uruchom serwis:

```bash
   fastapi dev app/main.py
```

Serwis działa pod adresem http://127.0.0.1:8000 i przeładowuje się po zmianie plików. Dokumentacja endpointów (Swagger) jest pod http://127.0.0.1:8000/docs: przycisk "Authorize" przyjmuje klucz API, a `GET /recommendations/{user_id}` przyjmuje `id` użytkownika z tabeli `users`.

Sprawdzenie, czy serwis działa: http://127.0.0.1:8000/health (proces) i http://127.0.0.1:8000/health/db (połączenie z bazą). Gdy baza jest niedostępna, serwis nie wystartuje.

Na serwerze (np. Railway) serwis uruchamia się poleceniem `uvicorn app.main:app --host 0.0.0.0 --port $PORT` z katalogiem głównym `reco-service`.

## Konfiguracja Supabase

1. **Authentication → Sign In / Providers:** logowanie e-mailem i hasłem musi być włączone. Na czas developmentu wyłączone jest "Confirm email": rejestracja od razu tworzy sesję i nie wymaga konfiguracji SMTP. Po włączeniu potwierdzania e-maila rejestracja nie loguje już automatycznie i trzeba dodać obsługę linku potwierdzającego.
2. **Authentication → URL Configuration:** Site URL ustawiony na `http://localhost:3000`. Adres produkcyjny dodaje się przy wdrożeniu.
3. **Project Settings → API keys:** Project URL i klucz publishable trafiają do zmiennych środowiskowych poniżej. Klucz secret nie jest używany i nie może trafić do zmiennych z prefiksem `NEXT_PUBLIC_`.

## Zmienne środowiskowe

| Zmienna                                | Opis                                                                                                         |
| -------------------------------------- | ------------------------------------------------------------------------------------------------------------ |
| `TMDB_BEARER`                          | Token dostępu do API TMDB (API Read Access Token). Używany wyłącznie po stronie serwera.                     |
| `DATABASE_URL`                         | Connection string do bazy PostgreSQL (Supabase), używany przez aplikację. Tylko po stronie serwera.          |
| `DIRECT_URL`                           | Connection string do sesyjnego poolera (port 5432), używany wyłącznie przez Prisma CLI (migracje, generate). |
| `NEXT_PUBLIC_SUPABASE_URL`             | Adres projektu Supabase (Project URL). Zmienna publiczna, trafia do przeglądarki.                            |
| `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` | Klucz publishable Supabase. Zmienna publiczna, trafia do przeglądarki.                                       |
| `RECO_SERVICE_URL`                     | Adres serwisu rekomendacji, lokalnie `http://127.0.0.1:8000`. Tylko po stronie serwera.                      |
| `RECO_API_KEY`                         | Klucz do serwisu rekomendacji, ta sama wartość co `API_KEY` w `reco-service/.env`. Tylko po stronie serwera. |

Serwis rekomendacji ma własny plik `reco-service/.env`:

| Zmienna      | Opis                                                                                                 |
| ------------ | ---------------------------------------------------------------------------------------------------- |
| `DIRECT_URL` | Connection string do sesyjnego poolera Supabase (port 5432), bez parametrów po `?`. Serwis tylko czyta. |
| `API_KEY`    | Wspólny sekret, którym Next.js przedstawia się serwisowi (nagłówek `X-API-Key`). Dowolny długi losowy tekst. |

Losowy klucz można wygenerować poleceniem `python -c "import secrets; print(secrets.token_urlsafe(32))"`.

Aplikacja sprawdza obecność wymaganych zmiennych przy starcie i kończy się błędem z nazwą brakującej zmiennej. Dotyczy to także `npm run build`, więc przy wdrożeniu zmienne muszą być ustawione przed zbudowaniem aplikacji.

Zmienne z prefiksem `NEXT_PUBLIC_` są wstawiane do kodu wysyłanego do przeglądarki podczas budowania, dlatego w kodzie odwołujemy się do nich zawsze wprost (`process.env.NEXT_PUBLIC_NAZWA`).

Plików `.env*` (poza `.env.example`) nie dodajemy do repozytorium.

## Dane z TMDB

- Wszystkie zapytania do API TMDB wykonuje serwer (token nie trafia do przeglądarki), z językiem `pl-PL` i limitem czasu 5 s.
- **Wyszukiwanie** odpytuje API na żywo (`search/multi`), bez zapamiętywania wyników. Pusta fraza nie wysyła zapytania.
- **Szczegóły tytułu** pochodzą z `GET /movie/{id}` lub `GET /tv/{id}` razem ze słowami kluczowymi (`append_to_response=keywords`). Odpowiedź jest mapowana na wspólny typ (`TitleDetails`), więc reszta aplikacji nie zależy od różnic między filmem a serialem (`title`/`name`, `release_date`/`first_air_date`).
- Parametry adresu strony szczegółów są walidowane (Zod): typ to `movie` albo `tv`, identyfikator to dodatnia liczba całkowita. Niepoprawny adres nie wysyła zapytania do TMDB.
- Odpowiedź 404 z TMDB oznacza stronę "nie znaleziono", a pozostałe błędy (sieć, limit czasu, 5xx) trafiają do strony błędu.
- Szczegóły tytułu są przechowywane w pamięci podręcznej serwera Next.js przez 24 godziny (`revalidate`), co ogranicza liczbę zapytań do TMDB i mieści się w limicie przechowywania danych z warunków użycia API.
- Plakaty i tła ładowane są z `image.tmdb.org` (host dopuszczony w `next.config.ts` w `images.remotePatterns`), w rozmiarach dobranych do wielkości wyświetlania. Gdy tytuł nie ma plakatu, wyświetlany jest obraz zastępczy.

## Biblioteka użytkownika

- Tabela `productions` przechowuje tylko tytuły, z którymi ktoś coś zrobił (dodanie do listy, ocena). Wpis użytkownika (`list_items`) zawiera status i opcjonalną ocenę.
- Statusy: `PLANNED`, `WATCHING`, `WATCHED`. Zwykłe dodanie ustawia `PLANNED`, a ocena zawsze ustawia `WATCHED`. Zmiana statusu nie usuwa oceny.
- Lista użytkownika jest pobierana jednym zapytaniem i dzielona na widoki po stronie serwera. Niepoprawna kategoria w adresie daje stronę "nie znaleziono".
- Status zapisuje się automatycznie 400 ms po wyborze, więc szybkie przełączanie daje jeden zapis.
- Usunięcie tytułu z listy kasuje wpis użytkownika razem z oceną, a rekord w `productions` zostaje.
- Każda akcja zmieniająca listę sprawdza sesję, waliduje dane (Zod) i ma identyfikator zalogowanego użytkownika w warunku zapytania, więc nie można zmienić cudzego wpisu.

## Rekomendacje

- Przepływ: kliknięcie "Generuj rekomendacje" na `/list` → akcja serwerowa ustala użytkownika z sesji → serwer Next.js wywołuje `GET /recommendations/{user_id}` w serwisie z nagłówkiem `X-API-Key` → serwis pobiera dane z bazy, liczy wynik i zwraca do 5 tytułów → Next.js waliduje odpowiedź (Zod) i pokazuje listę.
- Przeglądarka nie zna adresu serwisu ani klucza, a akcja nie przyjmuje od klienta identyfikatora użytkownika.
- Serwis (`reco-service/app/`): `auth.py` sprawdza klucz (`secrets.compare_digest`), `repositories/library.py` wykonuje zapytania SQL (oceny użytkownika, tytuły spoza jego listy, gatunki i słowa kluczowe), `services/recommender.py` zawiera algorytm jako czyste funkcje bez dostępu do bazy, `schemas.py` opisuje kształt odpowiedzi.
- Algorytm (wersja 1): każda cecha (gatunek, słowo kluczowe) ocenionego tytułu dostaje tyle punktów, ile wynosi jego ocena, wynik kandydata to suma punktów jego cech, tytuły bez wspólnych cech odpadają, zwracanych jest 5 najlepszych. Algorytm jest deterministyczny i nie korzysta z uczenia maszynowego (wymóg warunków użycia TMDB).
- Kandydatami są tytuły z tabeli `productions`, których użytkownik nie ma na liście.
- Brak ocen nie jest błędem: serwis zwraca status `no_ratings`. Niedostępność serwisu (limit 10 s) daje komunikat w panelu, a reszta strony działa.

## Uwierzytelnianie

- Konta, hasła i sesje obsługuje Supabase Auth. Tokeny sesji są przechowywane w ciasteczkach przez pakiet `@supabase/ssr`, więc serwer Next.js widzi, kto jest zalogowany.
- `proxy.ts` (w Next.js 16 dawniej `middleware.ts`) przy każdym żądaniu odświeża sesję. Nie decyduje o dostępie do stron.
- Tożsamość użytkownika jest weryfikowana po stronie serwera przez `getClaims()` (sprawdzenie podpisu tokena).
- Funkcja `getCurrentUser()` zwraca wiersz użytkownika z własnej tabeli `users` (klucz: ten sam UUID co konto w Supabase) albo `null`. Wiersz jest tworzony przy pierwszym użyciu po zalogowaniu.
- Strony i akcje serwerowe, które wymagają zalogowanego użytkownika, same wywołują `getCurrentUser()`. Layout nie służy do ochrony tras.

## Skrypty

| Komenda         | Działanie                         |
| --------------- | --------------------------------- |
| `npm run dev`   | serwer deweloperski               |
| `npm run build` | budowanie wersji produkcyjnej     |
| `npm start`     | uruchomienie zbudowanej aplikacji |
| `npm run lint`  | analiza kodu (ESLint)             |

## Struktura katalogów

```
app/
  components/   komponenty podzielone na obszary: auth/ (logowanie, rejestracja),
                layout/ (nagłówek, stopka), list/ (biblioteka), search/ (wyniki
                wyszukiwania), title/ (strona tytułu, ocena, dodawanie do listy),
                ui/ (przyciski)
  lib/          logika pomocnicza: klient TMDB, klient Prisma, klienci Supabase (supabase/),
                akcje serwerowe (actions/), funkcje bazodanowe (database/),
                formatowanie (format/), typy i schematy walidacji, zmienne środowiskowe
  list/         biblioteka: podgląd (page.tsx) i pełne widoki ([category]/)
  login/        strona logowania
  register/     strona rejestracji
  search/       strona wyszukiwania
  title/[type]/[id]/   strona szczegółów tytułu i strona "nie znaleziono"
  error.tsx     wspólna strona błędu
  layout.tsx    wspólny układ strony
  page.tsx      strona główna
prisma/         schemat bazy i migracje
reco-service/   serwis rekomendacji (Python, FastAPI)
  app/
    main.py           aplikacja, pula połączeń, podpięcie routerów
    config.py         zmienne środowiskowe serwisu
    db.py             pula połączeń z bazą
    auth.py           sprawdzanie klucza API
    schemas.py        kształt odpowiedzi
    routers/          endpointy: health.py, recommendations.py
    repositories/     zapytania SQL (library.py)
    services/         algorytm rekomendacji (recommender.py)
  requirements.txt    zależności Pythona
public/         pliki statyczne (m.in. obraz zastępczy plakatu)
next.config.ts  konfiguracja Next.js (dozwolone hosty obrazów, logowanie zapytań)
prisma7.config.ts   konfiguracja Prisma CLI
proxy.ts        odświeżanie sesji Supabase
```

## Atrybucja i warunki użycia TMDB

This application uses TMDB and the TMDB APIs but is not endorsed, certified, or otherwise approved by TMDB.

Aplikacja jest projektem niekomercyjnym i działa zgodnie z [warunkami użycia API TMDB](https://www.themoviedb.org/documentation/api/terms-of-use), w tym z limitem przechowywania danych TMDB (maksymalnie 6 miesięcy) i obowiązkiem atrybucji.

Ikony (przez pakiet `react-icons`): [Material Design icons](http://google.github.io/material-design-icons/) (Apache 2.0), [Font Awesome 6](https://fontawesome.com/) (CC BY 4.0), [Ionicons 4](https://ionicons.com/) (MIT), [GitHub Octicons](https://octicons.github.com/) (MIT).
