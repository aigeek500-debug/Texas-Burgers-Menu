SEE2EAT × TEXAS BURGERS — GITHUB PAGES WEBSITE
================================================

WHAT THIS PACKAGE CONTAINS
--------------------------
- index.html — website entry point.
- assets/css/style.css — responsive futuristic red-and-black Texas burger styling.
- assets/js/app.js — menu rendering, category navigation and 3D/AR viewer.
- data/menu.json — menu items, prices, deals and Double Decker combinations.
- assets/images/ — restaurant logo, food photographs and original deal posters.
- assets/models/ — supplied GLB and USDZ 3D models.
- .nojekyll — tells GitHub Pages to publish all assets as-is.

WEBSITE ORDER
-------------
1. AR food menu (first).
2. Deals with promotional pictures.
3. Deals without pictures, shown as designed text-only cards.
4. Footer: Powered by See2Eat, +92 323 2955440, see2eatt@gmail.com.

PUBLISH USING GITHUB PAGES — STEP BY STEP
-----------------------------------------
A. Create your GitHub account
1. Visit https://github.com and sign in, or create an account.
2. Verify your email if GitHub asks you to.

B. Create a repository
1. Click the + icon in the top-right corner, then choose “New repository”.
2. Give it a name, for example: texas-burgers-menu.
3. Choose Public (the simplest option for a free GitHub Pages site).
4. You may leave “Add a README” unchecked.
5. Click “Create repository”.

C. Upload the website files
1. Extract See2Eat_Texas_Burgers_GitHub_Pages.zip on your computer.
2. Open the extracted folder. You should see index.html, assets, data and .nojekyll.
3. In your new GitHub repository, click “Add file” → “Upload files”.
4. Drag the CONTENTS of the extracted folder into the upload area.
   IMPORTANT: index.html must be at the repository root, not inside an extra nested folder.
5. Wait for the upload to finish. The 3D model files are large, so allow time.
6. In “Commit changes”, enter a message such as “Upload See2Eat menu website”.
7. Click “Commit changes”.

D. Turn on GitHub Pages
1. In the repository, open “Settings”.
2. In the left sidebar, choose “Pages” (under “Code and automation”).
3. Under “Build and deployment”, set Source to “Deploy from a branch”.
4. Set Branch to “main” and folder to “/(root)”.
5. Click “Save”.
6. Wait a few minutes and refresh the Pages settings page. GitHub will show your published URL.
   It will usually look like https://YOUR-USERNAME.github.io/texas-burgers-menu/

E. Test the live website
1. Open the GitHub Pages URL shown in Settings → Pages.
2. Check that the AR menu appears first and that all food photos load.
3. Open a food item and rotate its 3D model.
4. Check both the picture deals and the text-only deals.
5. Test the phone and email links in the footer.
6. Test the site on a real phone. AR requires HTTPS and a compatible device/browser.

F. Make future changes
1. Open the repository and select the file you want to change.
2. Click the pencil/edit icon, make your change, then commit it.
   For larger updates, use “Add file” → “Upload files” and upload the replacement files.
3. GitHub Pages republishes after each commit; wait a few minutes and refresh the site.

IMPORTANT GITHUB UPLOAD NOTE
---------------------------
GitHub's browser uploader has per-file size limits. If a model file is rejected, do not omit it silently.
Use GitHub Desktop (recommended for large batches) or Git command-line to commit the complete folder.
GitHub blocks individual files larger than 100 MB; the supplied models in this package are below that limit.

AR / 3D NOTES
-------------
- The 3D viewer library is loaded from Google's model-viewer CDN, so visitors need internet access.
- AR support depends on the device and browser. Compatible Android devices may use Scene Viewer/WebXR;
  iPhones generally use Quick Look with the included USDZ files.
- Only menu items with supplied matching models show a working individual 3D/AR preview.
- The deal cards do not claim to have combined deal AR models.
- This package has not been published to your GitHub account; you must complete the steps above.

MENU ACCURACY
-------------
Existing menu data and prices were retained from the supplied website package. Please confirm
current prices, availability, branch-specific restrictions and promotional terms with Texas Burgers
before public launch.

VISUAL UPDATE
-------------
This refresh uses a bold Texas Burgers red-and-black palette with warm golden accents.
The text-only deals heading is now “MORE FLAVOR. MORE FOR YOUR MONEY.” and the
supporting line is “Straight-up savings, stacked with flavor.” Existing menu data,
prices, promotional artwork, 3D models, and AR behavior are retained.
