# Playwright API Tests for restful-api.dev


## Covered scenarios

1. Get the list of all objects
2. Add a new object with `POST /objects`
3. Get the created object with `GET /objects/{id}`
4. Update the created object with `PUT /objects/{id}`
5. Delete the created object with `DELETE /objects/{id}`
6. Verify the deleted object is no longer retrievable

## Project structure


.
├── playwright.config.ts
├── package.json
├── tsconfig.json
└── tests
    └── objects.spec.ts


## Install dependencies

```bash
npm install
```

## Run the tests

```bash
npx playwright test
```

## Open the HTML report

```bash
npx playwright show-report
```