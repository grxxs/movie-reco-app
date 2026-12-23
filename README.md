# Watchly

Aplikacja webowa do tworzenia osobistej biblioteki obejrzanych filmów i seriali oraz do rekomendacji kolejnych tytułów algorytmem content-based filtering. Projekt realizowany w ramach pracy inżynierskiej (Politechnika Lubelska).

> Status: aplikacja działa na produkcji (Next.js na Vercelu, serwis rekomendacji na Railway, baza w Supabase). Nazwa repozytorium, `movie-reco-app`, to robocza nazwa projektu.

## Cel projektu

Większość serwisów z filmami i serialami nie oferuje przejrzystych, spersonalizowanych rekomendacji albo chowa je za płatnym planem. Celem projektu jest darmowa aplikacja, która:

- łączy filmy i seriale w jednej bibliotece,
- pozwala oceniać tytuły i oznaczać status oglądania (w planach / w trakcie / obejrzane),
- poleca tytuły na podstawie cech wysoko ocenionych przez użytkownika produkcji.

## Funkcje

- **Strona główna:** popularne filmy i seriale z TMDB, a po zalogowaniu propozycja z listy "Do obejrzenia".
- **Wyszukiwanie** filmów i seriali po tytule, z filtrem typu (10 najpopularniejszych wyników).
- **Strona tytułu** (`/title/{movie|tv}/{id}`): opis, gatunki, obsada, szczegóły produkcji i serwisy, w których tytuł jest dostępny w Polsce (dane JustWatch). Z tego miejsca można ocenić tytuł, ustawić status i usunąć go z listy.
- **Konto:** rejestracja, logowanie, zmiana nazwy i hasła, usunięcie konta (`/account`).
- **Biblioteka:** podgląd z licznikami (`/list`) i pełne widoki (`/list/{recent|planned|watching|watched|rated}`) ze zmianą oceny i statusu oraz usuwaniem tytułów, po 12 na stronę.
- **Rekomendacje:** do 5 tytułów na podstawie ocen użytkownika, generowanych po kliknięciu na `/list`.
- **Panel administratora** (`/admin`): liczniki, stan serwisu rekomendacji i jego połączenia z bazą, najpopularniejsze i najwyżej oceniane tytuły, najpopularniejsze gatunki.
- **Responsywny interfejs** na telefon i komputer oraz własne strony błędów i "nie znaleziono".

## Stos technologiczny

- Next.js (App Router), React, TypeScript
- Tailwind CSS
- Zod (walidacja formularzy i parametrów adresu)
- Supabase: PostgreSQL i Supabase Auth
- Prisma ORM 7
- TMDB API jako źródło danych o filmach i serialach
- react-icons (ikony)
- serwis rekomendacji: Python, FastAPI, psycopg 3 (z pulą połączeń), Pydantic, scikit-learn, numpy
- pytest (testy serwisu rekomendacji)
- hosting: Vercel (aplikacja), Railway (serwis rekomendacji)

## Uruchomienie lokalne

Do pełnego działania potrzebne są dwa procesy: aplikacja Next.js (port 3000) i serwis rekomendacji (port 8000), każdy w osobnym terminalu. Bez serwisu aplikacja działa, tylko panel rekomendacji pokazuje komunikat o błędzie.

### Aplikacja Next.js

1. Skopiuj `.env.example` do `.env` i uzupełnij wartości (opis poniżej).
2. Zainstaluj zależności:

```bash
   npm install
```

Po instalacji automatycznie uruchamia się `prisma generate` (skrypt `postinstall`), który wymaga ustawionej zmiennej `DIRECT_URL`.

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

Wymagany Python od 3.10 do 3.13 (produkcja działa na 3.13). Dla 3.14 przypięta wersja numpy nie ma gotowej paczki i instalacja może się nie udać. Wszystkie polecenia wykonuje się w katalogu `reco-service`.

1. Utwórz środowisko wirtualne (jednorazowo):

```bash
   python -m venv .venv
```

2. Aktywuj je (w każdym nowym terminalu):

   - Windows (PowerShell): `.\.venv\Scripts\Activate.ps1`
   - Linux / macOS: `source .venv/bin/activate` (w powłoce fish `source .venv/bin/activate.fish`)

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

### Testy serwisu rekomendacji

