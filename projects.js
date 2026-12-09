/* PORTFOLIO PROJECTS — add and edit projects here.
   TO ADD A PROJECT: copy one object from the future editor, including its
   trailing comma, and paste it directly below the PASTE marker inside the array.
   To edit an existing project, replace its object, not the whole array.
   You can also replace the whole file with the editor's full-file export.

   FIELD GUIDE
   id: unique lowercase identifier (letters, numbers, hyphens); used in URL.
   title, year, format, description: text displayed in the gallery and entry.
   categories: list of sidebar/filter names. A project can have multiple.
   tags: searchable keywords; click a tag to filter the gallery.
   thumbnail, hoverImage, hero: {"src":"assets/folder/file.jpg","alt":"Description","caption":"Optional caption"}.
   Upload images to GitHub in the indicated folders; case-sensitive filenames.
   featured: true moves item first; published: false hides it but is NOT private.
   sample: true shows a sample label. Set false only when ready.
   links: [{"text":"Try it","url":"https://example.com","primary":true}].
   relatedPosts: journal entry IDs.

   CONTENT BLOCKS — add, remove and reorder objects inside content.
   {"type":"heading","id":"overview","text":"Overview"} — level 2, section link.
   {"type":"heading","level":3,"text":"Subheading"} — smaller heading.
   {"type":"text","text":"Your paragraph.\n\nSecond paragraph."}
   {"type":"image","src":"assets/my-project/photo.jpg","alt":"Description","caption":"Caption","width":"full"}
   Width may be small, medium or full. Click a displayed image to open full size.
   {"type":"gallery","columns":2,"images":[{"src":"assets/my-project/photo.jpg","alt":"Description","caption":"Caption"}]}
   {"type":"video","url":"https://www.youtube.com/watch?v=VIDEO_ID","caption":"Optional"}
   Paste an ordinary YouTube (including Shorts) or Vimeo link; embed is generated.
   {"type":"columns","left":[{"type":"text","text":"Left"}],"right":[{"type":"text","text":"Right"}]}
   {"type":"link","text":"Visit project","url":"https://example.com"}
   {"type":"quote","text":"Quote","credit":"Source"}
   {"type":"code","text":"Code to display (never executed)","language":"javascript"}
   {"type":"divider"}
   For a diagram, use an image block (PNG or SVG). No HTML is required.
   Use JSON-style double quotes; escape quotes inside strings as \".
   Do not upload private drafts to a public repo, even if published:false.
*/
window.PORTFOLIO_PROJECTS = [
  // >>> PASTE NEW PROJECTS BELOW THIS LINE <<<

  // >>> END OF NEW PROJECT SECTION <<<

  // EXISTING PROJECTS — this is the only sample project.
  {
    "id": "bubble-pop",
    "title": "Bubble Pop",
    "year": "2026",
    "format": "Interactive phone experience",
    "categories": [
      "Interactive Media"
    ],
    "tags": [
      "Creative Coding",
      "Collaboration",
      "Interaction Design"
    ],
    "description": "A temporary creative ecosystem. [Replace this sample description with your own overview.]",
    "thumbnail": {
      "src": "assets/bubble-pop/thumbnail.jpg",
      "alt": "Collective and Anonymous drawing interfaces"
    },
    "hoverImage": {
      "src": "assets/bubble-pop/anonymous.jpg",
      "alt": "Anonymous prompt response"
    },
    "hero": {
      "src": "assets/bubble-pop/hero.jpg",
      "alt": "Participants using Bubble Pop",
      "caption": "Temporary crop from your presentation. Replace with your original photograph."
    },
    "featured": true,
    "published": true,
    "sample": true,
    "links": [
      {
        "text": "Try Bubble Pop",
        "url": "https://nyxsywyxsy.github.io/Bubble-Pop/",
        "primary": true
      }
    ],
    "relatedPosts": [
      "sample-journal"
    ],
    "content": [
      {
        "type": "heading",
        "id": "overview",
        "text": "Overview"
      },
      {
        "type": "text",
        "text": "[Write your project overview here. Explain the concept, how people participate, and how the two modes differ.]"
      },
      {
        "type": "video",
        "url": "",
        "caption": "[Add your own 10–20 second experience video. Paste a YouTube or Vimeo URL.]"
      },
      {
        "type": "gallery",
        "columns": 2,
        "images": [
          {
            "src": "assets/bubble-pop/collective.jpg",
            "alt": "Collective drawing interface",
            "caption": "Collective — shared drawing. Replace caption with your own words."
          },
          {
            "src": "assets/bubble-pop/anonymous.jpg",
            "alt": "Anonymous drawing interface",
            "caption": "Anonymous — discovery and contribution. Replace caption with your own words."
          }
        ]
      },
      {
        "type": "heading",
        "id": "development",
        "text": "Development"
      },
      {
        "type": "columns",
        "left": [
          {
            "type": "image",
            "src": "assets/bubble-pop/demo.jpg",
            "alt": "Phase 1 prototype",
            "caption": "Original demo — image from the presentation."
          },
          {
            "type": "heading",
            "level": 3,
            "text": "Phase 1 / Original demo"
          },
          {
            "type": "text",
            "text": "[Describe the first prototype and what the initial testing taught you.]"
          }
        ],
        "right": [
          {
            "type": "image",
            "src": "assets/bubble-pop/playtest-1.jpg",
            "alt": "First playtest",
            "caption": "Playtest 1 — image from the presentation."
          },
          {
            "type": "heading",
            "level": 3,
            "text": "Playtest 1"
          },
          {
            "type": "text",
            "text": "[Explain what participants did, what you learned and what changed.]"
          }
        ]
      },
      {
        "type": "heading",
        "level": 3,
        "text": "Playtest 2 and final refinements"
      },
      {
        "type": "text",
        "text": "[Add findings from Playtest 2, the changes you implemented, and the final version.]"
      },
      {
        "type": "heading",
        "id": "technical",
        "text": "Technical"
      },
      {
        "type": "text",
        "text": "[Explain how the phones communicate, and what tools and methods you used.]"
      },
      {
        "type": "image",
        "src": "",
        "alt": "Technical system diagram",
        "caption": "[Upload your system diagram and add its file path here.]"
      },
      {
        "type": "link",
        "text": "View project code on GitHub",
        "url": "https://github.com/nyxsywyxsy/Bubble-Pop"
      }
    ]
  },
];
