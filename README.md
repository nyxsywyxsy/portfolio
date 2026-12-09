# Personal archive — Portfolio v1.0

A static personal portfolio and journal. No accounts, backend, database, external libraries or publishing credentials. The separate Portfolio-Editor will generate compatible content files; it is not part of this release.

## 1. Set up GitHub Pages

1. Create a public repository named `Portfolio` (not `Bubble-Pop`).
2. Extract the ZIP. Upload the contents of the ZIP to the root of the repository. `index.html` must be at the root, next to `style.css`, `settings.js`, `projects.js`, `journal.js` and `script.js`. Preserve `assets/bubble-pop/` with its images. Do not upload the ZIP itself.
3. Commit the files. In Settings → Pages, choose Deploy from a branch, `main`, `/ (root)`, then Save. If your branch has a different name, choose that branch.
4. Open the Pages URL GitHub displays. For your repository name it should be `https://nyxsywyxsy.github.io/Portfolio/`.
5. Click the sample project, journal, About, filters and mobile index. Test on another phone before submitting.

You can also open index.html locally with the other files beside it. Keep the file names and folder paths unchanged. The standalone preview provided separately is for review only; do not upload it instead of these files.

## 2. The only files you regularly edit

| File | What to edit |
| --- | --- |
| settings.js | Your name, headings, all routine interface labels, categories, about content, contact links, visibility options. |
| projects.js | Project entries and their content blocks. |
| journal.js | Journal entries and their content blocks. |
| style.css | Named colours between THEME START and THEME END, and font variables immediately below. |
| assets/ | Upload images, drawings, diagrams and thumbnails. |

`index.html` and `script.js` run the site. You normally never edit either. The sample text and images are deliberately marked as not final. Replace them before making this your public submission. Obtain permission before publishing identifiable participant photographs.

## 3. Add a new project

Open `projects.js`. Paste a new object (including its trailing comma) just below `// >>> PASTE NEW PROJECTS BELOW THIS LINE <<<`. The editor will later do the code generation. For now, copy the following:

```js
{
  "id": "my-new-project",
  "title": "My New Project",
  "year": "2026",
  "format": "Interactive artwork",
  "categories": ["Interactive Media", "Experiments"],
  "tags": ["Creative Coding"],
  "description": "Write a short project introduction.",
  "thumbnail": {"src": "assets/my-new-project/thumbnail.jpg", "alt": "Describe the thumbnail"},
  "hero": {"src": "assets/my-new-project/hero.jpg", "alt": "Describe the hero image"},
  "featured": false,
  "published": true,
  "sample": false,
  "links": [],
  "relatedPosts": [],
  "content": [
    {"type": "heading", "id": "overview", "text": "Overview"},
    {"type": "text", "text": "Write your project description here."}
  ]
},
```

Give each project a different ID, using lower-case letters, numbers and hyphens. Upload files to the indicated path, commit, and the site automatically creates its gallery card, category links, searchable tags and a shareable project page at `#project/my-new-project`. There is no extra HTML page to create. `featured:true` sorts projects first. Change the order in the array to reorder within the featured/non-featured groups. `published:false` hides a project from the public UI, but is NOT a privacy setting. Do not upload private drafts or sensitive information to a public repo.

For the first real Bubble Pop project, edit or replace the existing object with ID `bubble-pop` (do not add a duplicate). Set `sample:false` when it is complete. For the journal, paste the same kind of object in `journal.js`, using a date and category instead of year and project categories; see the example there. Shareable journal URLs use `#journal/entry-id`.

## 4. Categories and tags

Edit the `categories` list in settings.js. Projects can list any number of category names. The sidebar and filters include all categories used by published projects, even when you forgot to add them to the settings list. For a category rename, change it in both settings.js and the relevant project objects. To hide empty categories set `showEmptyCategories` to false. The future editor will handle renaming and updates together. Tags are free-form keywords; click a project's tag or search it from the gallery. Project search uses title, year, format, description, categories and tags.

## 5. Media and content blocks

Every project and journal entry has a `content` array. Copy any block from the clearly commented guide at the top of projects.js. Change the order of the objects to reorder content. Text uses plain strings (not HTML); `\n` inserts a line break. An image block accepts `src`, `alt`, `caption`, and `width` (`small`, `medium`, `full`). An image gallery contains an `images` array and optional `columns` (1–4). Use an image block for your technical diagram. A video block accepts a standard YouTube or Vimeo URL; videos load after the visitor clicks Load video. External video hosting and embedding permissions are required. A regular YouTube Shorts, watch, youtu.be or Vimeo video link is supported. Do not upload large video files to GitHub. `columns` blocks contain `left` and `right` arrays of blocks. Other types: heading, text, link, quote, code, divider. Level 2 headings create section navigation buttons; level 3 headings do not.

All image paths start at the repository root, e.g. `assets/bubble-pop/hero.jpg`. Case matters. Thumbnail and hero images can differ; `hoverImage` is optional. Gallery images open at full size. No images are generated by the website.

## 6. Colours and text

All colours are at the top of style.css, between the markers THEME START and THEME END. Replace only the HEX codes there. The 3 shadow/gloss tokens accept eight-digit HEX codes for transparency. The other CSS rules use those named variables. Font families are in the separate section immediately below. settings.js contains the site-wide text and labels, including filter names, status labels and empty-state messages. Content and captions live inside the individual project and journal objects. There is a static noscript fallback and fallback document metadata in index.html if you ever want to customize those too. The sample About text can be replaced in settings.js, and its optional aboutContent accepts all the same blocks.

## 7. Future editor compatibility

This is schema version 1. A separate editor will import and export the three data files and the named theme block. It can generate a single paste-ready entry or a complete file. Do not change the data file names or top-level globals unless you update both systems together. See EDITOR-CONTRACT.md for the exact format. The editor will not have access to GitHub credentials; publishing will always be your manual GitHub commit. Never upload unpublished private content to either repository. Nothing in this portfolio allows visitors to edit or publish projects.

## 8. Troubleshooting

- Blank content: check for a missing comma, quote or bracket in a data file. Restore the previous GitHub commit if needed.
- Missing image: verify spelling, case and the actual folder path. Use PNG, JPG, WebP or SVG files.
- Project missing: verify unique ID, title and published flag; check the selected filter.
- Category not updated: check exact spelling in settings.js and project categories.
- Video does not play: check the URL and whether the video host allows embeds. The sample has no actual video yet.
- GitHub still shows old site: check the Pages deployment status, then refresh.
