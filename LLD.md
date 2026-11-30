# Low-Level Design

## Project folder structure

```text
foodfacts-app/
├── public/
│   ├── favicon.svg
│   └── icons.svg
├── src/
│   ├── assets/
│   │   ├── hero.png
│   │   ├── react.svg
│   │   └── vite.svg
│   ├── components/
│   │   ├── FoodCard.jsx
│   │   ├── FoodList.jsx
│   │   └── SearchBar.jsx
│   ├── App.css
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── HLD.md
├── LLD.md
├── PRD.md
├── index.html
├── package.json
├── README.md
└── vite.config.js
```

`package-lock.json`, `.gitignore`, and `eslint.config.js` are also project-root files. `src/App.css` currently contains no styles; the application styles are in `src/index.css`.

## Module descriptions

### Application entry point

`src/main.jsx` imports `src/index.css`, finds the `root` element defined in `index.html`, and mounts `App` using React `createRoot` inside `StrictMode`.

### Application state and API request

`src/App.jsx` owns:

- `results`: the current list of product objects, initially empty.
- `loading`: whether the latest search request is in progress, initially false.
- `handleSearch(query)`: sets loading, requests Open Food Facts search results, filters out products without a non-empty name, stores the filtered products, logs caught errors to the console, and clears loading in `finally`.

The request is a GET to `https://world.openfoodfacts.org/cgi/search.pl` with `search_terms` set to `encodeURIComponent(query)`, `json=1`, and `page_size=10`. It reads `data.products`; the current code does not check `response.ok` or validate the response shape.

### UI components

| Component | Inputs and behavior |
| --- | --- |
| `SearchBar` | Receives `onSearch`. Holds the input `query` in local state. Submits only when `query.trim()` is non-empty, and passes the query to `onSearch`. |
| `FoodList` | Receives `products`. Returns a “No results found” message for an empty list; otherwise maps each product to `FoodCard`, using `product.code` as the React key. |
| `FoodCard` | Receives a `product`. Displays `product_name` (with an “Unknown Product” fallback), optional `image_small_url` and `brands`, plus calorie, protein, carbohydrate, and fat fields from `nutriments`. |

### Styling and build configuration

`src/index.css` contains global reset, page dimensions, typography, form controls, and product-list/card styles. `vite.config.js` enables the React plugin. `index.html` supplies the root element and loads `/src/main.jsx`.

## Backend architecture

There is no backend in this project. The browser calls the external Open Food Facts service directly.

## API endpoints

The application itself does not expose HTTP endpoints. Its external API integration is:

| Method | URL | Query parameters | Purpose |
| --- | --- | --- | --- |
| GET | `https://world.openfoodfacts.org/cgi/search.pl` | `search_terms=<URL-encoded query>`, `json=1`, `page_size=10` | Search the Open Food Facts catalog. |

Product image URLs, when present, are supplied in the response and loaded by the browser. No other API calls are defined by the source.

## Database schema and relationships

No database, schema, or persistence layer exists in this application. Search result objects are held in React component state for the lifetime of the page and are not saved.

## Authentication and authorization

The application has no authentication or authorization flow. It does not create user accounts or send application credentials.

## Important functions and state

| Name | Location | Responsibility |
| --- | --- | --- |
| `handleSearch` | `src/App.jsx` | Fetches search results, filters products by name, and updates results/loading state. |
| `handleSubmit` | `src/components/SearchBar.jsx` | Prevents native form navigation and submits a non-blank query through `onSearch`. |
| `results` | `src/App.jsx` | Holds the current filtered product array. |
| `loading` | `src/App.jsx` | Controls the loading indicator during the request. |
| `query` | `src/components/SearchBar.jsx` | Holds the controlled search input value. |

## Error handling

The request is inside a `try/catch/finally`. A caught error is written to the browser console with `console.error`, and the loading state is cleared in `finally`. There is no visible error message, HTTP status check, response-shape validation, retry, or request cancellation. An unsuccessful request therefore does not have a dedicated user-facing failure state.

## Sequence diagrams

### Successful search

```mermaid
sequenceDiagram
    actor User
    participant SearchBar
    participant App
    participant API as Open Food Facts API
    participant FoodList
    participant FoodCard
    User->>SearchBar: Enter term and submit
    SearchBar->>SearchBar: Check trimmed query
    SearchBar->>App: onSearch(query)
    App->>App: Set loading true
    App->>API: GET search.pl with search parameters
    API-->>App: JSON products
    App->>App: Filter products with names
    App->>App: Set results and loading false
    App->>FoodList: Render results
    FoodList->>FoodCard: Render each product
    FoodCard-->>User: Show product and available nutrition
```

### Request failure

```mermaid
sequenceDiagram
    actor User
    participant App
    participant API as Open Food Facts API
    User->>App: Submit a non-empty search
    App->>App: Set loading true
    App->>API: GET search.pl
    API--xApp: Request or JSON parsing error
    App->>App: Log error to console
    App->>App: Set loading false in finally
    App-->>User: No dedicated error message is displayed
```
