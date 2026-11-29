# dashboard
nune


## IT Support Dashboard

Personal portfolio prototype built with AI assistance. All ticket data is fictional. Open `index.html` in a modern browser, or serve the repository with `python -m http.server 8000` and open localhost:8000.

Features: create/delete tickets, update status, search, priority filtering, sorting, local browser storage and CSV export. No external packages or backend required.

Run unit tests with Node.js 18 or later: `node --test ticket-core.test.js`.

Manual checks: create a ticket, change its status, reload to verify persistence, filter by status, export matching rows and delete the ticket. Storage is local to the browser and is not suitable for sensitive or shared company data. This prototype is not a production help desk system. Automated tests are provided but execution has not been verified.
