# Happy Birthday Celebration

A standalone vanilla HTML/CSS/JavaScript birthday website for Nobita.

## Run

Open `index.html` directly in a browser, or serve the folder with any static server.

## Personalize

Edit the `CONFIG` object at the top of `script.js`:

- `personName`: recipient name shown throughout the page.
- `celebrationISO`: birthday countdown target.
- `wish`: typing-animation birthday message.

The memory gallery uses local SVG artwork in `assets/`; replace those files with personal photos while keeping the same filenames, or update the image paths in `index.html`.

## Notes

GSAP and Three.js are vendored locally in `vendor/` so the page works without CDN access. Web Audio is user-triggered so autoplay remains disabled.
