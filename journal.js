
/* JOURNAL — same content blocks as projects.js.
   Copy a new entry (including trailing comma) below the PASTE marker.
   id: unique lowercase slug; date: YYYY-MM-DD; category: one journal category.
   tags: keywords; thumbnail: optional image object; relatedProjects: project IDs.
   published:false hides an entry, but does NOT make its source private.
   sample:true marks this example. Delete it once you publish your own entry.
   See projects.js for image, video, columns, quote, code and other block examples.
*/
window.PORTFOLIO_JOURNAL = [
  // >>> PASTE NEW JOURNAL ENTRIES BELOW THIS LINE <<<

  // >>> END OF NEW JOURNAL SECTION <<<
  {
    "id": "sample-journal",
    "title": "Sample journal entry",
    "date": "2026-12-09",
    "category": "Process notes",
    "tags": [
      "Collaboration"
    ],
    "description": "[Write a short introduction to your journal entry here.]",
    "thumbnail": null,
    "published": true,
    "sample": true,
    "relatedProjects": [
      "bubble-pop"
    ],
    "content": [
      {
        "type": "heading",
        "id": "notes",
        "text": "Notes and reflections"
      },
      {
        "type": "text",
        "text": "[This is an example of the journal layout. Replace it with your own thoughts, images or links.]"
      },
      {
        "type": "quote",
        "text": "[Optional quote or observation.]",
        "credit": ""
      },
      {
        "type": "link",
        "text": "View Bubble Pop",
        "url": "#project/bubble-pop"
      }
    ]
  },
];
