# SkillSwap — capstone presentation

A cartoon-style, animated slide deck for the SkillSwap capstone project.
Plain HTML/CSS/JS, no build step, works offline (fonts are bundled).

## Controls
| Key | Action |
| --- | --- |
| `→` `Space` `PageDown` | Next slide |
| `←` `PageUp` | Previous slide |
| `N` | Toggle speaker notes |
| `O` | Slide overview |
| `F` | Fullscreen |
| `Home` / `End` | First / last slide |

Open a specific slide with `index.html#6`. The deck has 22 slides. On slide 7 you can click Pass / Interested.

## Edit
- Team names and roles: search `Meet the Team` in `index.html`.
- The QR code is an inline SVG pointing to the GitHub repo (it appears on slides 2, 5 and 22).
- Slide text and speaker notes (`data-notes`) live in `index.html`.
- Colors are CSS variables at the top of `styles.css`.

## Host on GitHub Pages
1. Create a new repo (e.g. `skillswap-slides`) and upload these files.
2. Settings → Pages → Source: *Deploy from a branch* → `main` / `(root)`.
3. Visit `https://<your-username>.github.io/skillswap-slides/`.

Preview locally: `python3 -m http.server 8000` then open http://localhost:8000
