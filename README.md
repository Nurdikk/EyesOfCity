# City Eyes — Almaty

Accessible city explorer built with HTML, CSS and vanilla JavaScript. Five curated destinations around Satbayev University are included in the current demo dataset. This project does not currently use a live places database.

## Run locally

- Open `index.html` with VS Code Live Server, or
- Run `START-WINDOWS.bat` if Python is installed.

For installable-app features, service workers, location and clipboard access, use **HTTPS** in production or `localhost` during development. Opening the HTML file directly with `file://` will not enable PWA installation/offline caching.

## Install on iPhone

1. Publish the project to an HTTPS host (for example, GitHub Pages or another static hosting provider).
2. Open the deployed address in **Safari** on the iPhone.
3. Tap **Share** → **Add to Home Screen**.
4. Enable **Open as Web App** if iOS shows that option, then tap **Add**.
5. Launch City Eyes from the new Home Screen icon.

The app shell (HTML, CSS, JavaScript and icons) is cached for repeat/offline launch after the first successful visit. OpenStreetMap tiles and pedestrian routing require an internet connection. iOS Safari does not consistently provide the Web Speech Recognition API; if voice input is unavailable, use the text command field. Text-to-speech availability depends on iOS settings and voices.

## Main functionality

- Search and filter pharmacies, clinics, public services and bus stops.
- Map with OpenStreetMap tiles.
- Walking route preview via the public OpenStreetMap routing service.
- Text commands, optional browser speech recognition and text-to-speech.
- High contrast and adjustable text size; preferences are saved locally.
- Place details, community accessibility tags and a copyable issue report.
- Responsive iPhone layout, safe-area spacing and standalone PWA metadata.

## Important limitations

- Five curated locations are hardcoded in `script.js`; the Overpass request helper is not used to load a live dataset.
- Coordinates are approximate building locations, not verified entrances. Opening hours and accessibility must be checked independently.
- Routes are estimates and are not verified for accessibility or crossing safety. Do not use them as sole mobility guidance.
- Issue reports are copied to the device; they are not submitted automatically.
- Map tiles and route calculations need internet access and third-party services.

## Project files

- `index.html` — page structure and PWA metadata
- `style.css` — desktop and mobile styles
- `script.js` — search, map, routing, accessibility and voice logic
- `manifest.webmanifest` — installable-app configuration
- `service-worker.js` — app-shell caching
- `icons/` — app icons, including the iOS Home Screen icon


## Routing and map reliability update

- The route engine validates coordinates and the returned GeoJSON/OSRM response before drawing a route.
- Temporary routing failures are retried once; cancelled or timed-out requests do not overwrite a newer route request.
- The pedestrian routing profile remains the dedicated FOSSGIS foot service; the app does not silently substitute car directions.
- If the pedestrian service is unavailable, the app offers the same origin and destination as a walking route in Google Maps.
- Map tiles now have two fallback providers and switch after repeated tile failures.
- The map recalculates its size and redraws tiles after iPhone page restoration, orientation changes, visibility changes, and viewport resizing.

External map and routing providers still require an internet connection. Public community routing services have no uptime guarantee. The fallback link opens Google Maps; it is not an offline route.
