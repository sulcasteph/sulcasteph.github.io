# Steph OS

My portfolio, built as a small app with rooms instead of one long page.

**Live:** https://sulcasteph.github.io

Built with React and Vite. No UI library: the layout, animations, characters, and record sleeves are all CSS and SVG. The Jukebox is a playable two-deck DJ board with no audio files: the browser plays every note live with the Web Audio API.

## How it works

- `src/App.jsx` remembers which room you are in and shows the matching component.
- `src/rooms/` has one file per room.
- `src/data/` holds the content. Adding a project or a dish means editing a list, not the layout.
- `src/components/` has the pieces rooms share: top bar, bottom bar, room header, characters.
- `src/music.js` is the music engine, `src/useDecks.js` connects it to the buttons, and `src/data/tracks.js` holds the songs.
- `.github/workflows/deploy.yml` builds and publishes the site on every push to `main`.

## Run it

```bash
npm install
npm run dev
```



