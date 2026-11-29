# Portfolio

My personal site: work experience, projects, and photos. It's built with Next.js (App Router), React 19, and Tailwind CSS v4, and every page is a static, server-rendered component.

## Develop

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # production build
npm run lint
npm run format   # prettier + tailwind class sorting
```

## Editing content

All copy lives in `src/data`, so you rarely need to touch components:

| File                     | What it controls                                   |
| ------------------------ | -------------------------------------------------- |
| `src/data/site.js`       | name, handle, intro text, social links, resume URL |
| `src/data/experience.js` | work history cards                                 |
| `src/data/projects.js`   | project cards (image or video, stack, links)       |
| `src/data/photos.js`     | the "lens" photo gallery                           |

To add a photo or project screenshot, drop it in `src/assets/…` and import it in the data file. `next/image` then reads its size, generates responsive WebP versions, and adds a blur placeholder. Videos go in `public/videos` and are referenced by URL.

## Structure

```
src/
  app/          layout (fonts, metadata), page, global theme (globals.css), favicon
  components/   one file per section, plus HoverList.js (sliding highlight + cursor preview), ui.js and icons.js
  data/         content
  assets/       images processed by next/image
public/videos/  streamed project demos
```

Colours, the gray scale, font sizes and the hover "shake" animation are Tailwind theme tokens defined in `src/app/globals.css`.
