# See2Eat × Texas Burgers — Asset & Content Audit

## Website contents
- `index.html` — responsive menu homepage.
- `assets/css/style.css` — styling and mobile layouts.
- `assets/js/app.js` — menu rendering, filters, navigation and 3D viewer.
- `data/menu.json` — menu items and deals transcribed from the supplied Word document.
- `assets/images/` — supplied logo, food photographs and page renders from the supplied promotional PDF.
- `assets/models/` — supplied USDZ models and converted GLB versions.

## Menu transcription
- 8 priced individual menu entries included across Burgers, Rolls, Fries and Other Items.
- 24 deals included: 13 Special Deals & Combos, 2 Single Person Deals, 5 Value Deals and 4 Family Deals.
- Deals are shown before individual menu items. The Texas Double Decker Deal is first, followed by Dallas Zinger Got Wings Deal, then the remaining deals.
- Prices follow `Texas_Burgers_Menu_and_Deals_Updated.docx`, not older promotional artwork.

## Food photograph and model matching
| Menu item | Supplied photo | Supplied 3D model |
|---|---|---|
| Dallas Burger | `dallas burger.png` | Dallas burger |
| Houston Burger | `houston burger.png` | Houston burger |
| Smoke House Burger | `smoke house burger.png` | Smoke House burger |
| Corpus Burger | `corpus grill burger.png` | Corpus grill burger |
| Marfa Roll (Pitta) | `Marfa roll.png` | Marfa zinger roll |
| Elpaso Fries | `elapso fries.png` | Elpaso fries |
| Elpaso Fries with Chicken Chunks | `elpaso with chicken chunks.png` | Elpaso fries with chunks |
| Super Delicious Wings (4 Pieces) | `4 pc wings.png` | 4 pcs chicken wings |

Additional deal-component models supplied: Cola Next 300 ml and Cola Next 1 litre. No supplied 345 ml or 1.5 litre drink model was found.

The model archives contain USDZ and OBJ assets. OBJ assets were converted to GLB for browser-based viewing; original USDZ files are retained for compatible Apple Quick Look AR. Conversion was performed from the provided OBJ/MTL/texture files.

## AR limitations — important
- Individual 3D previews are available for the eight listed menu items above.
- The website does **not** claim complete deal AR scenes. The provided assets do not cover all deal components and variants. In particular, no Double Decker model, Houston Double Decker model, Grilled Chicken Burger model, salty-fries model, 345 ml drink model or 1.5 litre drink model was supplied.
- The wings archive is explicitly a 4-piece model, while Dallas Zinger Got Wings Deal specifies 6 pieces. It was not duplicated or represented as a complete six-piece deal.
- Deal cards therefore identify that a complete deal AR model has not been supplied, rather than opening a misleading single-item model.
- AR requires a compatible phone/browser and HTTPS hosting. Interactive 3D viewing is the fallback.

## Source discrepancies requiring confirmation
1. The Word document's paragraph section lists **Deal 1 — Rs. 450** as 1 Dallas Crispy Zinger Burger + 1 Salty Fries + 1 Drink (345ml), and **Deal 2 — Rs. 500** as 1 Dallas Zinger Burger + 1 Elpaso Loaded Fries + 1 Drink (345ml), available at Gulistan-e-Johar.
2. The Word document's Value Deals table separately lists **Deal One — Rs. 450** as 2 Dallas Zinger Burgers and **Deal Two — Rs. 450** as 1 Dallas Burger + 1 Elpaso Fries. These have been retained as separate entries and labelled as Value Deals; no attempt was made to reconcile them.
3. The Word document references Double Decker Burgers and Houston Double Deckers in deals, but no corresponding individual priced menu entry or matching 3D model is provided.
4. The individual menu list has no price or separate entry for a Double Decker Burger.
5. The PDF promotional artwork contains older/struck-through prices on some posters. The website uses the Word document's prices as instructed.

## Restaurant contact details
- Phone number visible on supplied promotional artwork: **0341-111-6-111**.
- Website printed on artwork: **texasburgers.pk**.
- No email address could be identified in the supplied Word document or promotional PDF renders. No email has been invented.
- The supplied artwork also shows social/QR elements; they were not converted into website links because their exact destinations could not be verified from the files.

## Supplied assets not assigned to a menu item
Four WhatsApp JPEG images were present in the archive. They are retained in `assets/images/` but were not assigned to menu items because their correspondence was not clear from filenames alone. They can be reviewed and mapped after confirmation.

## Deployment and production checks
- Entry point is `index.html`; all local assets use relative paths.
- No Node.js or backend is required to render the menu.
- The model-viewer library is loaded from Google's public CDN; internet access is needed for the 3D viewer library.
- Upload the contents of this folder into the InfinityFree `htdocs` directory. Do not upload the parent folder itself if you want the domain root to open the menu.
- Enable/confirm HTTPS for `https://see2eat.site.je`; WebXR/AR requires a secure context.
- This is a static-site validation, not a live-device or live-hosting test. Test the uploaded site on a recent Android phone and an iPhone before publishing QR codes.


## User clarification — Double Decker burger identification

The user confirmed that **Houston Burger** and **Smoke House Burger** are the two Double Decker burger varieties.

The menu data has been updated to classify both items as `Double Decker Burger` (`doubleDecker: true`), and both now display a Double Decker label on their individual menu cards. Their supplied individual 3D models remain matched to their respective menu items.

The Texas Double Decker Deal's source wording is still “Any 2 Double Decker Burgers.” This means its eligible burger choices are Houston Burger and Smoke House Burger. The deal's complete combined AR scene is still not built; the existence of two individual models does not itself constitute one combined deal scene.


## Confirmed Double Decker varieties and deal combinations — updated 10 December 2026

The user confirmed that the two Double Decker burger varieties are **Houston Burger** and **Smoke House Burger**. Both individual menu entries are marked `Double Decker Burger` in `data/menu.json` and carry the Double Decker label on the menu.

The following explicit combinations are displayed in the website:
- **Texas Double Decker Deal (Rs. 699):** 2 × Houston; 1 × Houston + 1 × Smoke House; or 2 × Smoke House.
- **Duo Deal:** the same three two-burger combinations.
- **Family Deal 3:** the same three two-burger combinations.
- **Family Deal 2 (any 4 Double Deckers):** 4 Houston; 3 Houston + 1 Smoke House; 2 Houston + 2 Smoke House; 1 Houston + 3 Smoke House; or 4 Smoke House.

The individual Houston and Smoke House GLB/USDZ models are present and matched. **No combined two-burger or four-burger deal scene has been created in this package.** The website therefore displays the confirmed combinations but leaves the complete-deal AR action unavailable rather than showing one burger as if it were the full deal.

## Updated deployment guide
`README.txt` now contains step-by-step InfinityFree upload instructions, SSL/HTTPS setup guidance, optional local preview instructions, post-upload testing, and QR-code creation steps.


## Current deployment

This package is configured for GitHub Pages. Follow `GITHUB_PAGES_GUIDE.txt`; older InfinityFree deployment notes elsewhere in prior package versions no longer apply.
