1. Open the Google Sheet, then Extensions > Apps Script.
2. Replace everything in the editor with code.ts (code.gs here is an identical copy) and save.
3. Select setupSheets in the toolbar, click Run, and allow access. The RSVP and Wishes tabs are created with headers.
4. Click Deploy > New deployment > Web app.
5. Execute as: Me. Who has access: Anyone.
6. Deploy and copy the Web App URL (it ends in /exec).
7. Paste it into GOOGLE_SCRIPT_URL in src/config.ts, then redeploy the website.

If you change the script later: Deploy > Manage deployments > Edit > Version: New version. The URL stays the same.
