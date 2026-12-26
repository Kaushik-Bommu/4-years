# Our Little Universe

An intimate, interactive digital scrapbook celebrating four years across India and Georgia.

## Running Locally

```bash
npm install
npm run dev
```

## Personalizing Your Gift

1. **Replace Photos**
   Drop your own photographs into `public/photos/` using the same filenames (`01-late-night-call.jpg` through `09-waiting-suitcases.jpg`), or change the `image` paths inside `src/data/memories.js`.

2. **Edit Titles, Dates, Captions & Letters**
   Every piece of text — including the opening screen, hero titles, all nine memory letters, signatures, and the closing letter — lives cleanly in `src/data/memories.js`.

3. **Add Your Song (Optional)**
   Place an MP3 file at `public/music/our-song.mp3`. The floating music button in the bottom-right corner will automatically play your track. If no file is present, it gently plays a warm, built-in ambient felt-piano chord progression instead.

## Keyboard Shortcuts

- `Escape` — Close the open photograph & letter
- `←` / `→` — Move between memories while viewing a letter
