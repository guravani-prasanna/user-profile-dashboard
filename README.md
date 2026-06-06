# User Profile Dashboard

This project is a multi-page user profile dashboard demonstrating web accessibility and automated testing with Cypress and axe-core.

## Setup and Run

### Local Development
1. Install dependencies: `npm install`
2. Run the development server: `npm run dev`
3. Access the app at `http://localhost:5173`

### Docker Deployment
This project includes a Docker configuration that runs both the application and the automated Cypress testing suite.

1. Build and run with Docker Compose:
   ```bash
   docker-compose up --build
   ```
2. The application will be accessible at `http://localhost:3001`
3. Cypress tests will automatically run in the headless browser container against the application.

## Testing Accessibility

The project uses `cypress-axe` to check for WCAG 2.1 AA violations.
Reports are generated and saved in the `cypress/reports` directory, including both JSON reports (`accessibility-report.json`) and HTML reports via Mochawesome.

### Running tests locally
Ensure the application is running, then execute:
```bash
npx cypress run
```
Or open the Cypress UI:
```bash
npx cypress open
```

## Features
- Accessible login form
- Accessible user dashboard table
- Accessible profile editing form
- Fully navigable by keyboard
- Automated a11y checks via axe-core
