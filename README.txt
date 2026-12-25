AC STUDIO — Static website source

Run locally:
- Open index.html directly in a modern browser, or use a local server for best practice.
- All supplied original artwork is in assets/images and is used without redesign.

Files:
index.html, css/style.css, js/main.js, assets/images/*

Interaction notes:
- Navigation menu links anchor to Home, Our game, About us, Contact.
- Team icon scrolls to About.
- Hero background has mouse parallax.
- Scroll reveal, hover states, wave motion, and fixed email button are included.
- Responsive layout and reduced-motion preference supported.

Game download button:
- Put the game file (e.g. Legend-of-Ario.zip) in the downloads/ folder. The button under the game banner finds it automatically.
- If the file is bigger than 100 MB, publish it as a GitHub Release asset instead; the button uses the latest release when downloads/ is empty.
- Custom domain? Set REPO = 'github-user/repo-name' at the top of js/download.js.
