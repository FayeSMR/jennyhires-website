# Local Solutions design version

Source reference: https://jennyhires-git-feat-web-maqueta-faye-jenny-hires.vercel.app/maqueta/solutions

This isolated design copy lives on `codex/solutions-local`. The reference repository is not yet connected. Styles, brand images, and other visible images were saved from the authenticated preview. Editable HTML and local-only interactions reproduce its layout; this is not the original application checkout.

Edit `solutions.html` for content and structure. The reference CSS files preserve its appearance; add future overrides in a separate stylesheet. `local-preview.js` handles local tabs, reveals, and the Ask Jenny preview. No chat messages or files are sent. Other-page links and booking links point to their original destinations.

Run from this worktree:

    python3 -m http.server 4174 --bind 127.0.0.1

Open http://localhost:4174/maqueta/solutions.html

Changes in this worktree stay local until publication is explicitly requested.
