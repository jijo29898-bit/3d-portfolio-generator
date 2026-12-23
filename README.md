# Depth — 3D Portfolio Generator

Create a responsive, animated portfolio website from simple form fields. Depth is an open source, browser-only tool suitable for students, designers, developers and professionals who want a customizable portfolio without setting up a framework.

## Features
- Live desktop and mobile previews
- Custom name, role, biography, skills, projects and contact links
- Three curated colour themes
- CSS 3D rotating initials cube and perspective project cards
- Animation toggle and reduced-motion accessibility support
- Export a standalone HTML file with all styles included
- No API keys, tracking, server, dependencies or account required

## Run
Open `index.html` in a modern browser, or serve this directory:

```sh
python3 -m http.server 8000
```

Open http://localhost:8000. Customize the sample content and click **Download website**. Open the downloaded HTML file locally, or publish it to any static web host.

## Deploy the generator on GitHub Pages
Select Settings → Pages → Deploy from a branch → main → / (root) → Save.

## Project format
Enter one project per line:

```
Warehouse dashboard | A tool to track stock and reorder points. | https://example.com
```

The URL is optional. Only HTTP and HTTPS external links are accepted. User content is escaped before it is embedded in the exported HTML.

## Privacy and limitations
The editor processes information locally and does not persist or send it to a server. Downloaded portfolios include whatever personal information you enter; share only what should be public. The application uses CSS 3D transforms, not WebGL or imported 3D models. It is an initial release with three themes and no image uploads, multi-page support or cloud storage.

## Tests
Node.js 18 or later:
```sh
node --test portfolio.test.js
```

## Contributing
Open an issue for bugs or suggestions. Pull requests are welcome, especially for accessibility, export reliability, new themes and compatibility. Include tests for changes to HTML generation.

## License
MIT. The initial implementation was created with AI assistance.
