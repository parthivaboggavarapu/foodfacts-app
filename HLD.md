# High-Level Design

## Project overview

FoodFacts is a browser-based React application for searching packaged food products and viewing nutrition information returned by Open Food Facts. The current implementation is a small single-page application built with Vite.

## Problem statement

People looking up food products need a quick way to find product and per-100-gram nutrition information. The application provides a simple search interface backed by the Open Food Facts public product catalog.

## Proposed solution

The browser accepts a food search term, requests matching products from the Open Food Facts search endpoint, filters out products without names, and displays the remaining results as cards. Each card can show a product image, brand, calories, protein, carbohydrates, and fat when those values are present in the response.

## System architecture

The application is a static client-side frontend. React renders the interface; the browser's Fetch API calls Open Food Facts directly. There is no application server or persistent application data store in the repository.

```mermaid
flowchart LR
    User[User] -->|Search term| UI[React single-page application]
    UI -->|HTTPS search request| OFF[Open Food Facts API]
    OFF -->|JSON product results| UI
    UI -->|Render product cards| User
    Build[Vite build] -->|Static assets| Host[Static web host]
    User -->|Load application| Host
```

## Main components and responsibilities

| Component | Responsibility |
| --- | --- |
| `src/main.jsx` | Creates the React root, imports global styles, and renders `App` in `StrictMode`. |
| `src/App.jsx` | Owns search results and loading state, requests product data, filters nameless products, and assembles the page. |
| `src/components/SearchBar.jsx` | Maintains the input value and calls the supplied search callback on a non-empty form submission. |
| `src/components/FoodList.jsx` | Displays the no-results message or maps products to food cards. |
| `src/components/FoodCard.jsx` | Displays available product image, name, brand, and nutrition fields. |
| `src/index.css` | Provides the global page, form, list, and card styles. |
| Vite | Serves the application during development and builds static production assets. |

## Technology stack

- React and React DOM
- JavaScript ES modules
- Vite and `@vitejs/plugin-react`
- CSS
- Open Food Facts public search API

## External services and integrations

The app sends searches to `https://world.openfoodfacts.org/cgi/search.pl` with URL-encoded `search_terms`, `json=1`, and `page_size=10` query parameters. It expects a JSON response with a `products` array. The browser also loads product images from URLs supplied by the API when available.

## Data flow

1. The user enters a term and submits the search form.
2. `SearchBar` ignores blank input and invokes `App`'s search handler for non-blank input.
3. `App` sets its loading state and sends a GET request to Open Food Facts.
4. The response's products are filtered to keep entries with a non-empty `product_name`.
5. React renders the loading message while the request is pending, then renders the matching cards or an empty-state message.
6. Product images, names, brands, and nutrition values are rendered from the API response; no product data is persisted by this application.

## Security overview

- API traffic uses HTTPS and no API credential is embedded in the application.
- Search terms are URL-encoded before being included in the request.
- The application has no login, authorization, server-side validation, or application-managed personal data.
- Data and image URLs originate from the external catalog. The current implementation does not add a separate proxy, response schema validation, or custom error UI.
- Production hosting and transport-security configuration are not specified in this repository and must be provided by the chosen host.

## Deployment architecture

Vite's production build produces static frontend assets. Those assets can be served by a static web host; the user's browser then calls the Open Food Facts API directly. No deployment provider, CI/CD workflow, backend service, or production hosting configuration is defined in the current repository.
