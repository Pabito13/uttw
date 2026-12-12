# Usługi Transportowe Tomasz Wolski — nowa wersja strony

Frontend: React + TypeScript + Vite. Wszystkie podstrony korzystają ze wspólnych komponentów i danych rozkładów.

## Uruchomienie lokalne

Wymagany Node.js 20 lub nowszy.

```bash
npm install
npm run dev
```

## Publikacja na GitHub Pages

Projekt jest przygotowany dla repozytorium o nazwie `uttw` i ścieżki `/uttw/`. Po wypchnięciu zmian na gałąź `main` workflow `.github/workflows/deploy.yml` automatycznie instaluje zależności, buduje stronę i publikuje zawartość `dist/`. W ustawieniach repozytorium w sekcji **Settings → Pages** jako źródło wybierz **GitHub Actions**.

Do publikacji ręcznej można zbudować stronę poleceniami `npm ci` i `npm run build`; gotowe pliki statyczne trafią do `dist/`.

## Ważne przed publikacją

- Godziny kursów zostały przeniesione z dostarczonych plików. W szczególności plik z Ulchówka podawał datę obowiązywania od 01.01.2021 r. — aktualność wszystkich rozkładów trzeba potwierdzić z przewoźnikiem.
- Rozkłady Wierzbia i Łabuńki Pierwszych zaktualizowano na podstawie tabeli przekazanej 7 grudnia 2026 r. Wartości `XXX` oznaczają niepodaną godzinę rozpoczęcia kursu; tabela nie określa dni kursowania.
- Wcześniejsze pliki zawierały numer testowy `111 111 111`. Nowa wersja używa numeru `606 891 989`, widocznego na opublikowanej stronie głównej.
- Formularz kontaktowy wysyła zgłoszenia przez Google Apps Script na `cybernivoapp@gmail.com`. Publiczny adres kontaktowy na stronie pozostaje `twolski30@wp.pl`.
- Endpoint formularza jest ustawiony w `src/site.tsx` jako `CONTACT_FORM_ENDPOINT`. Skrypt Apps Script powinien przyjmować pola `name`, `email`, `telefon`, `temat`, `message` oraz `website` (pułapka antyspamowa), a po obsłużeniu żądania wysłać do okna nadrzędnego komunikat `postMessage` z `source: "cybernivo-contact-form"` i `status: "success"` lub `"error"`.
- Mapa pobiera dane krajów z CDN; przy braku połączenia pokazuje czytelny komunikat, a pozostałe funkcje działają dalej.

## Gdzie edytować rozkłady

Wszystkie godziny i trasy są zebrane w `src/data.ts`. Po zmianie wystarczy przebudować projekt; szablony podstron są wspólne.
