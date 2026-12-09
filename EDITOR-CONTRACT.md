# Portfolio / Portfolio-Editor data contract — schema v1

This is the shared interface for the future editor. No editor UI is shipped here.

## Files and safe import
- `settings.js`: `window.PORTFOLIO_SETTINGS = { ... };`
- `projects.js`: `window.PORTFOLIO_PROJECTS = [ ... ];`
- `journal.js`: `window.PORTFOLIO_JOURNAL = [ ... ];`
- Values use JSON-compatible strings, numbers, booleans, null, arrays and objects. Comments and trailing commas are allowed in the JS wrapper. Editor import must parse data safely (e.g. tokenize/strip comments and trailing commas while preserving quoted strings, then JSON.parse). Never execute imported JavaScript with eval or Function.
- Export full files with comments and the insertion markers. Single-entry export is a JSON object followed by a comma. No wrapping array for single entries. Preserve unknown fields on round trips. Validate unique IDs within each collection, categories and safe URL schemes. If a project ID changes, update relatedProjects; if a journal ID changes, update relatedPosts.
- Theme export replaces the CSS block from `/* THEME START */` through `/* THEME END */` inclusive. Keep all existing variable names. Fonts are separate. Validate HEX strings before exporting. Preserve the rest of the stylesheet.

## Project record
Required: `id` (lowercase alphanumeric hyphen slug), `title`. Recommended: `year`, `format`, `description`, `categories` (string array), `tags` (string array), `thumbnail`, `hoverImage`, `hero` (image objects or path strings), `published` (boolean), `featured` (boolean), `sample` (boolean), `links` (array of `{text,url,primary}`), `relatedPosts` (array of journal IDs), `content` (array of blocks).

## Journal record
Required: `id`, `title`. Recommended: `date` (YYYY-MM-DD), `category`, `tags`, `description`, `thumbnail`, optional `hero`, `published`, `sample`, `links`, `relatedProjects` (array of project IDs), `content`.

## Media / block fields
Image object: `{src,alt,caption,width}` (width = small/medium/full, optional).
- heading `{type:"heading",id,text,level}` (level 2 by default, 3 for subheading; runtime generates section anchors by position)
- text `{type:"text",text}`
- image `{type:"image",src,alt,caption,width}`
- gallery `{type:"gallery",columns,images:[image objects]}`
- video `{type:"video",url,caption}`
- columns `{type:"columns",left:[blocks],right:[blocks]}`
- link `{type:"link",text,url,primary}`
- quote `{type:"quote",text,credit}`
- code `{type:"code",text,language}` (displayed as escaped plain code)
- divider `{type:"divider"}`

Paths are relative to the portfolio root. For editor preview, local image selections can use raster data URLs (JPEG/PNG/WebP/GIF); exported public entries should use ordinary asset paths, and the user should upload the images separately. Never include private drafts, credentials or GitHub tokens in public exports. The editor may store drafts on its own browser origin, but must also provide backup export/import. Public site has no write API. The preview can reuse script.js and style.css, with in-memory data globals; previewing must not publish anything.
