# i-Meditate Club IISc — Website

A simple website with no server and no database: plain HTML, CSS and JavaScript.
It runs free on GitHub Pages, Netlify or any web host.

## Where things are

```
index.html          Page layout (header, tabs, footer). Rarely needs editing.
css/style.css       Colours and fonts. Change the ":root" block to restyle.
js/content.js       ★ ALL text, updates, testimonials, forms, articles, coordinators, settings.
js/main.js          The logic that builds the pages. You normally don't edit this.
images/             Photos used on the site (home slideshow and local event photos).
```

---

## 1. Everyday updates (for everyone)

### Adding event photos — through Google Drive, no code needed
Once Drive is connected (section 3), the **Events** tab is built from the shared Drive folder:

```
Events/
  1 World Meditation Day/          ← a TAB on the Events page
     World Meditation Day 2026/    ← a SECTION titled "World Meditation Day 2026"
        photo1.jpg  photo2.jpg …   ← photos shown in that section
  2 Meditation Program/
  3 Meditation for Staff/
  4 International Yoga Day/
  5 Covid Programs/
  6 Outdoor Programs/
```

* **New event?** Open the right tab folder → New folder → name it (e.g. *Trek to Nandi Hills 2026*) → upload photos. It appears on the website within about 10 minutes.
* **New category tab?** Create a new folder directly inside *Events*.
* The number at the start of a folder name only sets the tab order; it is hidden on the website.
* Newer event folders are shown first.
* Photos are shown in order of file name.
* Only JPG/PNG/HEIC images are shown. Other files are ignored.
* To remove something, delete it from Drive.

### Changing text (updates, testimonials, forms, articles, coordinators)
Open `js/content.js`. Each part is labelled. To add an item, copy an existing `{ ... }` block, paste it below, and edit it. Keep the commas between blocks.

Example (a new latest update):
```js
{ date: "Dec 2026", title: "World Meditation Day 2026", text: "Join us on 21 Dec at …", event: "world-meditation-day" },
```

---

## 2. Publishing the website (one-time, free) — GitHub Pages

1. Create a free account at https://github.com (use a club email so it can be handed over).
2. Click **New repository**, name it e.g. `imeditate-iisc`, set it to **Public**, and create it.
3. On the repository page, click **Add file → Upload files**, drag in **everything in this folder** (index.html, css, js, images, README.md), then click **Commit changes**.
4. Go to **Settings → Pages**. Under *Branch*, choose `main` and `/ (root)`, then click **Save**.
5. After 1–2 minutes the site is live at `https://<your-username>.github.io/imeditate-iisc/`.

To update text later, open `js/content.js` on GitHub, click the ✏️ pencil, edit it, and click **Commit changes**. The site updates in about 1 minute.

**Even simpler alternative:** go to https://app.netlify.com/drop and drag this whole folder onto the page. You get a live link at once, and you can make a free account to keep it.

**A custom address** like `imeditate.iisc.ac.in` can be requested from IISc's IT/web team and pointed at GitHub Pages (Settings → Pages → Custom domain).

---

## 3. Connecting Google Drive (one-time, for the tech-savvy person)

1. **Make the folder.** In the club's Google Drive, create a folder `Events` with the six category folders inside it. A ready-made starter copy with all the current photos is in *Drive-starter-Events.zip*: unzip it and drag the folders into Drive.
2. **Share it publicly.** Right-click *Events* → Share → General access: **Anyone with the link → Viewer**. Sub-folders inherit this.
3. **Copy the folder ID.** Open *Events*. The address looks like `https://drive.google.com/drive/folders/1AbCdEf...` and the part after `/folders/` is the ID.
4. **Create an API key** (free):
   * Go to https://console.cloud.google.com, create a project (e.g. "imeditate-website").
   * **APIs & Services → Library**, search for **Google Drive API**, and click **Enable**.
   * **APIs & Services → Credentials → Create credentials → API key.**
   * Click the key → *Application restrictions*: **Websites**, add `https://<your-username>.github.io/*` (and your custom domain if any). *API restrictions*: **Google Drive API** only. Save.
     Restricting the key this way keeps other websites from using it, so it is safe to have it in the page.
5. **Paste both into `js/content.js`:**
   ```js
   driveGallery: {
     apiKey: "AIza...your key...",
     eventsFolderId: "1AbCdEf...folder id...",
   },
   ```
6. Commit. The Events tab now reads from Drive. If Drive can't be reached for any reason, the site automatically falls back to the photos in `images/`.

Volunteers who add photos only need **edit access to the Events folder**. They never touch the website.

---

## 4. Visitor counter (one-time)

1. Sign up free at https://counterapi.dev and create a **workspace** (e.g. `imeditate-iisc`).
2. In `js/content.js`, set `visitorCounter.workspace` to that name.
3. The footer shows the count. Each browser session counts once.

If the counter service asks for an API key for your workspace, make the counter **public** in its dashboard.

---

## 5. Changing the logo
The logo is currently the text "i-Meditate" (set in `js/content.js` → `club.name`).
When you have a logo image, put it at `images/logo.png` and ask for the header to show the image instead. It's a two-line change in `index.html`.