W katalogu `reco-service`, z aktywnym środowiskiem wirtualnym:

```bash
pip install -r requirements-dev.txt
pytest -v
```

30 testów sprawdza algorytm (`tests/test_recommender.py`, w tym przykład kontrolny policzony ręcznie) i endpointy (`tests/test_api.py`). Testy nie łączą się z bazą i nie potrzebują pliku `.env`.

### Konto administratora

Rolę nadaje się w bazie, na koncie założonym zwykłą rejestracją (po pierwszym zalogowaniu, bo wtedy powstaje wiersz w tabeli `users`):

```sql
UPDATE users SET role = 'ADMIN' WHERE username = 'nazwa';
```

Zmiana działa od następnego żądania. Zwykły użytkownik dostaje na `/admin` stronę "nie znaleziono".

## Konfiguracja Supabase

1. **Authentication → Sign In / Providers:** logowanie e-mailem i hasłem musi być włączone. "Confirm email" musi być wyłączone: rejestracja od razu tworzy sesję i nie wymaga konfiguracji SMTP. Aplikacja nie obsługuje linków potwierdzających.
2. **Authentication → URL Configuration:** Site URL to adres produkcyjny aplikacji (przy pracy tylko lokalnej `http://localhost:3000`).
3. **Project Settings → API keys:** Project URL, klucz publishable i klucz secret trafiają do zmiennych środowiskowych poniżej. Klucz secret omija RLS, służy tylko do usuwania kont po stronie serwera i nie może trafić do zmiennych z prefiksem `NEXT_PUBLIC_`.

## Zmienne środowiskowe

| Zmienna | Opis |
| --- | --- |
| `TMDB_BEARER` | Token dostępu do API TMDB (API Read Access Token). Tylko po stronie serwera. |
| `DATABASE_URL` | Connection string do bazy PostgreSQL (Supabase), używany przez aplikację. Tylko po stronie serwera. |
| `DIRECT_URL` | Connection string do sesyjnego poolera (port 5432), używany wyłącznie przez Prisma CLI (migracje, generate). |
| `NEXT_PUBLIC_SUPABASE_URL` | Adres projektu Supabase (Project URL). Zmienna publiczna, trafia do przeglądarki. |
| `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` | Klucz publishable Supabase. Zmienna publiczna, trafia do przeglądarki. |
| `SUPABASE_SECRET_KEY` | Klucz secret Supabase, potrzebny do usuwania kont. Daje pełny dostęp do projektu, tylko po stronie serwera. |
| `CRON_SECRET` | Hasło do codziennego odświeżania danych TMDB, dowolny długi losowy tekst. Jedyna zmienna opcjonalna: bez niej aplikacja działa, ale dane się nie odświeżają. |
| `RECO_SERVICE_URL` | Adres serwisu rekomendacji bez `/` na końcu, lokalnie `http://127.0.0.1:8000`. Tylko po stronie serwera. |
| `RECO_API_KEY` | Klucz do serwisu rekomendacji, ta sama wartość co `API_KEY` w `reco-service/.env`. Tylko po stronie serwera. |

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

- Wszystkie zapytania do API TMDB wykonuje serwer (token nie trafia do przeglądarki), z językiem `pl-PL` i limitem czasu (5 s, a dla popularnych tytułów 3 s).
- **Wyszukiwanie** odpytuje API na żywo (`search/multi`), bez zapamiętywania wyników. Pusta fraza nie wysyła zapytania.
- **Szczegóły tytułu** pochodzą z `GET /movie/{id}` lub `GET /tv/{id}` razem ze słowami kluczowymi, obsadą, kategorią wiekową i dostępnością w serwisach (`append_to_response`, jedno zapytanie na tytuł). Odpowiedź jest mapowana na wspólny typ (`TitleDetails`), więc reszta aplikacji nie zależy od różnic między filmem a serialem (`title`/`name`, `release_date`/`first_air_date`).
- Parametry adresu strony szczegółów są walidowane (Zod): typ to `movie` albo `tv`, identyfikator to dodatnia liczba całkowita. Niepoprawny adres nie wysyła zapytania do TMDB.
- Odpowiedź 404 z TMDB oznacza stronę "nie znaleziono", a pozostałe błędy (sieć, limit czasu, 5xx) trafiają do strony błędu.
- **Popularne tytuły** pochodzą z `GET /trending/{movie|tv}/week`. Błąd TMDB daje pustą listę, więc strona główna działa bez nich.
- Szczegóły tytułu i popularne tytuły są przechowywane w pamięci podręcznej serwera Next.js przez 24 godziny (`revalidate`), co ogranicza liczbę zapytań do TMDB i mieści się w limicie przechowywania danych z warunków użycia API.
- **Odświeżanie danych:** codziennie Vercel Cron (`vercel.json`) wywołuje `GET /api/cron/refresh`, które pobiera z TMDB na nowo do 20 najstarszych tytułów z bazy, starszych niż 30 dni. Adres wymaga nagłówka `Authorization: Bearer <CRON_SECRET>`.
- Plakaty i tła ładowane są z `image.tmdb.org` (host dopuszczony w `next.config.ts` w `images.remotePatterns`), w rozmiarach dobranych do wielkości wyświetlania. Gdy tytuł nie ma plakatu, wyświetlany jest obraz zastępczy.

