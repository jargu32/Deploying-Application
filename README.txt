Practice 12: Enhancing Your Deployment with Environment Variables
=================================================================

Platform Used:
Render (Free Tier)

Live Application URL:
https://deploying-application.onrender.com/api/message

GitHub Repository:
https://github.com/jargu32/Deploying-Application

How the Code Was Modified:
In server.js, I added an environment variable lookup with a default fallback:

  const greeting = process.env.GREETING || 'Hello from your deployed app!';

Then I updated the GET /api/message route to return the dynamic greeting value:

  app.get('/api/message', (req, res) => {
    res.json({ message: greeting });
  });

When GREETING is not set (such as during local development), the endpoint returns the fallback message ("Hello from your deployed app!"). When GREETING is configured on the hosting platform, the endpoint returns the environment-specific value without changing the code.

How the Environment Variable Was Set on Render:
1. Opened the Render Dashboard and selected the Deploying-Application web service.
2. Clicked "Environment" in the left-hand sidebar.
3. Clicked "Add Environment Variable" and entered:
   - Key: GREETING
   - Value: Hello from Render!
4. Clicked "Save, rebuild, and deploy" (Save Changes) to apply the variable and redeploy the live service.
5. Verified the updated response by opening https://deploying-application.onrender.com/api/message in the browser and confirming it returned:
   {"message":"Hello from Render!"}
