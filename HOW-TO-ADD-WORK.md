# How to add work and articles to this website

This site is plain HTML, CSS and JavaScript. There is no build step.
Edit a file, commit, and GitHub Pages publishes it.

## Add a new project (photo) to a category gallery

1. Choose the category folder for your photo:
   - `images/work/logo-design/`
   - `images/work/brand-identity/`
   - `images/work/social-media-design/`
   - `images/work/posters/`
   - `images/work/print-work/`
   - `images/work/website-design/`
   - `images/work/ai-assisted-visuals/`
2. Put your photo in that folder. Use a simple file name with no spaces,
   for example `ramadan-poster.jpg`. JPG or PNG both work.
   A landscape image around 1200 by 900 pixels looks best.
3. Open `assets/js/projects-data.js`.
4. Copy one whole project block (from `{` to `},`) and paste it at the
   TOP of the `PROJECTS` list. Newest projects go first.
5. Change the fields in your copied block:
   - `title`: the project name people will read
   - `category`: exactly one of `logo-design`, `brand-identity`,
     `social-media-design`, `posters`, `print-work`, `website-design`,
     `ai-assisted-visuals`
   - `image`: the path to your photo, for example
     `images/work/posters/ramadan-poster.jpg`
   - `alt`: one sentence describing the image, for accessibility and search
   - `description`: one or two honest sentences about the project
   - `year`: for example `2026`
   - `tools`: for example `["Photoshop", "Illustrator"]`
   - `recent: true` shows it in Recent Projects on the home page and
     the work page. Use `recent: false` for older work.
   - `featured: true` marks your best pieces.
6. Save the file and commit. The home page, work page and the category
   gallery all update from this one file. Nothing else needs editing.

The example projects in the list use placeholder artwork from
`assets/img/work/`. Replace them with real projects, then delete the
example blocks you no longer need.

## Replace the tool logo tiles with your PNG logos

Tool tiles (Photoshop, Illustrator and the rest) live in
`assets/img/tools/` as small SVG files. To use PNG logos instead:

1. Save your PNG in `assets/img/tools/`, for example `ps.png`.
   Square images look best; they display at 38 by 38 pixels.
2. In `index.html` and `about/index.html`, find `assets/img/tools/ps.svg`
   and change it to `assets/img/tools/ps.png`. Do the same for any
   other tool you replace (`ai` Illustrator, `id` InDesign,
   `ae` After Effects, `pr` Premiere Pro, `figma`, `html`, `css`,
   `ai-tool`).

## Add a new article

1. Copy an existing article file in `articles/`, for example
   `articles/logo-design-process.html`, and rename the copy to your new
   article slug, for example `articles/choosing-brand-colours.html`.
2. In the copy, change: the `<title>`, meta description, canonical link,
   Open Graph tags, the `<h1>`, the byline date, the article text, and
   the JSON-LD block (headline, description, url, dates).
3. Add a card for it in `articles/index.html` by copying an existing
   article card block and changing the link, title and summary.
4. Add its URL to `sitemap.xml` by copying a `<url>` block.
5. Optionally add it to the article list in `llms.txt`.
6. Commit. No other pages need to change.

## Everyday notes

- Keep file names lowercase with hyphens, no spaces.
- Write alt text for every image. It helps accessibility and search.
- Public copy rules: describe the work as graphic design with GCC
  market experience, serving GCC clients. Avoid wording that implies
  an unlicensed local business, a team structure, or a business base
  in any one country.
- The contact form opens the visitor's email app. It stores nothing.

## Recent Projects slides (home and work page)

Recent Projects shows ONE slide per category, in this order: Logos,
Brand identity, Social media, Posters, Print work, Website design,
AI-assisted visuals. For each category it picks the first project in
`PROJECTS` with `recent: true` in that category. So to change a slide,
add your new project at the top of the list with `recent: true` and set
the older example in that category to `recent: false`. The slide in the
centre of the screen lights up clear; slides away from the centre stay
dark. This works the same on mobile and desktop, in English and Arabic.

## Add a From my feed flip card

1. Put a square thumbnail in `images/feed/`, for example
   `images/feed/instagram-post.jpg`. JPG or PNG both work.
2. Open `assets/js/projects-data.js` and find `FEED_ITEMS` at the bottom.
3. Copy one block, paste it at the top of the list, and change
   `platform` (Instagram, Facebook, YouTube, Behance), `title`,
   `link` (the original post URL) and `thumbnail`
   (for example `images/feed/instagram-post.jpg`).
4. Save and commit. The card keeps the same square cube shape, the
   blurred thumbnail front, the flip animation, and the redirect to
   your link automatically. Nothing else needs editing.
