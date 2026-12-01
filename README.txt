Practice 11: Deploying Your Application
=======================================

Platform Used:
Render (Free Tier)

Live Application URL:
https://deploying-application.onrender.com

GitHub Repository:
https://github.com/jargu32/Deploying-Application

Deployment Process:
1. Prepared the Node.js + Express application (from Practices 9 and 10) for cloud hosting:
   - Verified that package.json included the start script ("start": "node server.js").
   - Updated server.js to use process.env.PORT || 3000 instead of a hardcoded port so Render can assign its port automatically.
   - Added a simple root route (GET /) alongside the existing GET /api/message and POST /api/notes endpoints so the deployed URL loads cleanly in a browser.
   - Added .gitignore to exclude node_modules and local files from Git.
2. Tested the server locally with npm install and node server.js to confirm all endpoints worked.
3. Initialized Git and pushed the project to GitHub:
   - git init -b main
   - git add .
   - git commit -m "Prepare Practice 11 Express app for cloud deployment"
   - git remote add origin https://github.com/jargu32/Deploying-Application.git
   - git push -u origin main
4. Deployed on Render:
   - Created a new Web Service on Render (dashboard.render.com/web/new).
   - Connected the jargu32/Deploying-Application GitHub repository.
   - Configured the service with Node runtime, Build Command "npm install", Start Command "npm start", and the Free instance type.
   - Clicked "Deploy Web Service" and waited for the build and startup to show "Live".
5. Verified the live deployment in the browser at https://deploying-application.onrender.com and captured a screenshot showing the running app and URL.

Issues Encountered and How They Were Addressed:
1. Hardcoded Port Number:
   - Issue: The original server.js was hardcoded to port 3000, which fails on cloud hosts like Render that inject their own port via environment variables.
   - Solution: Changed the port definition to "const PORT = process.env.PORT || 3000;".
2. No Root Page at "/":
   - Issue: The original Express app only defined /api/message and /api/notes, so visiting the root URL showed "Cannot GET /".
   - Solution: Added a simple GET / route with minimal HTML and CSS showing the running server, a link to /api/message, and a basic test form for POST /api/notes.
3. Authorizing Render to Access GitHub:
   - Issue: Render could not list the repository until the Render GitHub App was installed and granted access.
   - Solution: Installed the Render GitHub App with permission for the Deploying-Application repository, then connected and deployed it.
