import { defineConfig } from 'cypress';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

export default defineConfig({
  e2e: {
    baseUrl: 'http://localhost:3001', // App will be exposed on port 3001 in Docker, but locally Vite runs on 5173. Wait, we should make sure we test against what docker runs, but for local tests we can configure baseUrl or set it via env. Let's stick to the requirements.
    // Actually, the requirements say baseUrl: 'http://localhost:3001', but docker compose maps 3001:3000 and Cypress hits http://app:3000 inside docker. Let's make it 'http://localhost:3001'.
    baseUrl: 'http://localhost:3001',
    setupNodeEvents(on, config) {
      const reportDir = path.join(__dirname, 'cypress/reports');
      const reportPath = path.join(reportDir, 'accessibility-report.json');
      
      if (!fs.existsSync(reportDir)) {
        fs.mkdirSync(reportDir, { recursive: true });
      }
      
      // Initialize with empty array at start of test run
      fs.writeFileSync(reportPath, JSON.stringify([], null, 2));

      on('task', {
        logA11y(violations) {
          const reportDir = path.join(__dirname, 'cypress/reports');
          const reportPath = path.join(reportDir, 'accessibility-report.json');
          
          if (!fs.existsSync(reportDir)) {
            fs.mkdirSync(reportDir, { recursive: true });
          }
          
          let existingData = [];
          if (fs.existsSync(reportPath)) {
            try {
              const fileContent = fs.readFileSync(reportPath, 'utf8');
              existingData = JSON.parse(fileContent);
            } catch (e) {
              console.error('Error reading existing a11y report', e);
            }
          }
          
          const newData = existingData.concat(violations);
          fs.writeFileSync(reportPath, JSON.stringify(newData, null, 2));
          return null;
        }
      });
    },
    specPattern: 'cypress/e2e/**/*.cy.js',
    supportFile: 'cypress/support/e2e.js',
  },
  reporter: 'mochawesome',
  reporterOptions: {
    reportDir: 'cypress/reports',
    overwrite: true,
    html: true,
    json: false,
  },
});