## Biblioteka użytkownika

- Tabela `productions` bazowo zawiera 100 najlepiej ocenianych filmów i 100 seriali z TMDB, a kolejne produkcje dochodzą wraz z działaniami użytkowników (dodanie do listy, ocena). Wpis użytkownika (`list_items`) zawiera status i opcjonalną ocenę.
- Statusy: `PLANNED`, `WATCHING`, `WATCHED`. Tytuł dodaje się przyciskiem wybranego statusu, a ocena zawsze ustawia `WATCHED`. Zmiana statusu nie usuwa oceny, a usunięcie oceny nie zmienia statusu.
- Lista użytkownika jest pobierana jednym zapytaniem i dzielona na widoki po stronie serwera. Niepoprawna kategoria w adresie daje stronę "nie znaleziono".
- Tytuł przed premierą (albo bez daty premiery) może mieć tylko status `PLANNED` i nie można go ocenić. Warunek sprawdza serwer, a nie tylko interfejs.
- Usunięcie tytułu z listy kasuje wpis użytkownika razem z oceną, a rekord w `productions` zostaje.
- Każda akcja zmieniająca listę sprawdza sesję, waliduje dane (Zod) i ma identyfikator zalogowanego użytkownika w warunku zapytania, więc nie można zmienić cudzego wpisu.

## Rekomendacje

- Przepływ: kliknięcie "Pokaż rekomendacje" na `/list` → akcja serwerowa ustala użytkownika z sesji → serwer Next.js wywołuje `GET /recommendations/{user_id}` w serwisie z nagłówkiem `X-API-Key` → serwis pobiera dane z bazy, liczy wynik i zwraca do 5 tytułów → Next.js waliduje odpowiedź (Zod) i pokazuje listę.
- Przeglądarka nie zna adresu serwisu ani klucza, a akcja nie przyjmuje od klienta identyfikatora użytkownika.
- Serwis (`reco-service/app/`): `auth.py` sprawdza klucz (`secrets.compare_digest`), `repositories/library.py` wykonuje zapytania SQL (oceny użytkownika, tytuły spoza jego listy, gatunki i słowa kluczowe), `services/recommender.py` zawiera algorytm jako czyste funkcje bez dostępu do bazy, `schemas.py` opisuje kształt odpowiedzi.
- Algorytm:
  1. Każdy tytuł to wektor cech (gatunki i słowa kluczowe), zapisany jako zera i jedynki.
  2. Cechy są ważone IDF liczonym na wszystkich tytułach w bazie (rzadsza cecha waży więcej), a wektory normalizowane (L2), żeby liczba cech nie dawała przewagi.
  3. Profil użytkownika powstaje metodą Rocchio: `0.8 × średnia tytułów lubianych − 0.1 × średnia tytułów nielubianych`. Oceny 3, 4 i 5 to tytuły lubiane z wagami 1, 2 i 3, ocena 2 jest pomijana, a ocena 1 oznacza tytuł nielubiany.
  4. Kandydaci są porównywani z profilem podobieństwem cosinusowym. Tytuły z wynikiem 0 lub niższym odpadają, zwracanych jest 5 najlepszych.
