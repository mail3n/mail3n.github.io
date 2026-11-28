# Mailen Cruz — Environment Art Portfolio

A static, responsive portfolio site built with HTML, CSS, and vanilla JavaScript. It is set up to publish directly from this repository with GitHub Pages and has no build step or paid service dependency.

## Project files

```text
.
├── index.html
├── README.md
├── .nojekyll
├── .github/workflows/deploy.yml
└── assets/
    ├── css/styles.css
    ├── data/projects.js      # edit portfolio and archive content here
    ├── images/               # replace the labeled SVG placeholders
    ├── js/main.js
    ├── videos/README.md      # optional local video guidance
    └── resume.pdf            # add your PDF here
```

Optional local video files can be kept in `assets/videos/`; instructions are in that folder. The video section currently expects YouTube or Vimeo URLs in the project data.

## Replace the placeholders

1. Put your portfolio images in `assets/images/`. Use optimized JPG, PNG, WebP, or SVG files. Keep individual image files reasonably small so the site loads quickly.
2. Open `assets/data/projects.js`. Edit the project title, description, year, tools, image paths, image descriptions, and project link. Each `images` array entry appears in the keyboard-accessible image viewer. Add or remove objects in `PORTFOLIO_PROJECTS` and `PORTFOLIO_ARCHIVE` to grow the portfolio.
3. Replace the featured Dragon Kisser placeholder (`assets/images/dragon-kisser-cover.svg`) with artwork you have permission to publish. Keep the path or update its references in `index.html` and `assets/data/projects.js`.
4. Add your resume PDF at `assets/resume.pdf`. The “Download resume” button already points to that path.
5. To show a video, add a `videoUrl` property to a project in `assets/data/projects.js`. YouTube, youtu.be, and Vimeo URLs are supported. The first project with a supported URL becomes the featured video; additional videos appear below it. The embeds are loaded from YouTube/Vimeo, so viewers need an internet connection and those providers may receive standard embed requests.
6. Update the artist details and social/contact links in `index.html` if they change. The contact link uses `mailto:` and does not need a form backend.

The included SVG artwork is original placeholder art intended to make the design visible before you add your own work. Replace it before publishing a final portfolio. Make sure you have rights to publish every image and video.

## Preview locally

Open `index.html` directly in a browser for a quick look. For a local web server, run one of these commands from the repository root:

```sh
python -m http.server 8000
```

Then open `http://localhost:8000`. If you use another server, serve the repository root so the relative `assets/...` paths resolve correctly.

## Publish with GitHub Pages

1. Create a GitHub repository and add these files to its root. Push the default branch as `main`. If your repository uses a different branch, change `main` under `on.push.branches` in `.github/workflows/deploy.yml`.
2. In the repository, open **Settings → Pages** and select **GitHub Actions** as the build and deployment source.
3. Push to `main` or run **Deploy portfolio to GitHub Pages** from the repository’s **Actions** tab. The workflow uploads the repository root and deploys it. GitHub shows the published URL in the workflow run and in **Settings → Pages**.

All paths in the site are relative, so they also work when GitHub Pages serves the repository as a project site under `username.github.io/repository-name/`.

## Features

- Responsive navigation and layouts for phone, tablet, and desktop
- Intro loading screen with an enter button and automatic dismissal
- Project category filters and image cards that enlarge on hover
- Image viewer with previous/next controls, Escape to close, and arrow-key navigation
- Reduced-motion styling, keyboard focus indicators, alt text, and skip link
- Responsive YouTube/Vimeo embeds configured through the project data
- Contact links and direct resume download
