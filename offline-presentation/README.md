# RAMVERSE Offline Presentation Edition

Copy the contents of `USB/` to the presentation drive. Open `index.html` directly. The presentation uses a single classic script, embedded styles and data URLs for images and fonts. It needs no web server, browser extension or network connection.

## Rebuild from the repository

Use Node.js 22.9 or later. From the repository root, install the existing site dependencies with `npm ci` if needed. Then run

```sh
npm ci --prefix offline-presentation
npm run build --prefix offline-presentation
```

The build reads the site's map data, player, winding trail, 2D renderer, destination guides and styles. The offline browser adapter replaces Next.js navigation and image loading with local hash routes and embedded assets. The build writes only to `offline-presentation/USB/`. Rebuild after changing the website's map content.

## Presentation checks

Open the HTML file with networking and WebGL disabled. Check all nine stops, the loop, the guide links, the language switcher, zoom and panning, fullscreen and the resume code. On the target display, check text size and the browser's fullscreen behavior before the event.

The existing Journey images are illustrative artwork. NASA imagery attribution and the bundled software and font licenses are in `USB/LICENSES.txt` and embedded in the HTML. Confirm distribution rights for RAMVERSE artwork before sharing the package publicly.
