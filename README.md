# Jovan Jovanović · DevOps portfolio

[Visit the portfolio](https://jocanijezmaj.github.io/) or press `/` on the site to explore the simulated terminal. Try `whoami`, `work`, `credentials` or `kubectl get pods`. The terminal has a fixed set of local commands and no shell access.

## How it works

- [index.html](index.html) holds the profile, client work, timeline, skills, credentials and education.
- [stack.js](stack.js) draws the isometric cluster with SVG. The illustration and [styles](style.css) respect reduced motion preferences.
- [terminal.js](terminal.js) and [terminal.css](terminal.css) provide the keyboard-accessible command dialog.

GitHub Pages serves the root of `main`. No build step, package installation or external API is needed. To preview changes locally, run `python -m http.server 8000 --bind 127.0.0.1` in the repository and open [localhost](http://127.0.0.1:8000/).

## Assets

Space Grotesk and IBM Plex Mono are self-hosted via Fontsource. See the [Space Grotesk](fonts/space-license.txt) and [IBM Plex Mono](fonts/plex-license.txt) licenses. AWS certification badges link to the individual credentials on Credly. Technology and social icons come from [Simple Icons](https://simpleicons.org/) under [CC0](icons/license.md). Trademarks belong to their respective owners.
