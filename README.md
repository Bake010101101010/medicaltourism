# NNMC International — Medical Tourism Frontend (Fixed)

## Install
```bash
npm install
```

## Run
```bash
npm run dev
```

If you previously edited files, delete cache:
- stop dev server
- delete `node_modules/.vite` folder (optional)
- restart `npm run dev`

This build fixes:
- Tailwind `bg-background` @apply error (removed @apply and added token colors)
- Duplicate exports in Select/Accordion
