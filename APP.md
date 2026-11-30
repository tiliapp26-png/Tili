# Tili

<!-- The app's name. -->

## Purpose

<!-- One paragraph on what this app is for and who uses it. -->

Tili - Travel & Tourism. Tili is an interactive outing and trip-planning guide for the religious (Orthodox Jewish) public. It helps families and couples plan outings by organizing kosher restaurants, attractions, and outdoor trips by city and category with accessibility filtering.

## WP plugins used

<!-- One line per plugin: slug, why it is here, config notes. Endpoints and
     response shapes live in get_docs("plugin:<slug>") and are never copied
     here. -->

- wvc-forms: site feedback form.
- wvc-seo: search titles and meta descriptions.

## Conventions

<!-- How this project is organised — how a page is composed, where its sections
     and styles live, how data reaches it. The bullets below ship with the
     template; add this project's own rules under them. -->

- `src/components/ui/` is the vendored shadcn/ui set: use it, do not edit it.
- `src/pages/`: one file or folder per route or screen, owning that screen's
  layout and data wiring.
- `src/components/`: shared components used by more than one page.
- `src/hooks/`: shared hooks. `src/lib/`: pure utilities, no React.
- `src/store/`: zustand stores, when state is shared across screens.
- `src/types.ts`: shared types.
- All photography must be modest and respectful for a religious audience: people, if any, wear long sleeves, long skirts and head coverings, shown from behind or at a distance; no alcohol visible, no crosses.

## Gotchas

<!-- Hard-won facts future sessions must not rediscover. -->

- The site is Hebrew and RTL: the theme font must support Hebrew (Heebo).
