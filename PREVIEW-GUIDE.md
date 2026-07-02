# Preview the JT Homes website on your Windows laptop

A step-by-step guide for a non-technical user. Goal: see the website running on your own
computer at `http://localhost:3000` before deploying it. Takes ~10–15 minutes the first time.

---

## STEP 1 — Install Node.js (one time only)

Node.js is the free program that runs the website on your computer.

1. Open your web browser and go to: **https://nodejs.org**
2. Click the big button that says **"LTS"** (it may read something like "20.x.x LTS" or "Download for Windows"). LTS = the stable version.
3. When the file finishes downloading (bottom of your browser), **double-click it** to open the installer.
4. Click **Next** → check **"I accept"** → **Next** → **Next** → **Install**. If Windows asks "Do you want to allow this app to make changes?", click **Yes**.
5. Click **Finish**.
6. **Restart your laptop** (this makes sure Windows recognizes the new program). One time only.

---

## STEP 2 — Open the website folder

1. Open **File Explorer** (the yellow folder icon on your taskbar).
2. Go to: **Documents → Construction → JT Homes Website → site**
3. You should see files like `package.json`, `README.md`, and folders named `app`, `components`, `public`.
   - ⚠️ Make sure you are in the **`site`** folder (the one with `package.json`), not the folder above it.

---

## STEP 3 — Open the command window IN that folder

1. While you're inside the **site** folder, click once in the **address bar** at the top of File Explorer
   (where it shows the folder path). The text will highlight.
2. Type **`cmd`** and press **Enter**.
3. A black window (Command Prompt) opens. The line should end with `...\JT Homes Website\site>` —
   that confirms you're in the right place.

---

## STEP 4 — Install the website's parts (one time, ~3–5 min)

1. In that black window, type exactly:
   ```
   npm install
   ```
   and press **Enter**.
2. Wait. You'll see lots of text scroll and a progress spinner. When it's done it returns to the
   `...site>` prompt. (A few yellow "warning" lines are normal — ignore them.)

---

## STEP 5 — Start the preview

1. Type exactly:
   ```
   npm run dev
   ```
   and press **Enter**.
2. After a few seconds you'll see something like:
   ```
   ▲ Next.js 14.2.5
   - Local:   http://localhost:3000
   ✓ Ready
   ```

---

## STEP 6 — View the site

1. Open your web browser.
2. In the address bar type: **http://localhost:3000** and press **Enter**.
3. The JT Homes website appears. 🎉 Scroll through every page using the top menu.
   - Tip: while the preview is running, if we change the site, the page updates automatically.

---

## STEP 7 — Stop / restart the preview

- **To stop:** click the black window, hold **Ctrl** and press **C**. If it asks
  "Terminate batch job (Y/N)?", type **Y** and press Enter.
- **To start again later:** repeat **Step 3** (open `cmd` in the `site` folder) then type `npm run dev`.

You do **not** need to repeat Steps 1 and 4 again — only the first time.

---

## Common errors & how to fix them

**"'npm' is not recognized as an internal or external command"**
→ Node.js isn't installed yet, or the laptop wasn't restarted after installing. Do Step 1 again and
   restart the laptop. Then open a **new** command window.

**"Could not read package.json" / "ENOENT package.json"**
→ You're in the wrong folder. Make sure the black window's prompt ends with `...\JT Homes Website\site>`.
   Redo Step 3 from inside the **site** folder.

**"'next' is not recognized" or "Cannot find module 'next'"**
→ You skipped Step 4. Type `npm install`, wait for it to finish, then `npm run dev` again.

**"Port 3000 is already in use"**
→ Something else is using that address. Either close it, or run the preview on a different port:
   ```
   npm run dev -- -p 3001
   ```
   then open **http://localhost:3001**

**The page shows but says it's loading fonts / a build error mentions the network**
→ The first run downloads brand fonts. Make sure you're connected to the internet, then stop
   (Ctrl + C) and run `npm run dev` again.

**I filled out the contact form and got an error**
→ That's expected during preview. The form only sends email after we add the free Resend key
   (see README, Section 3). Everything else previews normally.

**Images or logo don't appear**
→ Confirm you launched from the **site** folder. The photos live in `site/public/photos`.

**The black window closed by accident**
→ No harm done. Reopen it (Step 3) and run `npm run dev` again.

---

## When you're happy with the preview
Tell me, and I'll walk you through putting it online (GitHub → Vercel → your domain) and turning on
the contact-form email. See the main `README.md` for the deployment steps.
