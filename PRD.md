# Product Requirements Document

## Product overview

FoodFacts is a lightweight web application for searching food products in the Open Food Facts catalog and viewing product and nutrition information returned by that service.

## Problem and user needs

Users may want to look up a packaged food item and see its available nutrition data without navigating a large catalog manually. They need a simple search, clear product results, and readable nutrition summaries. Product coverage and field availability depend on the external catalog.

## Target audience

- People who want to inspect product information or nutrition data.
- Users comparing packaged food products.
- Anyone with a modern browser and an internet connection to reach Open Food Facts.

## Product goals

1. Let users search the Open Food Facts catalog by text.
2. Present matching, named products in a scannable list.
3. Show available image, brand, calories, protein, carbohydrates, and fat information.
4. Keep the application simple to build and deploy as a static frontend.

## Functional requirements

1. The application must provide a text field and a form submit action for searches.
2. Blank or whitespace-only searches must not be submitted.
3. A submitted query must be sent to the Open Food Facts search endpoint with JSON output requested and a page size of 10.
4. Products with a missing or blank product name must be excluded from displayed results.
5. The interface must show a loading indicator while a search is pending.
6. The interface must show product cards for returned named products and a no-results message when the displayed product list is empty.
7. A product card may display an image and brand when provided, and must display the available calorie, protein, carbohydrate, and fat fields.
8. Request or parsing errors must be logged to the browser console, and loading must end after the request settles.

## Non-functional requirements

- The interface must run in a modern browser with JavaScript enabled.
- The API request must use HTTPS and URL-encode the search term.
- The frontend must be buildable using the repository's Vite build script.
- The application must not require an application server or database for the current feature set.
- Product and nutrition data depend on third-party availability and completeness; no offline or freshness guarantee is currently implemented.

## User stories

- As a user, I want to enter a food name and submit it so I can find matching catalog products.
- As a user, I want a loading indication so I know a submitted search is still being processed.
- As a user, I want to see product names, images, and brands when available so I can distinguish results.
- As a user, I want to see available nutrition values so I can inspect a product.
- As a user, I want a no-results message when the search yields no named products so I know to try another query.

## Core features

- Controlled search input and form submission.
- Open Food Facts text search, limited to 10 requested products.
- Filtering of products without names.
- Loading, empty/no-results, and product-card rendering.
- Product image and nutrition display when returned data provides those fields.

## User workflows

### Search and inspect products

1. Open the application.
2. Enter a food or product term in the search field.
3. Submit the form.
4. Wait for the loading indicator to finish.
5. Review the matching product cards, or try a different term if no named products are shown.

### Submit an empty search

1. Leave the search field blank or enter only whitespace.
2. Submit the form.
3. The application does not invoke a search for that input.

## Acceptance criteria

- Submitting a non-empty search makes a GET request to the documented Open Food Facts search URL with the query, `json=1`, and `page_size=10`.
- The request's loading state is visible while the request is pending and is cleared when it settles.
- Only products with non-empty names are passed to the results list.
- A named result renders a card with its name and the nutrition fields supported by the current component; available image and brand are included.
- An empty result list displays a no-results message.
- A blank or whitespace-only query does not initiate a request.
- Request/parsing failures are logged and do not leave the interface in a loading state.

## Future improvements

These are not implemented requirements:

- Add a user-visible error state and check HTTP response status and response shape.
- Add cancellation or stale-response handling for overlapping searches.
- Improve accessibility, responsive layout, and formatting for unavailable nutrition values.
- Add pagination, sorting, or richer search filters.
- Add automated unit and integration tests.
- Define and configure a production hosting and deployment workflow.