- Algorytm jest deterministyczny i nie trenuje żadnego modelu (warunki użycia TMDB zabraniają wykorzystania danych do uczenia maszynowego).
- Kandydatami są tytuły z tabeli `productions`, których użytkownik nie ma na liście. W nowej, pustej bazie rekomendacje pojawią się dopiero, gdy trafią do niej tytuły spoza listy użytkownika.
- Brak ocen 3-5 nie jest błędem: serwis zwraca status `no_ratings`, a panel prosi o ocenienie tytułu. Gdy takich ocen jest mniej niż 5, przy wynikach pojawia się ostrzeżenie o mniejszej trafności (`low_data`). Niedostępność serwisu (limit 10 s) daje komunikat w panelu, a reszta strony działa.

## Uwierzytelnianie

- Konta, hasła i sesje obsługuje Supabase Auth. Tokeny sesji są przechowywane w ciasteczkach przez pakiet `@supabase/ssr`, więc serwer Next.js widzi, kto jest zalogowany.
- `proxy.ts` (przed Next.js 16 `middleware.ts`) przy każdym żądaniu odświeża sesję. Nie decyduje o dostępie do stron.
- Tożsamość użytkownika jest weryfikowana po stronie serwera przez `getClaims()` (sprawdzenie podpisu tokena).
- Funkcja `getCurrentUser()` zwraca wiersz użytkownika z własnej tabeli `users` (klucz: ten sam UUID co konto w Supabase) albo `null`. Wiersz jest tworzony przy pierwszym użyciu po zalogowaniu.
- Strony i akcje serwerowe, które wymagają zalogowanego użytkownika, same wywołują `getCurrentUser()`. Layout nie służy do ochrony tras.
- Zmiana hasła i usunięcie konta wymagają podania obecnego hasła. Usunięcie konta kasuje wiersz w `users` razem z listą, a potem konto w Supabase Auth.
- Rola administratora jest czytana z tabeli `users` przy każdym żądaniu.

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
  components/   komponenty podzielone na obszary: account/ (ustawienia konta), admin/ (panel
                administratora), auth/ (logowanie, rejestracja), home/ (strona główna),
                layout/ (nagłówek, stopka), list/ (biblioteka, rekomendacje), search/ (wyniki
                wyszukiwania), title/ (strona tytułu, ocena, status), ui/ (wspólne elementy)
  lib/          logika pomocnicza: klient TMDB (tmdb.ts), klient serwisu rekomendacji (reco.ts),
                klient Prisma, klienci Supabase (supabase/), akcje serwerowe (actions/),
                funkcje bazodanowe (database/), formatowanie (format/), typy i schematy
                walidacji (definitions.ts), zmienne środowiskowe (env.ts)
  account/      ustawienia konta
  api/cron/refresh/   codzienne odświeżanie danych TMDB
  admin/        panel administratora
  list/         biblioteka: podgląd (page.tsx) i pełne widoki ([category]/)
  login/        strona logowania
  register/     strona rejestracji
  search/       strona wyszukiwania
  title/[type]/[id]/   strona tytułu i strona "nie znaleziono tytułu"
  error.tsx, global-error.tsx, not-found.tsx   strony błędów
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
  tests/              testy algorytmu i endpointów
  requirements.txt    zależności serwisu
  requirements-dev.txt   zależności do testów
public/         pliki statyczne (m.in. obraz zastępczy plakatu)
next.config.ts  konfiguracja Next.js (dozwolone hosty obrazów, logowanie zapytań)
prisma7.config.ts   konfiguracja Prisma CLI
proxy.ts        odświeżanie sesji Supabase
vercel.json     harmonogram zadań (Vercel Cron)
```

## Atrybucja i warunki użycia TMDB

This application uses TMDB and the TMDB APIs but is not endorsed, certified, or otherwise approved by TMDB.

Aplikacja jest projektem niekomercyjnym i działa zgodnie z [warunkami użycia API TMDB](https://www.themoviedb.org/documentation/api/terms-of-use), w tym z limitem przechowywania danych TMDB (maksymalnie 6 miesięcy) i obowiązkiem atrybucji.

Ikony (przez pakiet `react-icons`): [Font Awesome 6](https://fontawesome.com/) (CC BY 4.0), [Ionicons 4](https://ionicons.com/) (MIT), [GitHub Octicons](https://octicons.github.com/) (MIT).
