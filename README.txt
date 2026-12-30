AC STUDIO — Static website source

Pages
- index.html     Home page. The "Download" button beside the game cover opens download.html.
- download.html  Download page: video + 8 screenshots, Download button, Donate button, game description.

Edit the links (js/config.js)
- downloadUrl: the GitHub Release file of the game.
- donateUrl:   paste your donation link here. While empty, the Donate button shows "coming soon".

Add your video and screenshots
- media/videos/trailer.mp4       the video (shown first, large)
- media/images/1.jpg ... 8.jpg   up to 8 screenshots (.png / .webp also work)
No code changes needed: the page finds the files by name. Missing files are skipped.

Game description
- Edit the text inside <section class="about"> in download.html.

Run locally: use a local server (for example "python3 -m http.server") and open /download.html.
