# Image Triage Website

The static site for Image Triage at [image-triage.com](https://image-triage.com), served by GitHub Pages from `main` (the `CNAME` file
sets the custom domain). No build step: `index.html`, `styles.css` and `script.js` are the whole site.

## Downloads

The download buttons look up the newest release of `tylermcm/ImageTriage` that has each platform's file (`script.js`), so a new release
needs no change here:

| Tile | Release file it looks for |
|---|---|
| Windows | `*-win64.msi` |
| Mac with Apple Silicon | `*-macos-arm64.dmg` |
| Mac with Intel | `*-macos-x86_64.dmg` |
| Linux | `*-x86_64.AppImage` |

The visitor's own platform is marked, and the top button downloads it directly. Without the GitHub API (offline, rate-limited) every
link still goes to the releases page.

## Screenshots

`assets/screens/` holds screenshots of the real app (1600 and 2000 px wide, WebP), taken on a sample shoot after a real cull. The sample
photos are by Unsplash photographers (via Lorem Picsum, free to use) and the RAW in the editor shot is from raw.pixls.us (CC0).
`assets/og-image.jpg` is the picture link previews show.

## Preview locally

```bash
python3 -m http.server 8000
```

Then open http://localhost:8000.
