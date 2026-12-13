# RHEL & RHCSA CheatSheet (React)

Strona z najważniejszymi komendami RHEL9, przygotowana z myślą o egzaminie RHCSA (EX200). Zawiera moduły z komendami pogrupowane tematycznie, schematy architektury LVM i SELinux oraz FAQ z typowymi pułapkami egzaminacyjnymi.

Projekt jest rozwinięciem poprzedniego SPA. Został przepisany na React z podziałem na komponenty, rozszerzony o nową funkcjonalność i wdrażany automatycznie przez GitHub Actions.

Poprzednia wersja: 
[github.com/kitajk/redhat-cheatsheet](https://github.com/kitajk/redhat-cheatsheet)

## Linki

- Repozytorium:
  [https://github.com/kitajk/redhat-cheatsheet-react](https://github.com/kitajk/redhat-cheatsheet-react)
- Opublikowana strona:
  [https://kitajk.github.io/redhat-cheatsheet-react/](https://kitajk.github.io/redhat-cheatsheet-react/)

## Technologie

- **React** - strona zbudowana z komponentów, hooki `useState` i `useEffect`
- **JavaScript** - moduły, funkcje strzałkowe, destrukturyzacja, metody tablic, itd.
- **HTML5** - semantyczna struktura
- **CSS3** - podejście mobile-first, RWD, Flexbox i Grid
- **Node.js** i **npm** - środowisko uruchomieniowe i zarządzanie zależnościami
- **Vite** - serwer deweloperski i budowanie wersji produkcyjnej
- **Git** i **GitHub** - kontrola wersji i hosting repozytorium
- **GitHub Actions** - automatyczne budowanie i wdrażanie
- **GitHub Pages** - hosting opublikowanej strony

## Uruchomienie lokalne

Wymagania: Node.js w wersji 22 lub nowszej oraz npm.

```bash
git clone https://github.com/kitajk/redhat-cheatsheet-react.git
cd redhat-cheatsheet-react
npm install
npm run dev
```

Budowanie wersji produkcyjnej:

```bash
npm run build
```

Podgląd zbudowanej wersji pod adresem:

```bash
npm run preview
```

## Autor

Jakub Kita (kitajk) - projekt z przedmiotu Aplikacje Internetowe.
