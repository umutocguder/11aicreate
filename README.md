<!-- Created by 11Hopem -->
# 11Takes

A shot builder for AI video and images. Describe the scene, choose camera move, lens, light and look: the page plays the move on a picture and writes the prompt to paste into your own video tool.

- **Live:** https://11takes.11hopem.com
- **Stack:** HTML and plain JavaScript modules, no framework. SwiftUI and Jetpack Compose drafts live in `ios/` and `android/`.

## What works

- 8 camera moves, 5 lenses, 8 kinds of light, 5 looks, 4 formats, video or photo.
- Notes that catch brand names, filler words and a second camera move in the scene text.
- Your own picture as the frame; it never leaves the device.
- A shot list kept in the browser, copied or downloaded as text.
- 12 sample shots, each one playing its own move.

11Takes does not generate video itself. The plans on the page are planned prices, nothing is on sale.

## Run it

```bash
npm start        # http://localhost:3000
npm run build    # copies web/src to public/src
npm run lint
npm test
npm run backup   # data/backups/
```

## Pictures

The stills in `public/shots/` are photographs under the Unsplash License (free commercial use, no credit required).

- `castle.jpg`: `images.unsplash.com/photo-1518709268805-4e9042af9f23`
- `dust.jpg`: `images.unsplash.com/photo-1563089145-599997674d42`
- `folds.jpg`: `images.unsplash.com/photo-1634017839464-5c339ebe3cb4`
- `forest.jpg`: `images.unsplash.com/photo-1448375240586-882707db888b`
- `harbour.jpg`: `images.unsplash.com/photo-1617814076367-b759c7d7e738`
- `nebula.jpg`: `images.unsplash.com/photo-1462331940025-496dfbfc7564`
- `oil.jpg`: `images.unsplash.com/photo-1550684848-fac1c5b4e853`
- `peak.jpg`: `images.unsplash.com/photo-1508739773434-c26b3d09e071`
- `storm.jpg`: `images.unsplash.com/photo-1534088568595-a066f410bcda`
- `tiger.jpg`: `images.unsplash.com/photo-1561731216-c3a4d99437d5`
- `valley.jpg`: `images.unsplash.com/photo-1506744038136-46273834b3fb`
- `waves.jpg`: `images.unsplash.com/photo-1618005182384-a83a8bd57fbe`

---
<a href="https://11hopem.com"><picture><source media="(prefers-color-scheme: dark)" srcset="public/assets/11hopem-on-dark.svg"><img src="public/assets/11hopem-on-light.svg" alt="Created by 11Hopem" width="194"></picture></a>

Copyright (c) 2026 11Hopem. All rights reserved.
