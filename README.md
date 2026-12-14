# THEABDOINC portfolio
**Run locally:** open a terminal in this folder and run `python3 -m http.server 8000`, then visit http://localhost:8000
**Logo:** put `theabdoinc logo.jpg` in `assets/logo/` (shown next to the name in the header, loader and favicon-style spots). To use another file, edit `CONFIG.logo` in `js/main.js`.
**Photos:** put files in `assets/Photo/` (14514.png, 14515.png, 16024.png). Add new ones to the `PHOTOS` list in `js/gallery.js`.
**Viewport videos:** `assets/viewport/` (15089.mp4, 15274.mp4); list is `VIEWPORT` in `js/gallery.js`.
**Renders:** `assets/renders/`; list and categories are `RENDERS` in `js/gallery.js`. Add a project by adding `['file.mp4','Category']`. Filters build themselves from the categories.
**Phone, email, social links, form:** edit `CONFIG` at the top of `js/main.js`. With no `formEndpoint` the form opens the visitor's email app; set a Formspree-style URL to send directly.
