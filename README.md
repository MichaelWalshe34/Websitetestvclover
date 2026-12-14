# Michael Dock-Walshe portfolio

A static portfolio for [michaelwalshe34.com](https://michaelwalshe34.com/). Pages use HTML and CSS. The case studies and written handover work without JavaScript. The theme switch and interactive PC Health Desk example use local JavaScript. The fictional example reads no device data.

## Structure

| Path | Purpose |
| --- | --- |
| `index.html` | Introduction, selected work, capabilities, experience, about and contact |
| `projects/index.html` | Project archive |
| `projects/<project-name>/index.html` | Individual case study |
| `404.html` | GitHub Pages fallback for an unknown URL |
| `assets/css/tokens.css` | Font declarations, colours, spacing and sizing |
| `assets/css/site.css` | Shared layout, components and responsive styles |
| `assets/fonts/` | Local WOFF2 fonts and their SIL Open Font Licence files |
| `assets/images/` | MDW mark, favicon, social preview, diagrams and PC Health Desk screenshots |
| `CNAME`, `.nojekyll` | Custom domain and static GitHub Pages configuration |
| `robots.txt`, `sitemap.xml` | Search crawler configuration and public page URLs |

## Preview locally

Open `index.html` to read the portfolio offline. To preview the custom error page with working navigation and styles, serve the site over HTTP.

Run from the repository root with Python installed.

```powershell
python -m http.server 8765 --bind 127.0.0.1
```

Open `http://127.0.0.1:8765/`. Use `/404.html` to preview the custom error page directly. The basic Python server uses its own response for missing paths.

## Edit the site

- Update the introduction, capabilities, experience and contact in `index.html`. Keep employment and training details specific and supported.
- Update a case study inside its project directory. If the summary changes, update its archive entry and the homepage entry where applicable.
- To add a project, copy a case study directory to a new lowercase, hyphenated name. Update the title, description, canonical URL, Open Graph fields, page headings, breadcrumb, project details and content. Add the URL to `sitemap.xml` and link it from `projects/index.html`. Feature it on the homepage if it belongs in selected work.
- Keep the case study’s problem, constraints, implementation, testing and limitations visible. Explain AI-assisted work when its contribution is known. Label simulations, diagrams and synthetic data where they appear.
- Edit palette and spacing in `assets/css/tokens.css`. Keep the owner name at Space Grotesk weight 500 in `.owner-name` and `.footer-name`. Use IBM Plex Sans for reading and IBM Plex Mono for compact metadata. Include the licence with any replacement font.
- Put optimised images in `assets/images/`. Set `width`, `height` and a meaningful `alt` in the HTML. Strip private metadata. Use `loading="lazy"` for images well below the fold. Keep the MDW mark’s geometry and original cyan intact.
- Update shared header and footer markup across all portfolio pages when changing navigation. Test the links at phone and desktop widths and use Tab to check focus order.

## Hosting

GitHub Pages serves the root of the `main` branch. Maintain `CNAME` and `.nojekyll` when deploying an approved change. Check the final tracked files and the Pages deployment before sharing the new version. Keep private working material outside the website repository.
